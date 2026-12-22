/**
 * O sistema só existe em inglês. Aqui estão, no vocabulário da edição brasileira, os textos do assistente
 * de criação e os nomes que aparecem nele (atributos, domínios, tipos de item).
 */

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
  selectSubclass: 'Escolha o Atributo do Kagune',
  setupSkipTitle: 'Pular o assistente?',
  setupSkipContent: 'Arrastar isto direto para a ficha pula o assistente de criação, que é o botão piscando no alto da ficha. Quer continuar mesmo assim?',
  startingItems: 'Itens iniciais',
  story: 'História',
  storyExplanation: 'Escolha quais perguntas de origem e de vínculo vão para a biografia do personagem.',
  suggestedArmor: 'Pele de Ghoul',
  suggestedPrimaryWeapon: 'Arma principal sugerida',
  suggestedSecondaryWeapon: 'Arma secundária sugerida',
  suggestedTraits: 'Usar os atributos sugeridos',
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

export function aplicarTextos() {
  const { translations, lang } = game.i18n;
  const emPortugues = lang.startsWith('pt');
  const por = (caminho, valor, sempre = false) => {
    if (typeof valor === 'object') return Object.entries(valor).forEach(([k, v]) => por(`${caminho}.${k}`, v, sempre));
    // em português, quem já tem uma tradução do sistema instalada fica com a dela
    if (sempre || !foundry.utils.hasProperty(translations, caminho)) foundry.utils.setProperty(translations, caminho, valor);
  };
  por('DAGGERHEART.APPLICATIONS.CharacterCreation', ASSISTENTE, !emPortugues);
  if (!emPortugues) return;
  for (const [k, [nome, sigla]] of Object.entries(ATRIBUTOS)) por(`DAGGERHEART.CONFIG.Traits.${k}`, { name: nome, short: sigla });
  for (const [k, nome] of Object.entries(DOMINIOS)) por(`DAGGERHEART.GENERAL.Domain.${k}.label`, nome);
  for (const [k, nome] of Object.entries(TIPOS)) por(`TYPES.Item.${k}`, nome);
  por('DAGGERHEART.UI.ItemBrowser', NAVEGADOR);
}
