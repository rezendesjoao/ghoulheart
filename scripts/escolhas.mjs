/**
 * Janela das escolhas do Kagune: Fundações, Especialização, Maestria e o Despertar da variante.
 * Abre sozinha no fim da criação e quando o personagem sobe de nível com algo a escolher.
 */
import { MOD, cfg, classeDoAtor, copiaPara, indicePersonagem, marcasDe } from './comum.mjs';

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

const GRUPOS = [
  { id: 'fund', um: 'Fundação', titulo: 'Fundações', nivel: 1 },
  { id: 'esp', um: 'Especialização', titulo: 'Especialização', nivel: 2 },
  { id: 'maes', um: 'Maestria', titulo: 'Maestria', nivel: 5 },
];

const texto = (html) => {
  const div = document.createElement('div');
  div.innerHTML = html.replace(/@UUID\[[^\]]*\]\{([^}]*)\}/g, '$1').replace(/\[\[\/r [^\]]*\]\](\{[^}]*\})?/g, '');
  const [linha, ...resto] = div.children;
  return {
    linha: linha?.textContent.trim().split(' · ').slice(1).join(' · ') ?? '',
    texto: resto.filter((p) => !/^Na ficha:/.test(p.textContent.trim())).map((p) => p.textContent.trim()).join(' '),
  };
};

/** O que o personagem tem, o que pode ter e o que falta escolher. */
export async function situacao(ator) {
  const classe = await classeDoAtor(ator);
  if (!classe) return null;
  const indice = await indicePersonagem();
  const nivel = ator.system.levelData?.level?.current ?? 1;
  const origem = await marcasDe(ator.system.ancestry);
  const base = { fund: origem?.fundacoes ?? 2, esp: nivel >= 2 ? 1 : 0, maes: nivel >= 5 ? 1 : 0 };
  // a variante que começa com 1 Fundação ganha a segunda depois; o Fardo diz quando
  if (origem?.fundacoesDepois && nivel >= origem.fundacoesDepois) base.fund += 1;
  const extras = Object.values(ator.system.levelData?.levelups ?? {})
    .flatMap((l) => l.selections ?? []).filter((s) => s.type === 'subclass').length;

  const tem = { fund: [], esp: [], maes: [] };
  for (const item of ator.items) {
    if (item.type !== 'feature') continue;
    const m = await marcasDe(item);
    if (m?.grupo && m.classe === classe.chave) tem[m.grupo].push({ item, uuid: indice.find((e) => e.marcas.chave === m.chave)?.uuid });
  }
  const despertar = origem?.despertar
    ? { uuid: origem.despertar, item: ator.items.find((i) => i._stats?.compendiumSource === origem.despertar) ?? null, liberado: nivel >= 5 }
    : null;
  const faltam = GRUPOS.reduce((n, g) => n + Math.max(0, base[g.id] - tem[g.id].length), 0);
  const sobram = GRUPOS.reduce((n, g) => n + Math.max(0, tem[g.id].length - base[g.id]), 0);
  return { classe, indice, nivel, origem, base, extras, tem, despertar, falta: faltam + Math.max(0, extras - sobram) };
}

export class EscolhasDoKagune extends HandlebarsApplicationMixin(ApplicationV2) {
  constructor(ator, opcoes = {}) {
    super({ ...opcoes, id: `${MOD}-escolhas-${ator.id}` });
    this.ator = ator;
    this.marcadas = null;
  }

