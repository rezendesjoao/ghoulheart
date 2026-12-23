/** Copia os diários do compêndio para a barra lateral do mundo, já com pasta, permissões e links entre si. */
import { MOD } from './comum.mjs';

const { ApplicationV2, DialogV2 } = foundry.applications.api;
const PACOTES = ['diarios', 'diarios-mestre'];

export async function importarDiarios() {
  if (!game.user.isGM) return ui.notifications.warn('Só o mestre pode importar os diários.');
  const noMundo = (texto) => PACOTES.reduce((t, p) => t.replaceAll(`Compendium.${MOD}.${p}.JournalEntry.`, 'JournalEntry.'), texto);
  const marca = (f) => f.getFlag(MOD, 'pasta');
  const pasta = game.folders.find((f) => f.type === 'JournalEntry' && marca(f))
    ?? await Folder.implementation.create({
      name: 'Tokyo Ghoul × Daggerheart', type: 'JournalEntry', color: '#7c1d1d', sorting: 'm', flags: { [MOD]: { pasta: true } },
    });

  let novos = 0;
  let atualizadas = 0;
  for (const pacote of PACOTES) {
    for (const doc of await game.packs.get(`${MOD}.${pacote}`).getDocuments()) {
      const dados = doc.toObject();
      for (const p of dados.pages) p.text.content = noMundo(p.text.content);
      const atual = game.journal.get(dados._id);
      if (!atual) {
        dados.folder = pasta.id;
        dados.ownership = { default: dados.flags[MOD].mestre ? CONST.DOCUMENT_OWNERSHIP_LEVELS.NONE : CONST.DOCUMENT_OWNERSHIP_LEVELS.OBSERVER };
        await JournalEntry.implementation.create(dados, { keepId: true, renderSheet: false });
        novos += 1;
        continue;
      }
      // já está no mundo: atualiza o texto das páginas do módulo e tira as que saíram do livro e deixa em paz o que o mestre criou
      const mudar = dados.pages.filter((p) => atual.pages.has(p._id) && atual.pages.get(p._id).text.content !== p.text.content)
        .map((p) => ({ _id: p._id, name: p.name, text: { content: p.text.content } }));
      const idas = atual.pages.filter((p) => p.getFlag(MOD, 'slug') && !dados.pages.some((n) => n._id === p.id)).map((p) => p.id);
      const faltam = dados.pages.filter((p) => !atual.pages.has(p._id));
      if (mudar.length) await atual.updateEmbeddedDocuments('JournalEntryPage', mudar);
      if (idas.length) await atual.deleteEmbeddedDocuments('JournalEntryPage', idas);
      if (faltam.length) await atual.createEmbeddedDocuments('JournalEntryPage', faltam, { keepId: true });
      atualizadas += mudar.length + faltam.length;
    }
  }
  ui.notifications.info(`Diários de Tokyo Ghoul: ${novos} importados, ${atualizadas} páginas atualizadas.`);
  return { novos, atualizadas };
}

/** O botão das configurações: pergunta e importa, sem janela própria. */
export class ImportarDiarios extends ApplicationV2 {
  async render() {
    const sim = await DialogV2.confirm({
      classes: ['tg-recado'],
      window: { title: 'Importar os diários', icon: 'fa-solid fa-book-open' },
      position: { width: 480 },
      content: '<p>Copia os 11 diários para a aba Diários deste mundo, em uma pasta própria. Os dos jogadores já entram visíveis para todos, e os do mestre, só para você.</p><p>Se eles já estiverem no mundo, só as páginas do módulo mudam: o texto é atualizado, e as que saíram do livro são apagadas.</p>',
    });
    if (sim) await importarDiarios();
    return this;
  }
}

export async function boasVindas() {
  if (!game.user.isActiveGM || game.settings.get(MOD, 'boasVindas')) return;
  await game.settings.set(MOD, 'boasVindas', true);
  const resposta = await DialogV2.wait({
    classes: ['tg-recado'],
    window: { title: 'Tokyo Ghoul × Daggerheart', icon: 'fa-solid fa-eye' },
    position: { width: 520 },
    content: `<div class="tg-boas-vindas"><p>O módulo está ativo. Os compêndios ficam na pasta <strong>Tokyo Ghoul × Daggerheart</strong>, e o assistente de criação já mostra só as opções do cenário.</p>
      <p>Quer copiar os 11 diários para a aba Diários deste mundo? Os dos jogadores já entram visíveis para todos. Eles também funcionam direto do compêndio, e dá para importar depois em <em>Configurações do Jogo</em>.</p></div>`,
    buttons: [
      { action: 'importar', label: 'Importar os diários', icon: 'fa-solid fa-book-open', default: true },
      { action: 'depois', label: 'Agora não', icon: 'fa-solid fa-xmark' },
    ],
    rejectClose: false,
  });
  if (resposta === 'importar') await importarDiarios();
}
