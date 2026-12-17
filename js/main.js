// Dados de demonstração. Manter os mesmos IDs nos módulos 02 e 03.
const jogos = [
  {id: 'memoria', nome: 'Memória de Natal', categoria: 'natal'},
  {id: 'calculo', nome: 'Cálculo rápido', categoria: 'educacao'}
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
const lista = document.querySelector('#lista-jogos');
if (lista) {
  const categoria = params.get('categoria');
  for (const item of jogos.filter(j => !categoria || j.categoria === categoria)) {
    const linha = document.createElement('div');
    linha.className = 'acoes';
    for (const [pagina, texto] of [['jogo',item.nome], ['jogar','Jogar']]) {
      const link = document.createElement('a');
      link.href = pagina + '.html?id=' + item.id;
      link.textContent = texto;
      if (pagina === 'jogar') link.setAttribute('aria-label', 'Jogar ' + item.nome);
      linha.append(link);
    }
    lista.append(linha);
  }
  if (!lista.children.length) lista.textContent = 'Nenhum jogo nesta categoria.';
}
