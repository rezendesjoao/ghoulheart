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

/** Quem é o alvo. No chat vem o endereço do ator; na rolagem automática da 2.14 em diante, o próprio token. */
const atorDe = (alvo) => alvo.actor ?? (alvo.actorId ? foundry.utils.fromUuidSync(alvo.actorId) : null);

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
    const ficha = atorDe(t)?.system;
    const alvo = t.difficulty || t.evasion || ficha?.difficulty || ficha?.evasion;
    // conta própria primeiro: com a automação ligada, a 2.14.1 marca como erro até quem foi atingido
    if (evaluated && alvo) return evaluated.isCritical || evaluated.total >= alvo;
    return t.hitResult?.success ?? true;
  });
}

/** O que o ciclo faz com uma rolagem de dano, ou null se não é ataque de Kagune nem de Quinque. */
function contar(rolagem) {
  const tipos = rolagem.hasHealing ? [] : tiposDoAtaque(rolagem);
  if (!tipos.length) return null;
  const alvos = atingidos(rolagem);
  return { tipos, somado: alvos.length > 0 && alvos.every((t) => vence(tipos, atorDe(t))) ? BONUS : 0 };
}

/** Até a 2.13, cada rolagem de dano junta os próprios bônus. */
function somarNaRolagem(rolagem) {
  const bonus = rolagem.getRollBonuses;
  rolagem.getRollBonuses = function (formula) {
    const lista = bonus.call(this, formula);
    try {
      const ciclo = formula?.roll ? contar(this.options) : null;
      if (ciclo?.somado) lista.push({ label: NOME, value: BONUS });
      if (ciclo) formula.roll.options.tgCiclo = ciclo;
    } catch (e) {
      console.error(`${MOD} | ciclo na rolagem`, e);
    }
    return lista;
  };
}

/** Da 2.14 em diante, quem monta a conta do dano é o contexto da ação. A janela do dano também passa por aqui. */
function somarNoContexto(contexto) {
  const calcular = contexto.calculateDamage;
  contexto.calculateDamage = function (...args) {
    const dano = calcular.apply(this, args);
    try {
      const ciclo = dano?.main ? contar(this) : null;
      if (ciclo?.somado) {
        const { OperatorTerm, NumericTerm } = foundry.dice.terms;
        dano.main.terms.push(new OperatorTerm({ operator: '+' }), new NumericTerm({ number: BONUS }));
        dano.main.resetFormula();
        dano.main.options.breakdown?.push({ label: NOME, value: BONUS });
      }
      if (ciclo) dano.main.options.tgCiclo = ciclo;
    } catch (e) {
      console.error(`${MOD} | ciclo na rolagem`, e);
    }
    return dano;
  };
}

export function prepararCiclo() {
  game.settings.register(MOD, 'cicloMais2', { scope: 'world', config: false, type: Boolean, default: false });

  const contexto = game.system.api.data.actions.MoveContext?.prototype;
  const rolagem = CONFIG.Dice.daggerheart.DamageRoll.prototype;
  if (contexto?.calculateDamage) somarNoContexto(contexto);
  else if (rolagem.getRollBonuses) somarNaRolagem(rolagem);
  else console.warn(`${MOD} | esta versão do Daggerheart mudou a rolagem de dano: o +${BONUS} do ciclo entra só ao aplicar`);

  const { prototype: ator } = CONFIG.Actor.documentClass;
  const sofrer = ator.takeDamage;
  ator.takeDamage = async function (dano, opcoes, ...resto) {
    try {
      dano = await acertar(this, dano, opcoes);
    } catch (e) {
      console.error(`${MOD} | ciclo ao aplicar`, e);
    }
    return sofrer.call(this, dano, opcoes, ...resto);
  };
}

/** Na hora de aplicar, cada alvo recebe o que deve, seja lá o que a rolagem tenha somado para todos. */
async function acertar(alvo, dano, opcoes) {
  if (!dano?.main) return dano;
  const { total, options } = dano.main;
  let ciclo = options?.tgCiclo;
  if (!ciclo && opcoes?.actionUuid) {
    // a rolagem não passou por nós: pergunta à própria ação
    const action = await fromUuid(opcoes.actionUuid);
    ciclo = { tipos: tiposDoAtaque({ actor: action?.actor, item: action?.item, action }), somado: 0 };
  }
  const falta = ciclo ? (vence(ciclo.tipos, alvo) ? BONUS : 0) - ciclo.somado : 0;
  if (!falta) return dano;
  if (falta > 0) ui.notifications.info(`${NOME}: +${BONUS} de dano em ${alvo.name}.`);
  return { main: { total: Math.max(0, total + falta), options }, resources: dano.resources };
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
