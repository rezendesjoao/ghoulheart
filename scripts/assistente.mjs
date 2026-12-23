/**
 * Deixa o assistente de criação do sistema só com as opções de Tokyo Ghoul.
 *
 * O assistente continua sendo o do Daggerheart. O módulo muda quatro coisas:
 *  - o navegador de compêndios, quando aberto por ele, só mostra o que é permitido;
 *  - arrastar uma opção de fora para dentro dele é recusado com um aviso;
 *  - escolhida a classe, a Pele de Ghoul já entra como armadura;
 *  - o Atributo do Kagune é fixo, então a subclasse que o guarda entra sozinha e o quadro dela some.
 */
import { PREFIXO, cfg, indicePersonagem } from './comum.mjs';
import { EscolhasDoKagune } from './escolhas.mjs';

// Na subida de nível e nos botões da ficha, só estas escolhas são filtradas. No assistente, tudo.
const FILTRADOS = new Set(['classes', 'subclasses', 'ancestries', 'communities', 'domains']);

let noAssistente = false;
const soEmMesaMista = new Set();

const nosso = (uuid) => Boolean(uuid?.startsWith(PREFIXO));

/** Aceita um documento ou uma entrada de índice. */
export function permitido(item) {
  if (!item) return true;
  const enderecos = [item.uuid, item._stats?.compendiumSource];
  // Meio-Humano joga com classe oficial: só entra em mesas mistas, com a restrição desligada
  if (enderecos.some(nosso)) return !enderecos.some((u) => soEmMesaMista.has(u));
  // as cartas dos outros domínios (Graça, Valor, Lâmina, Falange) são as oficiais
  return item.type === 'domainCard' && enderecos.some((u) => /^Compendium\.daggerheart(-core)?\./.test(u ?? ''));
}

/** Cada classe Kagune tem uma subclasse só: não há o que escolher. */
async function porSubclasse(app) {
  const { class: classe, subclass } = app.setup;
  if (!nosso(classe?.uuid) || subclass?.uuid) return false;
  const unica = (await classe.system.fetchSubclasses()).find((s) => nosso(s.uuid));
  if (!unica || app.setup.class !== classe) return false;
  app.setup.subclass = unica;
  app.setup.visibility = app.getUpdateVisibility();
  return true;
}

export function prepararAssistente() {
  const { CharacterCreation } = game.system.api.applications.characterCreation;
  const { ItemBrowser } = game.system.api.applications.ui;
  const acoes = CharacterCreation.DEFAULT_OPTIONS.actions;

  const verCompendio = acoes.viewCompendium;
  acoes.viewCompendium = function (...args) {
    noAssistente = true;
    try {
      return verCompendio.apply(this, args);
    } finally {
      noAssistente = false;
    }
  };

  const abrir = ItemBrowser.prototype.open;
  ItemBrowser.prototype.open = function (presets = {}) {
    this.soTokyoGhoul = cfg('restringir') && (noAssistente || (presets.render?.noFolder === true && FILTRADOS.has(presets.folder)));
    return abrir.call(this, presets);
  };

  const soltar = CharacterCreation.prototype._onDrop;
  CharacterCreation.prototype._onDrop = async function (event) {
    // a leitura do que foi arrastado precisa ser imediata: depois de um await, o navegador esvazia o evento
    const { uuid } = foundry.applications.ux.TextEditor.implementation.getDragEventData(event);
    if (cfg('restringir') && uuid && !permitido(fromUuidSync(uuid))) {
      ui.notifications.warn('Esta opção não faz parte de Tokyo Ghoul × Daggerheart. Escolha uma da lista do assistente.');
      return;
    }
    const antes = this.setup.class?.uuid;
    await soltar.call(this, event);
    const classe = this.setup.class;
    if (await porSubclasse(this)) this.render();
    if (classe?.uuid !== antes && nosso(classe?.uuid)) {
      const pele = await fromUuid(classe.system.characterGuide.suggestedArmor);
      if (pele) this.equipment.armor = pele;
      this.render();
    }
  };

  const desenhar = CharacterCreation.prototype._onRender;
  CharacterCreation.prototype._onRender = async function (contexto, opcoes) {
    await desenhar.call(this, contexto, opcoes);
    enfeitar(this);
  };

  const terminar = acoes.finish;
  acoes.finish = async function (evento, botao) {
    const ator = this.character;
    await terminar.call(this, evento, botao);
    await EscolhasDoKagune.oferecer(ator);
  };
}

