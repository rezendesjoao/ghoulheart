/**
 * O sistema só existe em inglês. Aqui estão, no vocabulário dos livros, os textos do assistente de criação,
 * os nomes que aparecem nele (atributos, domínios, tipos de item) e o que se lê nas mensagens do chat.
 * O que a mesa escolheu para a ficha e os ajustes na tradução instalada ficam em correcoes.mjs.
 */
import { CORRECOES, FICHA, LACUNAS } from './correcoes.mjs';

const ASSISTENTE = {
  tabs: {
    ancestry: 'Ancestralidade', community: 'Comunidade', class: 'Classe', experience: 'Experiências', traits: 'Atributos',
    domainCards: 'Cartas de domínio', equipment: 'Equipamento', story: 'História',
  },
  ancestryNamePlaceholder: 'Nome da sua ancestralidade',
  buttonTitle: 'Criar personagem',
  choice: 'Escolha',
  finishCreation: 'Terminar a criação',
  heritage: 'Herança',
  initialExperiences: 'Experiências iniciais',
  mixedAncestry: 'Ancestralidade mista',
  newExperience: 'Nova Experiência…',
  selectAncestry: 'Escolha a ancestralidade',
  selectPrimaryAncestry: 'Escolha a ancestralidade principal',
  selectSecondaryAncestry: 'Escolha a segunda ancestralidade',
  selectArmor: 'Escolha a Pele de Ghoul',
  selectClass: 'Escolha a classe',
  selectCommunity: 'Escolha a comunidade',
  selectPrimaryWeapon: 'Escolha a arma principal',
  selectSecondaryWeapon: 'Escolha a arma secundária',
  selectSubclass: 'Escolha a subclasse',
  setupSkipTitle: 'Pular o assistente?',
  setupSkipContent: 'Arrastar isto direto para a ficha pula o assistente de criação, que é o botão piscando no alto da ficha. Quer continuar mesmo assim?',
  startingItems: 'Itens iniciais',
  story: 'História',
  storyExplanation: 'Escolha quais perguntas de origem e de vínculo vão para a biografia do personagem.',
  suggestedArmor: 'Pele de Ghoul',
  suggestedPrimaryWeapon: 'Arma principal sugerida',
  suggestedSecondaryWeapon: 'Arma secundária sugerida',
  suggestedTraits: 'Sugeridos',
  suggestedWeapons: 'Armas sugeridas',
  title: '{actor}: criação de personagem',
  traitIncreases: 'Distribua os atributos',
};

const ATRIBUTOS = {
  agility: ['Agilidade', 'AGI'], strength: ['Força', 'FOR'], finesse: ['Acuidade', 'ACU'],
  instinct: ['Instinto', 'INS'], presence: ['Presença', 'PRE'], knowledge: ['Conhecimento', 'CON'],
};

const DOMINIOS = {
  arcana: 'Arcano', blade: 'Lâmina', bone: 'Falange', codex: 'Códice', dread: 'Pavor', grace: 'Graça', midnight: 'Meia-noite',
  sage: 'Sabedoria', splendor: 'Esplendor', valor: 'Valor',
};

const TIPOS = {
  ancestry: 'Ancestralidade', community: 'Comunidade', class: 'Classe', subclass: 'Subclasse', domainCard: 'Carta de domínio',
  feature: 'Habilidade', armor: 'Armadura', weapon: 'Arma', consumable: 'Consumível', loot: 'Item',
};

const NAVEGADOR = {
  windowTitle: 'Navegador de compêndios', columnName: 'Nome', tooltipFilters: 'Filtros', tooltipErase: 'Limpar',
  levelMin: 'Nível (mínimo)', levelMax: 'Nível (máximo)', recallCostMin: 'Custo de troca (mínimo)', recallCostMax: 'Custo de troca (máximo)',
};

