/**
 * Fome (0 a 3) e Exposição (0 a 10) na coluna do retrato, tanto na ficha do sistema quanto na do Sleek UI.
 *
 * A Fome é o contador que já mora na habilidade Kakugan e liga sozinho o dano de Voraz: aqui só se mexe nele.
 * A Exposição não tem lugar no sistema, então fica guardada como marca do módulo no próprio personagem.
 */
import { classesNaFicha, tiposDe } from './ciclo.mjs';
import { CLASSES, MOD, PREFIXO, ouvir } from './comum.mjs';

const ESTAGIOS = ['Saciado', 'Faminto', 'Voraz', 'Selvagem'];
const MARCOS = [[10, 'Cerco'], [8, 'Nome'], [5, 'Dossiê'], [3, 'Suspeita'], [0, 'Ninguém desconfia']];

const chaveDe = (item) => item.flags?.[MOD]?.chave ?? '';
const kakuganDe = (ator) => ator.items.find((i) => i.type === 'feature'
  && (chaveDe(i) === 'ancestralidade/kakugan' || i.name.startsWith('Kakugan')));
const doCenario = (ator) => ator.items.some((i) => ['class', 'ancestry'].includes(i.type)
  && (chaveDe(i) || i._stats?.compendiumSource?.startsWith(PREFIXO)));

export const exposicaoDe = (ator) => Math.clamp(Number(ator.getFlag(MOD, 'exposicao')) || 0, 0, 10);

/** O efeito do estágio atual, lido da descrição do Kakugan para o texto ter um dono só. */
function efeitoDaFome(item, valor) {
  const div = document.createElement('div');
  div.innerHTML = item.system.description ?? '';
  return [...div.querySelectorAll('ul:last-of-type li')].map((li) => li.textContent.trim()).find((t) => t.startsWith(`${valor},`)) ?? '';
}

function trilha({ nome, valor, max, estado, dica, editavel, mudar }) {
  const linha = document.createElement('div');
  linha.className = 'tg-marcador';
  linha.dataset.marcador = nome;
  const topo = document.createElement('div');
  topo.className = 'tg-marcador-topo';
  topo.append(
    Object.assign(document.createElement('strong'), { textContent: nome }),
    Object.assign(document.createElement('span'), { textContent: `${valor} · ${estado}` }),
  );
  if (dica) topo.dataset.tooltipText = dica;
  const casas = document.createElement('div');
  casas.className = 'tg-casas';
  for (let n = 1; n <= max; n += 1) {
    const casa = document.createElement('button');
    casa.type = 'button';
    casa.className = 'tg-casa plain';
    casa.disabled = !editavel;
    casa.setAttribute('aria-label', `${nome} ${n}`);
    casa.setAttribute('aria-pressed', String(n <= valor));
    // clicar na última marcada desmarca
    casa.addEventListener('click', () => mudar(n === valor ? n - 1 : n));
    casas.append(casa);
  }
  linha.append(topo, casas);
  return linha;
}

/** Com que tipo a ficha conta no ciclo de vantagens. */
function escolhaDeTipo(ator, nome, opcoes, editavel) {
  const linha = document.createElement('label');
  linha.className = 'tg-tipo';
  const lista = document.createElement('select');
  lista.disabled = !editavel;
  const tipos = tiposDe(ator);
  const atual = tipos.length === CLASSES.length ? 'todos' : tipos[0] ?? '';
  for (const [valor, texto] of opcoes) lista.add(new Option(texto, valor, false, valor === atual));
  lista.addEventListener('change', (evento) => {
    // não é um campo da ficha: o formulário do sistema não precisa saber dele
    evento.stopPropagation();
    ator.setFlag(MOD, 'kagune', lista.value);
  });
  linha.append(Object.assign(document.createElement('strong'), { textContent: nome }), lista);
  linha.dataset.tooltipText = 'Ciclo de vantagens: Ukaku vence Bikaku, que vence Rinkaku, que vence Koukaku, que vence Ukaku. Quem vence causa +2 de dano, somado sozinho.';
  return linha;
}
const comNome = (classes) => classes.map((c) => [c, c[0].toUpperCase() + c.slice(1)]);

function desenharAdversario(app, ator) {
  if (!game.user.isGM) return;
  const depoisDe = app.element.querySelector('.adversary-sidebar-sheet .info-section') ?? app.element.querySelector('.sidebar-content .portrait');
  if (!depoisDe) return;
  app.element.querySelector('.tg-marcadores')?.remove();
  const quadro = document.createElement('section');
  quadro.className = 'tg-marcadores';
  quadro.append(escolhaDeTipo(ator, 'Kagune', [['', 'Nenhum'], ...comNome(CLASSES), ['todos', 'Os quatro']], app.isEditable));
  depoisDe.after(quadro);
}

function desenhar(app) {
  const ator = app.document;
  if (ator?.documentName === 'Actor' && ator.type === 'adversary' && app.element instanceof HTMLElement) desenharAdversario(app, ator);
  if (ator?.documentName !== 'Actor' || ator.type !== 'character' || !(app.element instanceof HTMLElement)) return;
  const depoisDe = app.element.querySelector('.character-sidebar-sheet .info-section') ?? app.element.querySelector('.sidebar-content .portrait');
  if (!depoisDe) return;
  app.element.querySelector('.tg-marcadores')?.remove();

  const kakugan = kakuganDe(ator);
  if (!kakugan && !doCenario(ator)) return;
  const editavel = ator.isOwner && app.isEditable;
  const quadro = document.createElement('section');
  quadro.className = 'tg-marcadores';
  if (kakugan) {
    const valor = Math.clamp(Number(kakugan.system.resource?.value) || 0, 0, 3);
    quadro.append(trilha({
      nome: 'Fome', valor, max: 3, estado: ESTAGIOS[valor], dica: efeitoDaFome(kakugan, valor), editavel,
      mudar: (v) => kakugan.update({ 'system.resource.value': v }),
    }));
  }
  const exposicao = exposicaoDe(ator);
  quadro.append(trilha({
    nome: 'Exposição', valor: exposicao, max: 10, estado: MARCOS.find(([n]) => exposicao >= n)[1],
    dica: 'Marcos: 3 Suspeita, 5 Dossiê, 8 Nome, 10 Cerco.', editavel,
    mudar: (v) => ator.setFlag(MOD, 'exposicao', v),
  }));
  const duplas = classesNaFicha(ator);
  if (duplas.length > 1) quadro.append(escolhaDeTipo(ator, 'Kagune à mostra', comNome(duplas), editavel));
  depoisDe.after(quadro);
}

export function prepararMarcadores() {
  ouvir('renderApplicationV2', desenhar);
}