/** Roda depois que as configurações existem: o filtro oficial do navegador passa a conhecer a restrição. */
export function prepararNavegador() {
  const { CompendiumBrowserSettings } = CONFIG.DH.SETTINGS.gameSettings;
  const proto = Object.getPrototypeOf(game.settings.get(CONFIG.DH.id, CompendiumBrowserSettings));
  const excluido = proto.isEntryExcluded;
  proto.isEntryExcluded = function (item) {
    return excluido.call(this, item) || Boolean(ui.compendiumBrowser?.soTokyoGhoul && !permitido(item));
  };
  indicePersonagem().then((todos) => todos.filter((e) => e.marcas.mesaMista).forEach((e) => soEmMesaMista.add(e.uuid)));
}

const LEGENDAS = { class: 'Classe', ancestry: 'Ancestralidade', community: 'Comunidade', domainCards: 'Cartas de domínio' };
const BOTOES = { close: 'Cancelar', setupGoNext: 'Avançar', useSuggestedTraits: 'Usar' };

function enfeitar(app) {
  const raiz = app.element;
  raiz.classList.toggle('tg-restrito', cfg('restringir'));
  // palavras que o sistema tira de textos gerais: trocadas só aqui dentro, para o assistente ficar todo em português
  for (const [aba, nome] of Object.entries(LEGENDAS)) {
    const legenda = raiz.querySelector(`section.tab[data-tab="${aba}"] fieldset > legend`);
    if (legenda) legenda.textContent = nome;
  }
  for (const [acao, nome] of Object.entries(BOTOES)) {
    for (const botao of raiz.querySelectorAll(`button[data-action="${acao}"]:not(.header-control)`)) {
      if (botao.closest('.window-content')) botao.textContent = nome;
    }
  }
  const ghoul = nosso(app.setup.class?.uuid);
  const quadroSubclasse = raiz.querySelector('.subclass-card');
  if (quadroSubclasse) quadroSubclasse.hidden = ghoul || (cfg('restringir') && !app.setup.class?.uuid);
  if (!ghoul) return;

  const atributo = CONFIG.DH.ACTOR.abilities[app.setup.subclass?.system?.spellcastingTrait];
  const caixaClasse = raiz.querySelector('.class-card')?.closest('fieldset');
  caixaClasse?.querySelector('.tg-nota')?.remove();
  if (atributo) {
    caixaClasse?.append(Object.assign(document.createElement('p'), {
      className: 'tg-nota', textContent: `Atributo do Kagune: ${game.i18n.localize(atributo.label)}. Já vem com a classe.`,
    }));
  }

  // o Kagune é uma habilidade, não uma arma: o quadro de armas vira uma explicação
  const armas = raiz.querySelector('.primary-weapon-card')?.closest('fieldset.equipment-selection');
  if (armas) {
    const nota = document.createElement('p');
    nota.className = 'tg-nota';
    nota.textContent = 'Seu Kagune é a sua arma. O golpe básico entra na ficha com a classe, e as Fundações você escolhe na próxima janela, depois de terminar.';
    armas.replaceChildren(Object.assign(document.createElement('legend'), { textContent: 'Kagune' }), nota);
  }
  // a Pele já está escolhida, e as classes Kagune só trazem o item de classe
  const pele = raiz.querySelector('.armor-card')?.closest('fieldset');
  const sugestao = pele?.querySelector('.suggestion-container');
  if (sugestao?.querySelector('.taken')) sugestao.hidden = true;
  for (const quadro of raiz.querySelectorAll('.main-equipment-selection.triple > fieldset')) {
    if (quadro.querySelector('.simple-equipment')) quadro.querySelector('legend').textContent = 'Item de classe';
    else quadro.hidden = true;
  }
}
