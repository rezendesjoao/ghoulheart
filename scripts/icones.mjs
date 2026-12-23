/**
 * Até a versão 1.4.0 as habilidades usavam imagens do próprio Foundry. O que já está em fichas é cópia e não muda com o
 * compêndio, então recebe o ícone de mangá aqui, uma vez só. Imagem escolhida à mão fica como está.
 */
import { MOD, cfg, indicePersonagem, marcasDe } from './comum.mjs';

export const prepararIcones = () => game.settings.register(MOD, 'iconesManga', { scope: 'world', config: false, type: Boolean, default: false });

export async function iconesNasFichas() {
  if (!game.user.isActiveGM || cfg('iconesManga')) return;
  const [indice, { ANTIGOS }] = await Promise.all([indicePersonagem(), import('./icones-antigos.mjs')]);
  const novos = new Map(indice.map((e) => [e.marcas.chave, e.img]));
  for (const dono of [...game.actors, null]) {
    const itens = [];
    const efeitos = [];
    for (const item of dono?.items ?? game.items) {
      const chave = (await marcasDe(item))?.chave;
      const img = novos.get(chave);
      const daFabrica = (x) => !!x && [ANTIGOS[chave]].flat().some((a) => x === `icons/${a}.webp`);
      if (!img || !daFabrica(item.img)) continue;
      const muda = { _id: item.id, img };
      for (const [id, acao] of Object.entries(item._source.system.actions ?? {})) if (daFabrica(acao.img)) muda[`system.actions.${id}.img`] = img;
      itens.push(muda);
      const seus = item.effects.filter((e) => daFabrica(e.img)).map((e) => ({ _id: e.id, img }));
      if (seus.length) efeitos.push([item, seus]);
    }
    // a imagem da peça vai por último: se a página fechar no meio, a próxima entrada ainda reconhece o que falta
    for (const [item, seus] of efeitos) await item.updateEmbeddedDocuments('ActiveEffect', seus);
    if (itens.length) await (dono ? dono.updateEmbeddedDocuments('Item', itens) : Item.updateDocuments(itens));
  }
  await game.settings.set(MOD, 'iconesManga', true);
}