const CHAT = {
  GENERAL: {
    Action: { single: 'Ação' }, Advantage: { short: 'Vant.' }, Disadvantage: { short: 'Desv.' },
    Bonuses: { rest: { downtimeAction: 'Movimento de repouso', target: 'Alvo', targetSelf: 'Você' } },
    Effect: { single: 'Efeito', plural: 'Efeitos' }, HitPoints: { single: 'PV', plural: 'PV', short: 'PV' }, Roll: { basic: 'Rolagem' },
    criticalShort: 'Crítico', criticalSuccess: 'Sucesso crítico', custom: 'Especial', customModifier: 'Modificador',
    d20Roll: 'Rolagem de d20', damage: 'Dano', damageModifier: 'Modificador base', damageRoll: 'Rolagem de dano', description: 'Descrição',
    difficulty: 'Dificuldade', duality: 'Dualidade',
    dualityRoll: 'Rolagem de Dualidade', fateRoll: 'Rolagem de Destino', fear: 'Medo', formula: 'Fórmula', healing: 'Cura',
    healingRoll: 'Rolagem de cura', reactionRoll: 'Teste de reação', rollWith: 'Teste de {roll}',
    hit: { single: 'Acertou', plural: 'Acertos' }, hope: 'Esperança', immune: 'Imune', levelShort: 'Nv',
    miss: { single: 'Errou', plural: 'Erros' }, noTarget: 'Sem alvos', rerolled: 'Rolado de novo', rerollThing: 'Rolar {thing} de novo',
    resistant: 'Resistente', result: { single: 'Resultado' }, stress: 'PF', summon: { plural: 'Invocações' },
    withThing: 'Com {thing}',
  },
  ACTIONS: {
    TYPES: { damage: { name: 'Dano', critical: 'Dano crítico' }, healing: { name: 'Cura' } },
    Settings: { fullRestore: { inChatRoll: 'Tudo' } },
    Reload: { checkReload: 'Rolar recarga', notRolled: 'Não rolado', checkFailed: 'Falhou', checkPassed: 'Passou' },
  },
  APPLICATIONS: {
    Downtime: {
      shortRest: {
        title: 'Descanso curto',
        tendToWounds: { name: 'Tratar Feridas', description: 'Descreva como você se remenda às pressas e limpe PV iguais a 1d4 + seu patamar. Pode fazer isso por um aliado em vez de por você.' },
        clearStress: { name: 'Reduzir Fadiga', description: 'Descreva como você desabafa ou se recompõe e limpe PF iguais a 1d4 + seu patamar.' },
        repairArmor: { name: 'Reparar Armadura', description: 'Descreva como você conserta a armadura às pressas e recupere PA iguais a 1d4 + seu patamar. Pode fazer isso na armadura de um aliado em vez da sua.' },
        prepare: { name: 'Preparar-se', description: 'Descreva como você se prepara para o que vem pela frente e ganhe 1 PE.' },
        prepareWithFriends: { name: 'Preparar-se em grupo', description: 'Você se prepara com uma ou mais pessoas do grupo, e cada uma ganha 2 PE.' },
      },
      longRest: {
        title: 'Descanso longo',
        tendToWounds: { name: 'Tratar Todas as Feridas', description: 'Descreva como você cuida dos ferimentos e limpe todos os PV marcados. Pode fazer isso por um aliado em vez de por você.' },
        clearStress: { name: 'Zerar Fadiga', description: 'Descreva como você desabafa ou se recompõe e limpe todos os PF marcados.' },
        repairArmor: { name: 'Reparar Armadura por Completo', description: 'Descreva como você passa um tempo consertando a armadura e recupere todos os PA dela. Pode fazer isso na armadura de um aliado em vez da sua.' },
        prepare: { name: 'Preparar-se', description: 'Descreva como você se prepara para o dia seguinte e ganhe 1 PE.' },
        prepareWithFriends: { name: 'Preparar-se em grupo', description: 'Você se prepara com uma ou mais pessoas do grupo, e cada uma ganha 2 PE.' },
        workOnAProject: { name: 'Trabalhar em um Projeto', description: 'Comece um projeto ou continue um que já está em andamento.' },
      },
    },
  },
  CONFIG: {
    Burden: { oneHanded: 'Uma mão', twoHanded: 'Duas mãos' },
    DamageType: {
      physical: { name: 'Físico', abbreviation: 'fís' }, magical: { name: 'Mágico', abbreviation: 'mág' }, direct: { short: 'Direto' },
    },
    DeathMoves: {
      avoidDeath: { name: 'Evitar a Morte', description: 'Seu personagem escapa da morte e encara as consequências. Ele cai inconsciente por um tempo, e você e o mestre descrevem como a situação piora. Enquanto estiver assim, ele não se move, não age e não pode ser alvo de ataques. Ele acorda quando um aliado limpar 1 PV dele ou mais, ou quando o grupo terminar um descanso longo. Depois de cair, role o seu Dado de Esperança. Se o valor for igual ou menor que o nível do personagem, ele ganha uma cicatriz: risque para sempre um espaço de PE e combine com o mestre o que ela muda na história e como pode ser curada, se puder. Se você riscar o último espaço de PE, a jornada do personagem termina.' },
      riskItAll: { name: 'Arriscar Tudo', description: 'Role os seus Dados de Dualidade. Se o Dado de Esperança for maior, seu personagem continua de pé e limpa PV e PF no valor desse dado, divididos como você quiser. Se o Dado de Medo for maior, ele atravessa o véu da morte. Se os dois derem o mesmo valor, ele continua de pé e limpa todos os PV e PF.' },
      blazeOfGlory: { name: 'Sacrifício Glorioso', description: 'Seu personagem abraça a morte e deixa o mundo em um sacrifício glorioso. Faça uma última ação: ela é um sucesso crítico automático, se o mestre aprovar, e depois você atravessa o véu da morte. ATENÇÃO: o personagem recebeu o efeito Sacrifício Glorioso, e toda Rolagem de Dualidade dele será um crítico.' },
    },
    DomainCardTypes: { ability: 'Talento', spell: 'Feitiço', grimoire: 'Grimório' },
    HealingType: {
      hitPoints: { name: 'PV', inChatRoll: 'Dano' }, stress: { name: 'PF', inChatRoll: 'PF' }, hope: { name: 'PE', inChatRoll: 'PE' },
      armor: { name: 'PA', inChatRoll: 'PA' }, fear: { name: 'Medo', inChatRoll: 'Medo' }, resource: { name: 'Recurso', inChatRoll: 'Recurso' },
    },
    Range: {
      self: { name: 'Você' }, melee: { name: 'Corpo a Corpo' }, veryClose: { name: 'Muito Próximo' }, close: { name: 'Próximo' },
      far: { name: 'Distante' }, veryFar: { name: 'Muito Distante' },
    },
  },
  ITEMS: { DomainCard: { recallCost: 'Custo de Troca' }, Armor: { baseScore: 'PA', baseThresholds: { base: 'Limiares' } } },
  UI: {
    Chat: {
      action: { title: 'Ação' },
      appliedTo: 'Em quem',
      attackRoll: { rollDamage: 'Rolar dano', rollHealing: 'Rolar cura', applyEffect: 'Aplicar efeitos' },
      blind: 'Às cegas',
      clearResource: 'Limpou {quantity} {resource}',
      clearResourceFully: 'Limpou todo o {resource}',
      damageRoll: {
        dealDamage: 'Causar dano', noTokensSelected: 'Nenhum token', setSelectedAsTargets: 'Usar os selecionados como alvos',
        targetingInitial: 'Alvos', targetingSelected: 'Selecionados', totalTargetedTokens: 'Total: {total}',
      },
      damageSummary: { title: 'Dano sofrido', healingTitle: 'Cura recebida', undoDamage: 'Desfazer: {type}' },
      deathMove: {
        title: 'Movimento de morte',
        gainScar: 'Você ganhou uma cicatriz.',
        avoidScar: 'Você escapou de uma nova cicatriz.',
        journeysEnd: 'Com {scars} cicatrizes, você riscou o último espaço de PE. A jornada do seu personagem termina aqui.',
        blazeOfGlory: 'O efeito Sacrifício Glorioso foi aplicado.',
        riskItAllCritical: 'Crítico! Todos os PV e PF marcados foram limpos.',
        riskItAllFailure: 'O Dado de Medo foi maior. Você atravessou o véu da morte.',
        riskItAllSuccess: 'O Dado de Esperança foi maior: limpe até {hope} PV e PF.',
        riskItAllSuccessWithEnoughHope: 'O Dado de Esperança cobre tudo o que estava marcado. Todos os PV e PF foram limpos.',
        riskItAllDialogButton: 'Limpar PV e PF',
      },
      dicePool: { title: 'Dados' },
      dualityRoll: { abilityCheckTitle: 'Teste de {ability}' },
      effectSummary: { title: 'Efeitos aplicados', immunityTo: 'Imune a: {immunities}' },
      healingRoll: { applyHealing: 'Aplicar cura' },
      markResource: 'Marcou {quantity} {resource}',
      refreshMessage: { title: 'Recursos renovados', header: 'Renovados' },
      reloadWeapon: 'Recarregou {weapon}',
      reroll: { confirmTitle: 'Rolar de novo', confirmText: 'Quer mesmo rolar este dado de novo?' },
      resourceRoll: { title: 'Rolagem de recurso', playerMessage: '{user} rolou de novo: {name}' },
      restoreWeaponResource: 'Devolveu {quantity} a {weapon}',
      saveRoll: { reactionRollAllTargets: 'Teste de reação de todos os alvos' },
    },
    ChatLog: { rerollActionRoll: 'Rolar a ação de novo', rerollDamage: 'Rolar o dano de novo' },
    Notifications: {
      noTargetsSelected: 'Nenhum alvo selecionado.', noTargetsHit: 'Nenhum alvo foi atingido.',
      attackTargetDoesNotExist: 'Esse token não existe mais.',
    },
    Tooltip: { pendingSaves: 'Faltam testes de reação' },
  },
};

