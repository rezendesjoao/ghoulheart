/**
 * A interface do Foundry no mesmo traço das fichas. A regra do desenho: o que flutua sobre o mapa é nanquim, o que se
 * lê é papel. Aqui só se marca o que é o quê; a pintura fica em estilos/interface.css, quase toda nas cores de base que o
 * próprio Foundry usa. Por isso acompanha peças novas e módulos de fora sem conhecer cada um.
 */
import { MOD, cfg, ouvir } from './comum.mjs';
import { janelaDoSistema, temaClaro } from './visual.mjs';

const ligada = () => cfg('interface');
/** O Foundry repõe os temas dele, e a mesa se veste de novo logo em seguida (veja configureUI, abaixo). */
export const revestir = () => game.configureUI(game.settings.get('core', 'uiConfig'));
const { ApplicationV2 } = foundry.applications.api;

/** Quem deixou o chat no visual original do Daggerheart fica com ele inteiro, na barra e em janela própria. */
const chatOriginal = (el) => ['chat', 'chat-popout'].includes(el.id) && cfg('chat') === 'nao';

/** Janelas do Foundry e do Daggerheart: o tema claro delas é confiável. As de outros módulos ganham só a moldura. */
const daCasa = new Set();
function conhecer(grupo, fundo = 0) {
  for (const x of Object.values(grupo ?? {})) {
    if (typeof x === 'function') {
      if (x.prototype instanceof ApplicationV2) daCasa.add(x);
    } else if (x && typeof x === 'object' && fundo < 5) conhecer(x, fundo + 1);
  }
}

function vestirJanela(app) {
  const el = app.element;
  // as fichas e janelas do Daggerheart têm a opção delas, em visual.mjs
  if (!(el instanceof HTMLElement) || !app.hasFrame || janelaDoSistema(el)) return;
  el.classList.toggle('tg-moldura', ligada());
  const sim = ligada() && daCasa.has(app.constructor) && !chatOriginal(el);
  el.classList.toggle('tg-folha', sim);
  // a cada desenho o Foundry devolve o tema dele a algumas janelas, então o claro é posto de novo
  temaClaro(el, sim);
}

/** O modelo antigo de janela, que muitos módulos ainda usam, já nasce no tema claro. */
function vestirAntiga(app) {
  const el = app.element?.[0];
  if (!el?.classList.contains('window-app')) return;
  el.classList.toggle('tg-moldura', ligada());
  el.classList.toggle('tg-folha', ligada() && !el.classList.contains('theme-dark'));
}

/** Quem está com a vez no combate ganha linhas de foco em volta, a não ser que o mestre tenha escolhido outro marcador. */
const VEZ = CONFIG.Combat.fallbackTurnMarker;
function marcarVez(sim) {
  CONFIG.Combat.fallbackTurnMarker = sim ? `modules/${MOD}/assets/tinta/vez.svg` : VEZ;
  for (const t of canvas?.tokens?.turnMarkers ?? []) t.renderFlags.set({ refreshTurnMarker: true });
}

function vestirMesa() {
  const sim = ligada();
  marcarVez(sim);
  document.body.classList.toggle('tg-mesa', sim);
  // quem usa a interface clara do Foundry também recebe o nanquim em volta do mapa; ao desligar, ele mesmo repõe o tema
  if (sim) {
    const tela = document.getElementById('interface');
    tela?.classList.remove('theme-light');
    tela?.classList.add('themed', 'theme-dark');
  }
  for (const aba of document.querySelectorAll('#sidebar-content > .sidebar-tab')) {
    const papel = sim && !chatOriginal(aba);
    aba.classList.toggle('tg-folha', papel);
    if (!papel) continue;
    aba.classList.remove('theme-dark');
    aba.classList.add('themed', 'theme-light');
  }
  for (const app of foundry.applications.instances.values()) vestirJanela(app);
  for (const app of Object.values(ui.windows)) vestirAntiga(app);
}

export function prepararInterface() {
  game.settings.register(MOD, 'interface', {
    name: 'Interface do Foundry com visual de mangá',
    hint: 'Barra lateral, ferramentas, macros, menus, avisos e janelas do Foundry em preto e branco, no traço das fichas. Só muda a aparência, e vale só para você.',
    scope: 'client', config: true, type: Boolean, default: true,
    onChange: revestir,
  });
  const { prototype } = foundry.Game ?? game.constructor;
  const configurar = prototype.configureUI;
  prototype.configureUI = function (...args) {
    const r = configurar.apply(this, args);
    // um erro nosso não pode travar as opções do Foundry
    try { if (game.ready) vestirMesa(); } catch (e) { console.error(`${MOD} | interface`, e); }
    return r;
  };
  document.body.classList.toggle('tg-mesa', ligada());
  marcarVez(ligada());
  ouvir('renderApplicationV2', vestirJanela);
  ouvir('renderApplication', vestirAntiga);
  Hooks.once('ready', () => {
    conhecer(foundry.applications);
    conhecer(game.system.api?.applications);
    vestirMesa();
  });
}
