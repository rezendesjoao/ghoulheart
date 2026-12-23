/** O chat: cada mensagem é um quadro de mangá, e o texto comprido começa recolhido. */
import { MOD, cfg } from './comum.mjs';
import { revestir } from './interface.mjs';

const LONGOS = '.daggerheart.chat details';

/** O que há na mensagem vira classe, uma vez só. Se o estilo tivesse de procurar com :has(), pesaria em um chat comprido. */
const MARCAS = {
  'tg-rolagem': '.chat-roll',
  'tg-dados': '.message-content > .dice-roll',
  'tg-tabela': '.message-content > .table-draw',
  'tg-carta': '.message-content > .daggerheart.chat:is(.domain-card, .move)',
  'tg-resumo': '.message-content > .daggerheart.chat:is(.damage-summary, .effect-summary, .refresh-message)',
};
function classificar(html) {
  for (const [marca, seletor] of Object.entries(MARCAS)) html.classList.toggle(marca, !!html.querySelector(seletor));
  html.classList.toggle('tg-fala', html.classList.contains('ic') && !Object.keys(MARCAS).some((m) => html.classList.contains(m)));
  // o teste de reação não gera Esperança nem Medo: sem a palavra no resultado, o quadro fica branco
  const palavra = html.querySelector('.roll-result-desc span');
  html.classList.toggle('tg-sem-palavra', !palavra);
  html.classList.toggle('tg-escuro', (html.classList.contains('fear') && !!palavra) || !!html.querySelector('.death-move'));
  for (const e of html.querySelectorAll('.roll-buttons, .ability-card-footer, .target-section > .roll-part-extra')) {
    e.classList.toggle('tg-vazio', !e.querySelector('button, .wrapper > *'));
  }
}

const marcar = () => document.body.classList.toggle('tg-manga-chat', cfg('chat') !== 'nao');

/** Troca de opção com o chat aberto: abre ou fecha o que já está na tela. */
function arrumar() {
  marcar();
  const aberto = cfg('chat') === 'aberto';
  for (const m of document.querySelectorAll('.chat-log .chat-message')) {
    m.querySelector('.description-section')?.classList.toggle('expanded', aberto);
    for (const d of m.querySelectorAll(LONGOS)) d.open = aberto;
  }
}

export function prepararChat() {
  game.settings.register(MOD, 'chat', {
    name: 'Chat com visual de mangá',
    hint: 'Recolhido, o chat mostra só o resultado das rolagens e o nome das cartas; um clique abre dados, fórmula e texto. Só muda a aparência, e vale só para você.',
    scope: 'client', config: true, type: String, default: 'enxuto',
    choices: {
      enxuto: 'Mangá, com o texto recolhido',
      aberto: 'Mangá, com o texto aberto',
      nao: 'Visual original do Daggerheart',
    },
    onChange: () => { arrumar(); revestir(); },
  });
  marcar();

  // o sistema abre a descrição depois do gancho de desenho da mensagem, por isso o fecho entra em volta do método
  const { prototype } = CONFIG.ChatMessage.documentClass;
  const desenhar = prototype.renderHTML;
  prototype.renderHTML = async function (...args) {
    const html = await desenhar.apply(this, args);
    classificar(html);
    if (cfg('chat') !== 'enxuto') return html;
    // ao redesenhar, o Foundry devolve à rolagem o que o jogador já tinha aberto; nas cartas, quem faz isso é o sistema
    html.querySelector('.description-section')?.classList.remove('expanded');
    if (!document.querySelector(`.chat-message[data-message-id="${this.id}"]`)) {
      for (const d of html.querySelectorAll(LONGOS)) d.open = false;
    }
    return html;
  };
}
