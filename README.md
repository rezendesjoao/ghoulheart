# Ghoulheart

Homebrew de Tokyo Ghoul para [Daggerheart](https://github.com/Foundryborne/daggerheart), em português, como módulo do Foundry VTT.

Feito e testado no **Foundry 14.371** com o **Daggerheart 2.14.1**.

## Instalar

No Foundry, abra **Instalar Módulo** e cole este endereço no campo do manifesto:

```
https://github.com/rezendesjoao/ghoulheart/releases/latest/download/module.json
```

Depois entre no mundo e ligue o módulo em **Gerenciar Módulos**. Na primeira vez, ele pergunta ao mestre se quer copiar os diários para a barra lateral.

## O que vem

Tudo fica na pasta **Ghoulheart** da aba de compêndios.

| Compêndio | Quem vê | O que tem |
|---|---|---|
| Personagem | Todos | 4 classes Kagune, 156 Fundações, Especializações e Maestrias, o Ghoul e 7 variantes, Meio-Humano, 25 comunidades, 39 cartas do domínio Kagune, Pele de Ghoul |
| Itens e Peças Únicas | Todos | 17 consumíveis e 10 peças únicas |
| Quinques e Arsenal | Mestre | 15 Quinques, 9 truques de oficina e o arsenal da Comissão |
| Adversários | Mestre | 39 adversários, do recruta ao Colosso do Subsolo |
| Ambientes | Mestre | 13 ambientes |
| Diários dos Jogadores | Todos | Manual, classes, Kagunes de Exemplo, domínio, Kakuja e itens |
| Diários do Mestre | Mestre | Mundo, Quinques, bestiário e caderno do mestre |

## Criar um personagem

Use o assistente do próprio sistema: o botão **Criar personagem**, no alto de uma ficha vazia. Com o módulo ligado, ele mostra só:

- as classes **Ukaku, Koukaku, Rinkaku e Bikaku**, cada uma com o seu Atributo do Kagune fixo (Agilidade, Força, Instinto e Acuidade). Não há subclasse para escolher;
- o **Ghoul** e suas 7 variantes;
- as **25 comunidades** da cidade, do barista ao preso, cobrindo a origem de todo mundo da história;
- as cartas do domínio **Kagune** e do outro domínio da classe (Graça, Valor, Lâmina ou Falange, que são as oficiais do sistema).

A Pele de Ghoul já entra como armadura. Ao terminar, abre a janela **Escolhas do Kagune**, para as Fundações. Ela sabe quantas a sua variante dá.

## Kagunes de Exemplo

Quer jogar com um Kagune igual ao do Ayato? O diário **Kagunes de Exemplo** traz 20 já montados do nível 1 ao 10, cinco de cada tipo: Touka, Ayato, Yomo, Eto e Takizawa; Tsukiyama, Urie, Naki, Hinami e Donato; Kaneki, Rize, Yamori, Saiko e Kurona; Nishiki, Koma, Noro, Tatara e Mutsuki. A última página tem a receita curta de todos os outros.

Cada nome de habilidade ali é um link: clique para ler ou arraste para a ficha.

## Fome, Exposição e Dinheiro

Embaixo do retrato, na ficha, ficam a **Fome** (0 a 3) e a **Exposição** (0 a 10), com o nome do estágio atual. Clique em uma casa para marcar até ela, e na última marcada para voltar uma. A Fome é a mesma do contador do Kakugan: em Voraz, o dano extra entra sozinho.

O ouro vira uma moeda só, **Dinheiro**. Na primeira vez que o mestre entra no mundo, o módulo muda a configuração de moedas do sistema e converte o que as fichas já tinham: 1 punhado vale 10, 1 bolsa vale 100 e 1 baú vale 1.000.

## Ciclo de vantagens

Ukaku vence Bikaku, que vence Rinkaku, que vence Koukaku, que vence Ukaku. Quem ataca o tipo que vence causa **+2 de dano**, e o módulo soma sozinho: marque o alvo e role. O bônus aparece com o nome na conta do dano. Com vários alvos de tipos diferentes, ele entra só em quem deve, na hora de aplicar.

O tipo do personagem vem da classe. O do adversário fica na ficha dele, em **Kagune**, que só o mestre vê: os do bestiário já vêm marcados, e os que trocam de tipo você escolhe ali.

## Visual de mangá

As fichas, as janelas do sistema, os diários, o chat e a interface do Foundry ficam em preto e branco, com quadros de traço grosso, retícula e linhas de foco. O retrato do personagem também sai em preto e branco, mas o arquivo da imagem não muda. Cada pessoa escolhe até onde vai nas configurações.

As 39 cartas do domínio Kagune usam a mesma arte, no padrão das cartas oficiais. Cartas que já estavam em fichas trocam o ícone antigo sozinhas, uma vez, quando o mestre entra no mundo. Imagem que você mesmo escolheu fica como está.

### Ícones

Cada habilidade, ancestralidade, comunidade e classe tem um ícone próprio, em traço limpo de mangá. São 272 desenhos, e o fundo diz o que a peça é:

| Fundo | O que é |
|---|---|
| Preto | Habilidade de classe, de ancestralidade ou de comunidade, Fundação e Pele de Ghoul |
| Branco, com linhas de velocidade | Especialização e item da classe |
| Preto, com explosão | Maestria |
| Retícula | Classe, subclasse, ancestralidade e comunidade |

As fichas que já existiam trocam os ícones sozinhas, uma vez, quando o mestre entra no mundo. Imagem que você mesmo escolheu fica como está. Itens, Quinques, adversários e ambientes usam as imagens do Foundry.

### O chat

Cada mensagem é um quadro. A rolagem mostra o número, se saiu com Esperança ou com Medo e os dados; um clique nela abre a fórmula. Com Medo, o quadro fica preto. No crítico, saem as linhas de foco. A descrição das habilidades e o texto das cartas começam recolhidos, e também abrem com um clique.

Fala de personagem vira balão, sussurro tem linha tracejada, e cada alvo ocupa uma linha.

### A interface do Foundry

A barra lateral, as ferramentas, as macros, as cenas, o Medo, as contagens, os menus, os avisos, a pausa e as janelas seguem o mesmo traço. O que flutua sobre o mapa é preto, e o que se lê é papel. No combate, quem está com a vez ganha linhas de foco em volta.

A cor fica onde ela informa: nos mapas e tokens, em cada jogador e na lateral das pastas. As imagens das listas voltam à cor quando você passa o mouse. As janelas de outros módulos recebem só a moldura e mantêm as cores delas; as de modelo antigo viram papel também.

## Em português

Com o Foundry em português, o módulo já traduz o assistente, os nomes da ficha, o repouso e o chat, com os termos do livro básico brasileiro. Para o resto do sistema, use junto a [tradução do TaylorHo](https://github.com/TaylorHo/fvtt-daggerheart-translations-pt-br): os dois se completam, e o módulo ajusta os textos em que ela ainda não usa os termos do livro.

Na ficha, os rótulos são curtos, **PV, PF e PA**, e a biografia tem **Alcunha** e **Filiação** no lugar de Pronomes e Fé.

## Subir de nível

A janela de avanço ganha a opção **Evoluir o Kagune**, uma vez por patamar. Ao salvar, o módulo troca a Pele de Ghoul pela do patamar novo e abre as escolhas que chegaram: Especialização no nível 2, Maestria e o Despertar da variante no nível 5.

A janela também fica no menu do alto da ficha.

## Configurações

| Opção | O que faz |
|---|---|
| Só opções de Ghoulheart na criação de personagem | Ligada de fábrica. Desligue em mesas mistas: as opções oficiais e o Meio-Humano voltam a aparecer. |
| Abrir as escolhas do Kagune sozinho | Por jogador. Desligada, a janela só abre pelo menu da ficha. |
| Fichas com visual de mangá | Por jogador: todas as janelas do sistema (de fábrica), só a ficha de personagem, ou o visual original do Daggerheart. |
| Interface do Foundry com visual de mangá | Por jogador. Ligada de fábrica. Desligada, a barra, os menus e as janelas do Foundry voltam ao visual original. |
| Chat com visual de mangá | Por jogador: mangá com o texto recolhido (de fábrica), mangá com o texto aberto, ou o visual original do Daggerheart. |
| Importar os diários | Copia os 11 diários para a aba Diários, com pasta e permissões. Rodar de novo atualiza o texto, apaga as páginas do módulo que saíram do livro e não duplica. |

## O que fica com você

- **Uma vez por cena:** o sistema não conta esse limite. O texto avisa.
- **Contadores** (Cristais, Placas, Tentáculos, Fome, Travas) ficam na linha da habilidade. No Pêndulo, 0 é Guarda e 1 é Bote.
- **Bônus opcionais**, como a Rajada, aparecem na janela da rolagem para marcar.
- **Dossiê, Laços, Peso e Fator RC** não têm campo na ficha. As regras estão nos diários.
- **Kakuja, Quimera e mutações** estão só nos diários.

## Aviso

Os ícones das habilidades são desenhos originais, gerados por inteligência artificial (ChatGPT).

Conteúdo de fã, gratuito e não oficial. Tokyo Ghoul é de Sui Ishida e da Shueisha. Daggerheart é da Darrington Press. Este módulo não é afiliado a nenhum deles nem endossado por eles.
