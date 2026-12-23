/**
 * Ciclo de vantagens: ataque de Kagune ou de Quinque contra o tipo que ele vence causa +2 de dano, sem ninguém clicar em nada.
 *
 *  - Na rolagem: se todos os alvos atingidos são do tipo vencido, o +2 já entra na fórmula, com o nome dele.
 *  - Ao aplicar: cada alvo é conferido de novo. Com alvos misturados, ou trocados depois da rolagem, só recebe quem deve.
 *
 * O tipo do alvo vem da ficha: a marca "kagune" (adversários, ou quem tem dois Kagune), a classe ou o Quinque equipado.
 */
import { CLASSES, MOD, cfg, copiaPara, indicePersonagem, marcasJa } from './comum.mjs';

const BONUS = 2;
const NOME = 'Ciclo de vantagens';
const VENCE = { ukaku: 'bikaku', bikaku: 'rinkaku', rinkaku: 'koukaku', koukaku: 'ukaku' };

const daMarca = (valor) => (valor === 'todos' ? CLASSES : CLASSES.filter((c) => c === valor));

/** Classes Kagune das habilidades que o personagem carrega: Herdeiro Duplo e Quimera têm duas. */
export const classesNaFicha = (ator) => CLASSES.filter((c) => ator.items.some((i) => marcasJa(i)?.classe === c));

/** Com que tipos o personagem ou adversário conta ao se defender. */
export function tiposDe(ator) {
  const marca = ator?.getFlag?.(MOD, 'kagune');
  if (marca !== undefined) return daMarca(marca);
  if (ator?.type !== 'character') return [];
  const classe = marcasJa(ator.system.class?.value)?.classe;
  if (classe) return daMarca(classe);
  return ator.items.filter((i) => i.type === 'weapon' && i.system.equipped).flatMap((i) => marcasJa(i)?.tipos ?? []);
}

/** O tipo do ataque. Lista vazia: não é ataque de Kagune nem de Quinque. */
function tiposDoAtaque({ actor, item, action }) {
  if (!actor || action?.roll?.type !== 'attack') return [];
  if (actor.type === 'adversary') return tiposDe(actor);
  const m = marcasJa(item);
  if (m?.tipos) return m.tipos.length ? m.tipos : daMarca(actor.getFlag(MOD, 'kagune'));
  // a espada arrancada é um pedaço do próprio Kagune
  if (m?.chave === 'carta/lâmina-arrancada') return tiposDe(actor);
  return m?.classe && item.type === 'feature' ? daMarca(m.classe) : [];
}

const protegido = (ator) => ator.effects.some((e) => !e.disabled && e.name === 'Adaptação RC');
const vence = (tipos, alvo) => {
  if (!alvo || protegido(alvo)) return false;
  const dele = tiposDe(alvo);
  return tipos.some((t) => dele.includes(VENCE[t]));
};

function atingidos({ targets, evaluated, message, source }) {
  // pelo botão do chat, o sistema 2.13.6 entrega a lista vazia: os alvos estão na mensagem do ataque
  const naMensagem = message?.system?.targets ?? game.messages.get(source?.message)?.system?.targets;
  return (targets?.length ? targets : naMensagem ?? []).filter((t) => {
    if (t.hitResult) return t.hitResult.success;
    const alvo = t.difficulty || t.evasion;
    return !evaluated || !alvo || evaluated.isCritical || evaluated.total >= alvo;
  });
}

export function prepararCiclo() {
  game.settings.register(MOD, 'cicloMais2', { scope: 'world', config: false, type: Boolean, default: false });

  const { prototype: rolagem } = CONFIG.Dice.daggerheart.DamageRoll;
  const bonus = rolagem.getRollBonuses;
  rolagem.getRollBonuses = function (formula) {
    const lista = bonus.call(this, formula);
    try {
      const tipos = this.options.hasHealing ? [] : tiposDoAtaque(this.options);
      if (!tipos.length || !formula?.roll) return lista;
      const alvos = atingidos(this.options);
      const soma = alvos.length > 0 && alvos.every((t) => vence(tipos, foundry.utils.fromUuidSync(t.actorId)));
      if (soma) lista.push({ label: NOME, value: BONUS });
      formula.roll.options.tgCiclo = { tipos, somado: soma ? BONUS : 0 };
    } catch (e) {
      console.error(`${MOD} | ciclo na rolagem`, e);
    }
    return lista;
  };

  const { prototype: ator } = CONFIG.Actor.documentClass;
  const sofrer = ator.takeDamage;
  ator.takeDamage = function (dano, ...resto) {
    const ciclo = dano?.main?.options?.tgCiclo;
    if (ciclo) {
      const deve = vence(ciclo.tipos, this) ? BONUS : 0;
      const falta = deve - ciclo.somado;
      if (falta) {
        const { total, options } = dano.main;
        dano = { main: { total: Math.max(0, total + falta), options }, resources: dano.resources };
        if (falta > 0) ui.notifications.info(`${NOME}: +${BONUS} de dano em ${this.name}.`);
      }
    }
    return sofrer.call(this, dano, ...resto);
  };
}

/** Uma vez por mundo: tira o botão da regra antiga das fichas prontas e marca o tipo dos adversários que já estavam lá. */
export async function cicloNasFichas() {
  if (!game.user.isActiveGM || cfg('cicloMais2')) return;
  const indice = await indicePersonagem();
  const carta = indice.find((e) => e.name === 'Adaptação RC');
  const bestiario = await game.packs.get(`${MOD}.adversarios`).getIndex({ fields: [`flags.${MOD}`] });
  for (const ator of game.actors) {
    if (ator.type === 'adversary' && ator.getFlag(MOD, 'kagune') === undefined) {
      const chave = ator.getFlag(MOD, 'chave');
      const modelo = bestiario.find((e) => (chave ? e.flags?.[MOD]?.chave === chave : e.uuid === ator._stats?.compendiumSource));
      const tipo = modelo?.flags?.[MOD]?.kagune;
      if (tipo) await ator.setFlag(MOD, 'kagune', tipo);
    }
    const mudar = [];
    for (const item of ator.items) {
      const velha = Object.entries(item._source.system.actions ?? {}).find(([, a]) => a.name === NOME);
      if (!velha) continue;
      const chave = marcasJa(item)?.chave;
      const novo = chave && indice.find((e) => e.marcas.chave === chave)?.descricao;
      mudar.push({
        _id: item.id,
        system: {
          actions: { [velha[0]]: _del },
          description: novo || item._source.system.description
            .replace(/gaste 1 PM quando causar dano a um alvo do tipo que este vence e conte um limiar a mais/, 'causa +2 de dano a um alvo do tipo que este vence'),
        },
      });
    }
    if (mudar.length) await ator.updateEmbeddedDocuments('Item', mudar);
    const antiga = ator.items.find((i) => i.type === 'domainCard' && i.name === 'Adaptação RC' && !i.effects.size);
    if (antiga && carta) {
      // muda no lugar: o sistema recusa uma segunda carta igual, e a do jogador não pode se perder
      const nova = await copiaPara(carta.uuid);
      await antiga.createEmbeddedDocuments('ActiveEffect', nova.effects, { keepId: true });
      const velhas = Object.fromEntries(Object.keys(antiga._source.system.actions ?? {}).filter((k) => !nova.system.actions[k]).map((k) => [k, _del]));
      await antiga.update({ system: { description: nova.system.description, actions: { ...velhas, ...nova.system.actions } } });
    }
  }
  await game.settings.set(MOD, 'cicloMais2', true);
}