/** Entrega cada texto de um grupo com o caminho completo dele. */
function percorrer(textos, fazer, caminho = '') {
  for (const [chave, valor] of Object.entries(textos)) {
    const aqui = caminho ? `${caminho}.${chave}` : chave;
    if (typeof valor === 'object') percorrer(valor, fazer, aqui);
    else fazer(aqui, valor);
  }
}

/** A tradução do TaylorHo grava todos os textos dela de novo depois deste aviso, sem hora certa para acabar. */
const TRADUCAO = 'daggerheart-translations-pt-br';

/**
 * O grupo onde um texto mora e o nome dele ali. De uma versão para outra o sistema troca texto por grupo e grupo por texto:
 * o que não cabe mais fica de fora, sem levar os outros junto.
 */
function lugar(translations, caminho) {
  const partes = caminho.split('.');
  const nome = partes.pop();
  let grupo = translations;
  for (const p of partes) {
    grupo = grupo[p] ??= {};
    if (typeof grupo !== 'object') return null;
  }
  return typeof grupo[nome] === 'object' ? null : { grupo, nome };
}

export function aplicarTextos() {
  const { translations, lang } = game.i18n;
  const foundryEmPortugues = lang.startsWith('pt');

  // o que já veio traduzido fica; com o Foundry em inglês, a tradução instalada ainda vai chegar e passar por cima
  const completar = (caminho, valor) => {
    const l = lugar(translations, caminho);
    if (l && (!foundryEmPortugues || l.grupo[l.nome] === undefined)) l.grupo[l.nome] = valor;
  };
  // este texto vale mais do que qualquer tradução: quem gravar por cima depois não muda nada
  const fixar = (caminho, valor) => {
    const l = lugar(translations, caminho);
    if (l) Object.defineProperty(l.grupo, l.nome, { configurable: true, enumerable: true, get: () => valor, set() {} });
  };

  percorrer({ DAGGERHEART: { APPLICATIONS: { CharacterCreation: ASSISTENTE } } }, fixar);
  if (!foundryEmPortugues && !game.modules.get(TRADUCAO)?.active) return;

  const comRotulo = Object.fromEntries(Object.entries(DOMINIOS).map(([k, label]) => [k, { label }]));
  const comSigla = Object.fromEntries(Object.entries(ATRIBUTOS).map(([k, [name, short]]) => [k, { name, short }]));
  percorrer({ TYPES: { Item: TIPOS }, DAGGERHEART: { CONFIG: { Traits: comSigla }, GENERAL: { Domain: comRotulo }, UI: { ItemBrowser: NAVEGADOR } } }, completar);
  percorrer({ DAGGERHEART: CHAT }, completar);
  percorrer(LACUNAS, completar);
  percorrer(CORRECOES, fixar);
  percorrer(FICHA, fixar);
}
