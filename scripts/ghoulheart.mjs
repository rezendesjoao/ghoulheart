/**
 * O homebrew se chama Ghoulheart. O que o mundo já tinha com o nome anterior é cópia e não muda com o módulo, então
 * acompanha aqui, uma vez só: as pastas, o texto dos diários do módulo e a fonte escrita nas fichas.
 */
import { MOD, NOME, cfg } from './comum.mjs';

const ANTIGO = 'Tokyo Ghoul × Daggerheart';

export const prepararNome = () => game.settings.register(MOD, 'nomeGhoulheart', { scope: 'world', config: false, type: Boolean, default: false });

const fonteNova = (docs) => docs.filter((d) => d._source.system?.attribution?.source === ANTIGO)
  .map((d) => ({ _id: d.id, 'system.attribution.source': NOME }));

export async function nomeNoMundo() {
  if (!game.user.isActiveGM || cfg('nomeGhoulheart')) return;
  let faltou = false;
  // cada troca vale por si: se uma ficha não deixar, as outras seguem, e a próxima abertura do mundo tenta de novo
  const trocar = async (mudar, gravar) => {
    if (!mudar.length) return;
    try {
      await gravar(mudar);
    } catch (e) {
      faltou = true;
      console.error(`${MOD} | nome no mundo`, e);
    }
  };

  const pastas = game.folders.filter((f) => f.name === ANTIGO && ['JournalEntry', 'Compendium'].includes(f.type));
  await trocar(pastas.map((f) => ({ _id: f.id, name: NOME })), (m) => Folder.implementation.updateDocuments(m));

  for (const diario of game.journal.filter((j) => j.flags[MOD])) {
    const paginas = diario.pages.filter((p) => p.text.content?.includes(ANTIGO))
      .map((p) => ({ _id: p.id, 'text.content': p.text.content.replaceAll(ANTIGO, NOME) }));
    await trocar(paginas, (m) => diario.updateEmbeddedDocuments('JournalEntryPage', m));
  }

  await trocar(fonteNova(game.items.contents), (m) => Item.implementation.updateDocuments(m));
  await trocar(fonteNova(game.actors.contents), (m) => Actor.implementation.updateDocuments(m));
  for (const ator of game.actors) await trocar(fonteNova(ator.items.contents), (m) => ator.updateEmbeddedDocuments('Item', m));

  if (!faltou) await game.settings.set(MOD, 'nomeGhoulheart', true);
}
