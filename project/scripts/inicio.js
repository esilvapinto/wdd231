// Página inicial: total de soluções por área, calculado a partir do JSON
import { iniciarMenu } from './menu.js';
import { obterSolucoes } from './dados.js';

async function exibirTotais() {
  const solucoes = await obterSolucoes();
  if (!solucoes) {
    return;
  }

  const totais = solucoes.reduce((contagem, solucao) => {
    contagem[solucao.area] = (contagem[solucao.area] || 0) + 1;
    return contagem;
  }, {});

  document.querySelectorAll('[data-area]').forEach((elemento) => {
    const total = totais[elemento.dataset.area] || 0;
    elemento.textContent = `${total} soluções disponíveis`;
  });
}

iniciarMenu();
exibirTotais();
