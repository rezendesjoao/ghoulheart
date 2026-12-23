/**
 * Uma moeda só, chamada Dinheiro, no lugar de moedas, punhados, bolsas e baús de ouro.
 * Usa a configuração de moedas do próprio sistema (Homebrew). Roda uma vez por mundo: depois disso, o que o mestre
 * mudar lá fica como ele deixou.
 */
import { MOD, cfg } from './comum.mjs';

const VALE = { coins: 1, handfuls: 10, bags: 100, chests: 1000 };

export function prepararDinheiro() {
  game.settings.register(MOD, 'dinheiro', { scope: 'world', config: false, type: Boolean, default: false });
}

export async function umaMoedaSo() {
  if (!game.user.isActiveGM || cfg('dinheiro')) return;
  const chave = CONFIG.DH.SETTINGS.gameSettings.Homebrew;
  const regras = game.settings.get(CONFIG.DH.id, chave).toObject();
  regras.currency.title = 'Dinheiro';
  Object.assign(regras.currency.coins, { enabled: true, label: 'Dinheiro', icon: 'fa-solid fa-yen-sign', initialAmount: 10 });
  for (const outra of ['handfuls', 'bags', 'chests']) regras.currency[outra].enabled = false;
  await game.settings.set(CONFIG.DH.id, chave, regras);

  // o ouro que as fichas já tinham vira Dinheiro, para nada sumir com os campos antigos
  const trocas = [];
  for (const ator of game.actors) {
    const ouro = ator._source.system.gold;
    if (!ouro || !(ouro.handfuls || ouro.bags || ouro.chests)) continue;
    const total = Object.entries(VALE).reduce((soma, [k, v]) => soma + (ouro[k] || 0) * v, 0);
    trocas.push({ _id: ator.id, system: { gold: { coins: total, handfuls: 0, bags: 0, chests: 0 } } });
  }
  if (trocas.length) await Actor.implementation.updateDocuments(trocas);
  await game.settings.set(MOD, 'dinheiro', true);
}
