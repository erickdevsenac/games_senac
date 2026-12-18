// Dados de demonstração. Manter os mesmos IDs nos módulos 02 e 03.
const jogos = [
  {id: 'memoria', nome: 'Memória de Natal', categoria: 'natal', capa: 'assets/img/capa-memoria.svg', descricao: 'Encontre os pares de imagens natalinas antes que o tempo acabe.'},
  {id: 'calculo', nome: 'Cálculo rápido', categoria: 'educacao', capa: 'assets/img/capa-calculo.svg', descricao: 'Resolva operações de matemática o mais rápido possível.'}
];

const menu = document.querySelector('#menu');
const botao = document.querySelector('#abrir-menu');
const mobile = matchMedia('(max-width: 55.999rem)');
function exibirMenu(aberto) {
  menu.hidden = !aberto;
  botao.setAttribute('aria-expanded', String(aberto));
}
function ajustarMenu() {
  botao.hidden = !mobile.matches;
  exibirMenu(!mobile.matches);
}
botao.addEventListener('click', () => exibirMenu(menu.hidden));
document.addEventListener('keydown', evento => {
  if (evento.key === 'Escape' && mobile.matches && !menu.hidden) {
    exibirMenu(false);
    botao.focus();
  }
});
mobile.addEventListener('change', ajustarMenu);
ajustarMenu();

const params = new URLSearchParams(location.search);
const jogo = jogos.find(item => item.id === params.get('id'));
if (document.querySelector('#nome-jogo')) {
  document.querySelector('#nome-jogo').textContent = jogo?.nome ?? 'Jogo indisponível';
  const jogar = document.querySelector('#jogar');
  if (jogar && jogo) {
    jogar.href = 'jogar.html?id=' + jogo.id;
    jogar.hidden = false;
  }
}
function cardJogo(item) {
  const card = document.createElement('a');
  card.className = 'card';
  card.href = 'jogo.html?id=' + item.id;
  card.ariaLabel = 'Detalhes do jogo ' + item.nome;
  card.innerHTML =
    '<div class="capa" aria-hidden="true">' + item.nome + '</div>' +
    '<h3>' + item.nome + '</h3>' +
    '<span class="categoria">' + item.categoria + '</span>' +
    '<p>Descrição curta do jogo ' + item.nome + '.</p>' +
    '<span class="botao" role="button" aria-label="Jogar ' + item.nome + '">Jogar</span>';
  card.querySelector('.botao').addEventListener('click', function (evt) {
    evt.preventDefault();
    location.href = 'jogar.html?id=' + item.id;
  });
  return card;
}

function renderJogos(seletor, itens) {
  const container = document.querySelector(seletor);
  if (!container) return;
  container.innerHTML = '';
  for (const item of itens) container.appendChild(cardJogo(item));
  if (!itens.length) container.textContent = 'Nenhum jogo nesta lista.';
}

const lista = document.querySelector('#lista-jogos');
if (lista) {
  const categoria = params.get('categoria');
  const filtrados = jogos.filter(j => !categoria || j.categoria === categoria);
  for (const item of filtrados) {
    const card = document.createElement('article');
    card.className = 'card';
    card.setAttribute('aria-label', item.nome);

    const capaLink = document.createElement('a');
    capaLink.href = 'jogo.html?id=' + item.id;
    const imagem = document.createElement('img');
    imagem.className = 'card__capa';
    imagem.src = item.capa;
    imagem.alt = 'Capa do jogo ' + item.nome;
    imagem.loading = 'lazy';
    imagem.decoding = 'async';
    capaLink.append(imagem);
    card.append(capaLink);

    const conteudo = document.createElement('div');
    conteudo.className = 'card__conteudo';

    const rotuloCategoria = document.createElement('span');
    rotuloCategoria.className = 'card__categoria';
    rotuloCategoria.textContent = item.categoria;
    conteudo.append(rotuloCategoria);

    const linkNome = document.createElement('a');
    linkNome.href = 'jogo.html?id=' + item.id;
    linkNome.className = 'card__nome';
    linkNome.textContent = item.nome;
    conteudo.append(linkNome);

    const paragrafo = document.createElement('p');
    paragrafo.className = 'card__descricao';
    paragrafo.textContent = item.descricao;
    conteudo.append(paragrafo);

    const jogar = document.createElement('a');
    jogar.className = 'botao card__jogar';
    jogar.href = 'jogar.html?id=' + item.id;
    jogar.setAttribute('aria-label', 'Jogar ' + item.nome);
    jogar.textContent = 'Jogar';
    conteudo.append(jogar);

    card.append(conteudo);
    lista.append(card);
  }
  if (!filtrados.length) lista.textContent = 'Nenhum jogo nesta categoria.';
}
