import { MOD, NOME } from './comum.mjs';
import { prepararAssistente, prepararNavegador } from './assistente.mjs';
import { prepararAvanco } from './avanco.mjs';
import { prepararChat } from './chat.mjs';
import { ImportarDiarios, boasVindas, importarDiarios } from './diarios.mjs';
import { cicloNasFichas, prepararCiclo } from './ciclo.mjs';
import { nomesDoDescanso, prepararDescanso } from './descanso.mjs';
import { prepararDinheiro, umaMoedaSo } from './dinheiro.mjs';
import { EscolhasDoKagune } from './escolhas.mjs';
import { atualizarPele, prepararFicha } from './ficha.mjs';
import { nomeNoMundo, prepararNome } from './ghoulheart.mjs';
import { iconesNasFichas, prepararIcones } from './icones.mjs';
import { prepararInterface } from './interface.mjs';
import { prepararMarcadores } from './marcadores.mjs';
import { nomesNasFichas, prepararNomes } from './nomes.mjs';
import { aplicarTextos } from './textos.mjs';
import { arteNasCartas, prepararVisual } from './visual.mjs';

Hooks.once('init', () => {
  // o domínio Kagune passa a existir para o sistema como qualquer domínio oficial, sem mexer nas configurações do mundo
  CONFIG.DH.DOMAIN.domains.kagune = {
    id: 'kagune',
    label: 'Kagune',
    src: `modules/${MOD}/assets/kagune.svg`,
    description: 'Corpo, fome, caça e o que vem depois. As quatro classes de ghoul compartilham este domínio.',
    color: '#1c1c1e',
  };

  game.settings.register(MOD, 'restringir', {
    name: `Só opções de ${NOME} na criação de personagem`,
    hint: 'O assistente de criação, a subida de nível e os botões da ficha mostram só as classes, ancestralidades, comunidades e cartas do cenário. As cartas de Graça, Valor, Lâmina e Falange continuam sendo as oficiais. Desligue em mesas mistas.',
    scope: 'world', config: true, type: Boolean, default: true,
  });
  game.settings.register(MOD, 'oferecerEscolhas', {
    name: 'Abrir as escolhas do Kagune sozinho',
    hint: 'Ao terminar a criação e ao subir de nível, abre a janela para escolher Fundações, Especialização e Maestria. Ela também fica no menu do alto da ficha.',
    scope: 'client', config: true, type: Boolean, default: true,
  });
  game.settings.register(MOD, 'boasVindas', { scope: 'world', config: false, type: Boolean, default: false });
  game.settings.registerMenu(MOD, 'importarDiarios', {
    name: 'Diários na barra lateral',
    label: 'Importar os diários',
    hint: 'Copia os 11 diários para a aba Diários deste mundo, com pasta e permissões prontas. Rodar de novo atualiza o texto.',
    icon: 'fa-solid fa-book-open', type: ImportarDiarios, restricted: true,
  });

  prepararVisual();
  prepararInterface();
  prepararChat();
  prepararAssistente();
  prepararAvanco();
  prepararFicha();
  prepararMarcadores();
  prepararDinheiro();
  prepararDescanso();
  prepararCiclo();
  prepararNomes();
  prepararIcones();
  prepararNome();
  game.modules.get(MOD).api = { EscolhasDoKagune, atualizarPele, importarDiarios };
});

Hooks.once('i18nInit', aplicarTextos);
// na frente do sistema, que neste mesmo aviso já lê os nomes dos movimentos de repouso
Hooks.events.i18nInit.unshift(Hooks.events.i18nInit.pop());

Hooks.once('ready', async () => {
  prepararNavegador();
  await arteNasCartas();
  await umaMoedaSo();
  await nomesDoDescanso();
  await cicloNasFichas();
  await nomesNasFichas();
  await iconesNasFichas();
  await nomeNoMundo();
  await boasVindas();
});
