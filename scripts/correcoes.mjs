/**
 * Palavras que o módulo garante com o Foundry em português, venha de onde vier a tradução do sistema.
 *
 * FICHA é escolha da mesa. CORRECOES ajusta a tradução do TaylorHo (daggerheart-translations-pt-br 1.1.5) onde ela ainda
 * não usa os termos do livro básico em português ou ficou com palavras em inglês. LACUNAS é o que o sistema ganhou
 * depois dela: assim que ela traduzir, vale o dela. As chaves são as do Daggerheart 2.14.1, e os termos, os do livro.
 */

export const FICHA = {
  DAGGERHEART: {
    GENERAL: { armorSlots: 'PA', stress: 'PF' },
    ACTORS: { Character: { pronouns: 'Alcunha', faith: 'Filiação' } },
  },
};

const LIMIAR_DO_ALVO = (qual) => ({
  label: `Muda o Limiar ${qual} do Alvo no Ataque`, hint: `O dano causado conta o Limiar ${qual} do alvo já mudado`,
});

export const LACUNAS = {
  DAGGERHEART: {
    ACTIONS: { RollField: { diceRolling: { custom: 'Fórmula Própria' } } },
    ACTORS: { Adversary: { adversaryPools: 'Reservas', adversaryPoolsDisabled: 'As reservas do adversário só mudam a partir de um token na cena' } },
    CONFIG: { ConditionalType: { duality: 'Dualidade' } },
    EFFECTS: {
      ChangeTypes: {
        bonus: {
          name: 'Bônus',
          FIELDS: {
            affects: { label: 'Afeta', choices: { roll: 'Testes', damage: 'Dano', healing: 'Cura' } },
            identifier: { label: 'Identificador' }, damageType: { label: 'Tipo de Dano' },
          },
        },
        bonusAdjustment: {
          name: 'Ajuste de Bônus',
          FIELDS: { mode: { label: 'Modo' }, identifier: { label: 'Identificador' }, change: { type: { label: 'Propriedade' } } },
        },
      },
      Conditionals: { duality: { dualityType: 'Resultado da Dualidade' } },
    },
    GENERAL: {
      Rules: { attack: { damage: { modifyDamageThresholds: { major: LIMIAR_DO_ALVO('Maior'), severe: LIMIAR_DO_ALVO('Grave') } } } },
      damageTakenMultiplier: '{damage}X de Dano',
      tag: { single: 'Etiqueta', plural: 'Etiquetas' },
    },
    ITEMS: {
      Feature: {
        adversaryPools: 'Reservas de Adversários', characterVariables: 'Variáveis do Personagem',
        characterVariablesTooltip: 'Valores definidos que entram no personagem e que outras habilidades usam',
        variableProperty: 'Propriedade', variableInitialValue: 'Valor Inicial',
      },
    },
    SETTINGS: {
      Menu: {
        ShowGenericStatusEffects: {
          name: 'Mostrar as Condições do Foundry', label: 'Mostrar as Condições do Foundry',
          hint: 'Soma as condições genéricas do Foundry à lista de condições do token',
        },
      },
    },
  },
};

const PREPARAR_EM_GRUPO = { prepareWithFriends: { name: 'Preparar-se em Grupo' } };

