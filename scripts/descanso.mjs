/**
 * O sistema guarda no mundo os nomes dos movimentos de descanso, junto com as regras da casa. Mundos que abriram com uma
 * versão anterior do módulo guardaram nomes diferentes dos do livro. Aqui eles são trocados, uma vez só. Nome escrito
 * pelo mestre não é mexido.
 */
import { MOD, cfg } from './comum.mjs';

const TROCAS = {
  shortRest: { 'Cuidar dos ferimentos': 'Tratar Feridas', 'Limpar PF': 'Reduzir Fadiga', 'Consertar a armadura': 'Reparar Armadura' },
  longRest: {
    'Cuidar dos ferimentos': 'Tratar Todas as Feridas', 'Limpar PF': 'Zerar Fadiga', 'Consertar a armadura': 'Reparar Armadura por Completo',
    'Trabalhar em um projeto': 'Trabalhar em um Projeto',
  },
};

export const prepararDescanso = () => game.settings.register(MOD, 'nomesDescanso', { scope: 'world', config: false, type: Boolean, default: false });

export async function nomesDoDescanso() {
  if (!game.user.isActiveGM || cfg('nomesDescanso')) return;
  const chave = CONFIG.DH.SETTINGS.gameSettings.Homebrew;
  const regras = game.settings.get(CONFIG.DH.id, chave).toObject();
  let mudou = false;
  for (const [descanso, nomes] of Object.entries(TROCAS)) {
    for (const movimento of Object.values(regras.restMoves[descanso].moves)) {
      // a ação de dentro do movimento guarda o mesmo nome, e é ele que sai no chat
      for (const x of [movimento, ...Object.values(movimento.actions ?? {})]) {
        if (!Object.hasOwn(nomes, x.name)) continue;
        x.name = nomes[x.name];
        mudou = true;
      }
    }
  }
  if (mudou) await game.settings.set(CONFIG.DH.id, chave, regras);
  await game.settings.set(MOD, 'nomesDescanso', true);
}
