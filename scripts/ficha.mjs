/** O que acontece sozinho na ficha: Fardo da variante, Pele de Ghoul por patamar e o aviso de escolhas ao subir de nível. */
import { MOD, classeDoAtor, copiaPara, indicePersonagem, marcasDe, ouvir } from './comum.mjs';
import { EscolhasDoKagune } from './escolhas.mjs';

/**
 * O sistema só trabalha com duas habilidades de ancestralidade. O Fardo da variante entra junto com elas, na mesma
 * gravação: assim ele nunca aparece duas vezes, nem com o mesmo jogador conectado em duas abas.
 */
function porFardo() {
  const Item = CONFIG.Item.documentClass;
  const conceder = Item.prepareGrantedItems;
  Item.prepareGrantedItems = async function (ator, fontes, operacao) {
    await conceder.call(this, ator, fontes, operacao);
    if (ator?.type !== 'character') return;
    for (const fonte of fontes.filter((f) => f.type === 'ancestry' && f._id)) {
      const { fardo } = (await marcasDe(fonte)) ?? {};
      if (!fardo) continue;
      fontes.push({ ...(await copiaPara(fardo, { id: fonte._id, type: 'ancestry' })), _id: foundry.utils.randomID() });
    }
  };
}

/** A Pele de Ghoul cresce com o patamar. Só mexe na que o módulo entregou, e guarda os PA já marcados. */
export async function atualizarPele(ator) {
  const classe = await classeDoAtor(ator);
  if (!classe) return;
  const patamar = ator.system.tier ?? 1;
  const indice = await indicePersonagem();
  for (const item of ator.items.filter((i) => i.type === 'armor')) {
    const m = await marcasDe(item);
    if (!m?.patamar || (m.patamar === patamar && item.system.tier === patamar)) continue;
    const certa = indice.find((e) => {
      const f = e.marcas;
      return f.patamar === patamar && f.classes?.includes(classe.chave);
    });
    if (!certa) continue;
    const nova = await fromUuid(certa.uuid);
    await item.update({
      name: nova.name,
      system: {
        tier: nova.system.tier,
        description: nova.system.description,
        baseThresholds: { major: nova.system.baseThresholds.major, severe: nova.system.baseThresholds.severe },
        armor: { max: nova.system.armor.max, current: Math.min(item.system.armor.current, nova.system.armor.max) },
      },
      flags: { [MOD]: nova.flags[MOD] },
    });
  }
}

export function prepararFicha() {
  porFardo();

  Hooks.on('preUpdateActor', (ator, _mudancas, opcoes) => {
    if (ator.type === 'character') opcoes.tgNivelAntes = ator.system.levelData?.level?.current ?? 1;
  });
  ouvir('updateActor', async (ator, _mudancas, opcoes, usuario) => {
    if (usuario !== game.user.id || opcoes.tgNivelAntes === undefined) return;
    const nivel = ator.system.levelData?.level?.current ?? 1;
    if (nivel === opcoes.tgNivelAntes) return;
    await atualizarPele(ator);
    // espera a janela de avanço terminar de gravar as cartas e os atributos
    if (nivel > opcoes.tgNivelAntes) setTimeout(() => EscolhasDoKagune.oferecer(ator), 600);
  });

  // botão no menu do alto da ficha
  ouvir('getHeaderControlsApplicationV2', (app, controles) => {
    const ator = app.document;
    if (ator?.documentName !== 'Actor' || ator.type !== 'character' || !ator.isOwner) return;
    if (controles.some((c) => c.action === 'tgEscolhas')) return;
    controles.push({
      action: 'tgEscolhas', icon: 'fa-solid fa-eye', label: 'Escolhas do Kagune',
      onClick: () => EscolhasDoKagune.abrirPara(ator),
    });
  });
}