  static DEFAULT_OPTIONS = {
    classes: ['tg-escolhas'],
    window: { title: 'Escolhas do Kagune', icon: 'fa-solid fa-eye', resizable: true },
    position: { width: 860, height: 760 },
    actions: { alternar: EscolhasDoKagune.#alternar, confirmar: EscolhasDoKagune.#confirmar, abrir: EscolhasDoKagune.#abrir },
  };

  static PARTS = {
    corpo: { template: `modules/${MOD}/templates/escolhas.hbs`, scrollable: [''] },
    rodape: { template: `modules/${MOD}/templates/escolhas-rodape.hbs` },
  };

  get title() {
    return `${this.ator.name}: escolhas do Kagune`;
  }

  /** Abre a janela se houver algo a escolher. */
  static async oferecer(ator) {
    if (!ator?.isOwner || !cfg('oferecerEscolhas')) return null;
    const s = await situacao(ator);
    if (!s?.falta) return null;
    return new EscolhasDoKagune(ator).render({ force: true });
  }

  static async abrirPara(ator) {
    if (!(await classeDoAtor(ator))) {
      ui.notifications.warn('Esta ficha ainda não tem uma das quatro classes Kagune.');
      return null;
    }
    return new EscolhasDoKagune(ator).render({ force: true });
  }

  async _prepareContext() {
    const s = await situacao(this.ator);
    this.situacao = s;
    if (!this.marcadas) {
      this.marcadas = new Set(Object.values(s.tem).flat().map((x) => x.uuid).filter(Boolean));
      if (s.despertar?.item) this.marcadas.add(s.despertar.uuid);
    }
    const daClasse = s.indice.filter((e) => e.marcas.classe === s.classe.chave);
    const grupos = GRUPOS.map((g) => {
      const opcoes = daClasse.filter((e) => e.marcas.grupo === g.id).sort((a, b) => a.sort - b.sort)
        .map((e) => ({ uuid: e.uuid, nome: e.name, img: e.img, marcada: this.marcadas.has(e.uuid), ...texto(e.descricao) }));
      const n = opcoes.filter((o) => o.marcada).length;
      const limite = s.base[g.id];
      return {
        ...g, opcoes, trancado: s.nivel < g.nivel && !n,
        conta: `${n} de ${limite}`, estado: n < limite ? 'falta' : n > limite ? 'passou' : 'certo',
      };
    });
    const passou = grupos.reduce((n, g) => n + Math.max(0, g.opcoes.filter((o) => o.marcada).length - s.base[g.id]), 0);
    let despertar = null;
    if (s.despertar) {
      const e = s.indice.find((x) => x.uuid === s.despertar.uuid);
      // ficha antiga de uma variante que saiu do livro: não há Despertar para oferecer
      if (e) despertar = { uuid: e.uuid, nome: e.name, img: e.img, liberado: s.despertar.liberado, marcada: this.marcadas.has(e.uuid), ...texto(e.descricao) };
    }
    return {
      ator: this.ator, classe: s.classe.item, nivel: s.nivel, grupos, despertar, editavel: this.ator.isOwner,
      extras: s.extras, extrasLivres: Math.max(0, s.extras - passou), passouDoLimite: passou > s.extras,
    };
  }

  static #alternar(_evento, alvo) {
    const { uuid, grupo } = alvo.dataset;
    if (this.marcadas.has(uuid)) this.marcadas.delete(uuid);
    else {
      // onde só cabe uma, escolher outra troca, a menos que haja uma escolha extra de Evoluir o Kagune
      if (grupo && this.situacao.base[grupo] === 1 && !this.situacao.extras) {
        for (const b of this.element.querySelectorAll(`[data-grupo="${grupo}"][data-action="alternar"]`)) this.marcadas.delete(b.dataset.uuid);
      }
      this.marcadas.add(uuid);
    }
    this.render();
  }

  static async #abrir(_evento, alvo) {
    (await fromUuid(alvo.dataset.uuid))?.sheet.render({ force: true });
  }

  static async #confirmar(_evento, botao) {
    botao.disabled = true;
    const s = await situacao(this.ator);
    const atuais = Object.values(s.tem).flat();
    if (s.despertar?.item) atuais.push(s.despertar);
    const sair = atuais.filter((x) => x.uuid && !this.marcadas.has(x.uuid)).map((x) => x.item.id);
    const jaTem = new Set(atuais.map((x) => x.uuid));
    const novos = [...this.marcadas].filter((u) => !jaTem.has(u));
    if (sair.length) await this.ator.deleteEmbeddedDocuments('Item', sair);
    if (novos.length) {
      const ancestral = this.ator.system.ancestry;
      const dados = await Promise.all(novos.map((u) => copiaPara(u, u === s.despertar?.uuid ? ancestral : s.classe.item)));
      await this.ator.createEmbeddedDocuments('Item', dados);
    }
    await this.close();
    if (novos.length || sair.length) ui.notifications.info(`${this.ator.name}: escolhas do Kagune na ficha.`);
  }
}
