/** Nomes e consultas que os outros scripts usam. */

export const MOD = 'tokyo-ghoul-dh';
export const PREFIXO = `Compendium.${MOD}.`;
export const CLASSES = ['ukaku', 'koukaku', 'rinkaku', 'bikaku'];

export const cfg = (chave) => game.settings.get(MOD, chave);
export const ouvir = (nome, fn) => Hooks.on(nome, (...args) => {
  // um erro nosso não pode travar a ficha de ninguém
  try {
    const r = fn(...args);
    if (r instanceof Promise) r.catch((e) => console.error(`${MOD} | ${nome}`, e));
    return r instanceof Promise ? undefined : r;
  } catch (e) {
    console.error(`${MOD} | ${nome}`, e);
  }
});

let indice = null;

/** Índice do compêndio Personagem, com as marcas que dizem o que é cada documento. */
export async function indicePersonagem() {
  indice ??= await game.packs.get(`${MOD}.personagem`).getIndex({ fields: [`flags.${MOD}`, 'system.description'] });
  return indice;
}

/** Marcas do módulo em um item da ficha. Se a cópia perdeu as marcas, procura na origem do compêndio. */
export async function marcasDe(item) {
  if (!item) return null;
  const proprias = item.flags?.[MOD];
  if (proprias?.chave) return proprias;
  const origem = item._stats?.compendiumSource ?? '';
  if (!origem.startsWith(PREFIXO)) return null;
  return (await indicePersonagem()).find((e) => e.uuid === origem)?.flags?.[MOD] ?? null;
}

/** Qual das quatro classes o personagem tem, ou null se não for ghoul. */
export async function classeDoAtor(ator) {
  const item = ator?.type === 'character' ? ator.system.class?.value : null;
  const m = await marcasDe(item);
  return m?.classe && CLASSES.includes(m.classe) ? { item, chave: m.classe } : null;
}

/** Cópia de um documento do compêndio, pronta para entrar na ficha como habilidade de outro item. */
export async function copiaPara(uuid, dono) {
  const doc = await fromUuid(uuid);
  const dados = game.items.fromCompendium(doc, { clearFolder: true });
  if (dono) dados.system.granter = { id: dono.id, type: dono.type, multiclass: false, identifier: dono.type };
  return dados;
}