export const CORRECOES = {
  TYPES: { Actor: { party: 'Grupo' } },
  DAGGERHEART: {
    ACTIONS: {
      Config: {
        beastform: {
          exact: { label: 'Patamar Máximo da Forma de Fera', hint: 'Vazio, vale o patamar do personagem' },
          modifications: { traitBonuses: { label: { single: 'Bônus de Atributo', plural: 'Bônus de Atributos' } } },
        },
      },
      Settings: { criticalThreshold: 'Limiar de Crítico' },
      TYPES: {
        transform: { prototypeError: 'Só dá para usar uma ação de transformação a partir de um token' },
        evolution: {
          tokenError: 'Só dá para usar uma ação de evolução a partir de um token',
          tokenImage: 'Imagem do Token', dynamicToken: 'Token Dinâmico', dynamicTokenImage: 'Imagem do Token Dinâmico',
          dynamicTokenRing: 'Cor do Anel do Token Dinâmico', dynamicTokenBackground: 'Fundo do Token Dinâmico',
        },
      },
    },
    ACTORS: {
      Adversary: { Embed: { thresholds: 'Limiares' } },
      Character: { cancelBeastform: 'Cancelar Forma de Fera', contextMenu: { toVault: 'Enviar para a Reserva' } },
    },
    APPLICATIONS: {
      ContextMenu: { recall: 'Trocar', toVault: 'Enviar para a Reserva' },
      Countdown: { loopingTypes: { decreasing: 'Decrescente' } },
      CountdownEdit: { title: 'Editar Contagens Regressivas', decreasing: 'Decrescente', hideNewCountdowns: 'Ocultar Contagens Novas' },
      DamageReduction: {
        maxUseableArmor: 'PA disponíveis', armorWithStress: 'Gaste 1 PF para usar 1 PA a mais',
        unfinishedReductionsDialog: { title: 'Reduções Pendentes' },
      },
      Downtime: { shortRest: PREPARAR_EM_GRUPO, longRest: PREPARAR_EM_GRUPO },
      Levelup: {
        finishLevelup: 'Terminar a Subida de Nível', viewModeTitle: '{actor} - Subir de Nível (Só Leitura)',
        tier2: { name: '2º Patamar' }, tier3: { name: '3º Patamar' }, tier4: { name: '4º Patamar' },
      },
      PendingReactionsDialog: { unfinishedRolls: 'Alguns tokens ainda não terminaram os testes de reação.' },
      RiskItAllDialog: { subtitle: 'Limpar PV e PF', finalTitle: 'Como o Personagem Fica' },
      TagTeamSelect: {
        FIELDS: { initiator: { memberId: { label: 'Quem Iniciou' } } },
        initiatingCharacter: 'Quem Iniciou', leaderTitle: 'Quem Iniciou', partyTeam: 'Grupo',
      },
    },
    CONFIG: {
      ActiveEffectExtraPaths: { cast: { label: 'Modificador de Conjuração' } },
      AdversaryTypeCost: {
        minion: 'para cada grupo de Lacaios do tamanho do grupo de personagens.', support: 'para cada Manipulador ou Assistente.',
        standard: 'para cada Horda, Atirador, Oportunista ou Comum.', bruiser: 'para cada Brutamontes.', solo: 'para cada Solo.',
      },
      Condition: { deathMove: { description: 'O personagem está prestes a fazer um Movimento de Morte' } },
      ConditionalPhase: { roll: 'Rolagem' },
      DamageType: { direct: { abbreviation: 'Dir' } },
      FeatureForm: { label: 'Tipo de Habilidade' },
      HealingType: { hitPoints: { name: 'PV' }, stress: { name: 'PF', inChatRoll: 'PF' }, armor: { name: 'PA', inChatRoll: 'PA' } },
      TraitsSpecial: { highest: { label: 'Melhor Atributo', short: 'Melhor Atributo' } },
    },
    EFFECTS: { ChangeTypes: { standardAttack: { FIELDS: { trait: 'Atributo de Ataque' } } } },
    GENERAL: {
      Rules: { conditionImmunities: { restrained: 'Imunidade à Condição: Imobilizado' } },
      Tabs: { deathMoves: 'Movimentos de Morte', roll: 'Rolagem', vault: 'Reserva' },
      Tiers: { typed: '{type}, {tier}º Patamar' },
      armorFeatures: 'Propriedades da Armadura', armors: 'Armaduras', condition: 'Condição', items: 'Itens',
      player: { single: 'Jogador' }, rerolled: 'Rolado de Novo', summon: { plural: 'Invocações' }, traitModifier: 'Modificador de Atributo',
    },
    ITEMS: {
      Beastform: {
        FIELDS: { tokenImg: { label: 'Imagem do Token' } },
        mainTrait: 'Atributo Principal', tokenTitle: 'Token da Forma de Fera', traitBonus: 'Bônus de Atributo',
      },
      Class: { hopeFeatureLabel: 'Habilidade de Esperança de {class}', guide: { inventory: { andEither: 'E Um Destes' } } },
      DomainCard: { loadoutIgnore: 'Ignora o Limite da Mão', vaultActive: 'Ativa na Reserva' },
      Subclass: {
        foundationFeatures: 'Habilidades Fundamentais', specializationFeature: 'Habilidade de Especialização',
        masteryFeature: 'Habilidade de Maestria', rank: { foundation: 'Fundamental' },
      },
    },
    SETTINGS: {
      Appearance: {
        FIELDS: {
          displayCountdownUI: { label: 'Mostrar as Contagens Regressivas' },
          extendAdversaryDescriptions: { label: 'Adversários' }, extendItemDescriptions: { label: 'Itens' },
        },
      },
      Automation: {
        FIELDS: {
          countdownAutomation: { label: 'Automação das Contagens Regressivas' },
          defeated: {
            characterDefault: { label: 'Condição Padrão de Derrota: Personagem' },
            adversaryDefault: { label: 'Condição Padrão de Derrota: Adversário' },
            companionDefault: { label: 'Condição Padrão de Derrota: Companheiro' },
          },
          roll: { damage: { hint: 'Rola o dano e a cura sozinho depois do ataque ou da conjuração.' } },
        },
      },
      Homebrew: {
        adversaryType: { title: 'Tipos de Adversário Personalizados', newType: 'Tipo de Adversário' },
        deleteAdversaryTypeTitle: 'Excluir Tipo de Adversário', downtimeMove: 'Movimento de Repouso',
      },
    },
    UI: {
      Chat: {
        blind: 'Às Cegas',
        clearResource: 'Limpou {quantity} {resource}', clearResourceFully: 'Limpou todo o {resource}', markResource: 'Marcou {quantity} {resource}',
        deathMove: {
          blazeOfGlory: 'O efeito Sacrifício Glorioso foi aplicado.',
          journeysEnd: 'Com {scars} cicatrizes, você riscou seu último espaço de Esperança. A jornada do seu personagem termina aqui.',
          riskItAllCritical: 'Crítico! Todos os PV e PF marcados foram limpos.',
          riskItAllDialogButton: 'Limpar PV e PF',
          riskItAllFailure: 'O Dado de Medo foi maior. Você atravessou o véu da morte.',
          riskItAllSuccess: 'O Dado de Esperança foi maior: limpe até {hope} PV e PF.',
          riskItAllSuccessWithEnoughHope: 'O Dado de Esperança cobre tudo o que estava marcado. Todos os PV e PF foram limpos.',
        },
        refreshMessage: { title: 'Recursos Renovados', header: 'Renovados' },
        tagTeam: { title: 'Rolagem em Equipe' },
      },
      ChatLog: { assignTagRoll: 'Usar na Rolagem em Equipe', rerollActionRoll: 'Rolar a Ação de Novo', rerollDamage: 'Rolar o Dano de Novo' },
      EffectsDisplay: {
        removeThing: '[Botão direito] Remover {thing}', increaseStacks: '[Botão esquerdo] Somar 1', decreaseStacks: '[Botão direito] Tirar 1',
      },
      ItemBrowser: {
        browserSettings: 'Ajustar', columnName: 'Nome', spellcasting: 'Conjuração', thresholds: 'Limiares',
        hitPointsMin: 'PV (mín.)', hitPointsMax: 'PV (máx.)', stressMin: 'PF (mín.)', stressMax: 'PF (máx.)',
        armorScoreMin: 'PA (mín.)', armorScoreMax: 'PA (máx.)', recallCostMin: 'Custo de Troca (mín.)', recallCostMax: 'Custo de Troca (máx.)',
        folders: {
          adversaries: 'Adversários', armors: 'Armaduras', beastforms: 'Formas de Fera', communities: 'Comunidades',
          domainCards: 'Cartas de Domínio', features: 'Habilidades', items: 'Itens', loots: 'Tesouros',
        },
      },
      Notifications: {
        attackTargetDoesNotExist: 'Esse token não existe mais',
        domainTouchRequirement: 'Esta carta de domínio precisa de {nr} cartas de {domain} na mão para funcionar',
        gmMenuRefresh: 'Você renovou as ações e os recursos: {types}',
        gmRequired: 'Esta ação precisa de um mestre conectado',
        loadoutMaxReached: 'A mão está cheia. Mova pelo menos uma carta de domínio para a reserva.',
        noSelectedToken: 'Você não selecionou nenhum token',
        noTokenTargeted: 'Nenhum token marcado como alvo',
        onlyUseableByPC: 'Só dá para usar com o token de um personagem',
      },
      Sidebar: {
        actorDirectory: {
          tier: '{type}, {tier}º Patamar', duplicateToNewTier: 'Duplicar em Outro Patamar', pickTierTitle: 'Escolha o novo patamar deste adversário',
        },
      },
      Tooltip: {
        companionPartnerLevelBlock: 'O companheiro precisa de um parceiro para subir de nível.', middleClick: '[Botão do meio] Manter aberto',
        sendToVault: 'Enviar para a Reserva', tokenSize: 'O tamanho do token na cena',
      },
    },
  },
};
