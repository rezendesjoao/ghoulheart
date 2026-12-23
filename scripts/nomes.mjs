/**
 * Habilidades que mudaram de nome. O que já está em fichas é cópia e não muda com o compêndio, então acompanha aqui,
 * uma vez só. Quem o jogador rebatizou à mão fica como está.
 */
import { MOD, cfg, indicePersonagem, marcasDe } from './comum.mjs';

const ANTIGOS = new Set(['Cauda em Brasa', 'Relâmpago de RC']);

export const prepararNomes = () => game.settings.register(MOD, 'nomesPseudo', { scope: 'world', config: false, type: Boolean, default: false });

export async function nomesNasFichas() {
  if (!game.user.isActiveGM || cfg('nomesPseudo')) return;
  const indice = await indicePersonagem();
  for (const dono of [...game.actors, null]) {
    const mudar = [];
    for (const item of dono?.items ?? game.items) {
      if (!ANTIGOS.has(item.name)) continue;
      const chave = (await marcasDe(item))?.chave;
      const atual = chave && indice.find((e) => e.marcas.chave === chave);
      if (atual) mudar.push({ _id: item.id, name: atual.name, system: { description: atual.descricao } });
    }
    if (mudar.length) await (dono ? dono.updateEmbeddedDocuments('Item', mudar) : Item.updateDocuments(mudar));
  }
  await game.settings.set(MOD, 'nomesPseudo', true);
}
