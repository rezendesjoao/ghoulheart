/** A aparência do módulo: página de mangá nas janelas do sistema e a arte do domínio nas cartas. */
import { MOD, cfg, ouvir } from './comum.mjs';

const ARTE_KAGUNE = `modules/${MOD}/assets/dominio-kagune.webp`;
const tem = (el, ...classes) => classes.some((c) => el.classList.contains(c));
const TEMAS = ['themed', 'theme-light', 'theme-dark'];

/** Janelas do sistema: fichas, diálogos e configurações. Medo, contagens e barra lateral são da tela, não janelas. */
export const janelaDoSistema = (el) => el instanceof HTMLElement && tem(el, 'daggerheart') && tem(el, 'dh-style')
  && tem(el, 'sheet', 'dialog', 'setting') && !tem(el, 'sidebar-tab');

/** O papel é claro: o que é papel usa sempre o tema claro, mesmo com o Foundry no escuro, e devolve o de antes ao sair. */
export function temaClaro(el, sim) {
  if (sim) {
    el.dataset.tgTema ??= TEMAS.filter((c) => tem(el, c)).join(' ');
    el.classList.remove(...TEMAS);
    el.classList.add('themed', 'theme-light');
  } else if (el.dataset.tgTema !== undefined) {
    el.classList.remove(...TEMAS);
    el.classList.add(...el.dataset.tgTema.split(' ').filter(Boolean));
    delete el.dataset.tgTema;
  }
}

/** PV, PF e PA mostram uma casa por ponto. Com mais de 12 as casas não caberiam, e a tira vira uma barra só. */
function contarCasas(el) {
  for (const barra of el.querySelectorAll('.status-value > progress.progress-bar')) {
    barra.style.setProperty('--tg-casas', barra.max >= 1 && barra.max <= 12 ? barra.max : 1);
  }
}

function vestir(app) {
  const el = app.element;
  if (!janelaDoSistema(el)) return;
  contarCasas(el);
  const modo = cfg('visual');
  const sim = modo === 'janelas' || (modo === 'ficha' && tem(el, 'sheet') && tem(el, 'character'));
  if (sim === tem(el, 'tg-manga')) return;
  el.classList.toggle('tg-manga', sim);
  temaClaro(el, sim);
}

/** Os balões das cartas não são janelas; seguem a mesma escolha por uma marca no body. */
const marcarTela = () => document.body.classList.toggle('tg-manga-tudo', cfg('visual') === 'janelas');

export function prepararVisual() {
  game.settings.register(MOD, 'visual', {
    name: 'Fichas com visual de mangá',
    hint: 'Preto e branco, quadros de traço grosso e retícula, como os diários. Só muda a aparência, e vale só para você.',
    scope: 'client', config: true, type: String, default: 'janelas',
    choices: {
      janelas: 'Fichas e janelas do sistema',
      ficha: 'Só a ficha de personagem',
      nao: 'Visual original do Daggerheart',
    },
    onChange: () => { marcarTela(); for (const app of foundry.applications.instances.values()) vestir(app); },
  });
  game.settings.register(MOD, 'arteNasCartas', { scope: 'world', config: false, type: Boolean, default: false });
  marcarTela();
  ouvir('renderApplicationV2', vestir);
}

/**
 * Até a versão 0.1.1 cada carta Kagune tinha um ícone solto do Foundry. As que já estão em fichas são cópias e
 * não mudam com o compêndio, então recebem a arte do domínio aqui, uma vez só. Imagem escolhida à mão fica como está.
 */
export async function arteNasCartas() {
  if (!game.user.isActiveGM || cfg('arteNasCartas')) return;
  const trocas = (itens) => itens
    .filter((i) => i.type === 'domainCard' && i.system.domain === 'kagune' && i.img?.startsWith('icons/'))
    .map((i) => ({ _id: i.id, img: ARTE_KAGUNE }));
  for (const ator of game.actors) {
    const t = trocas(ator.items);
    if (t.length) await ator.updateEmbeddedDocuments('Item', t);
  }
  const soltas = trocas(game.items);
  if (soltas.length) await Item.updateDocuments(soltas);
  await game.settings.set(MOD, 'arteNasCartas', true);
}
