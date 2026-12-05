// Página Serviços: lista, filtro por área e modal
import { iniciarMenu } from './menu.js';
import { obterSolucoes } from './dados.js';
import { criarCartao } from './cartoes.js';
import { abrirModal, iniciarModal } from './modal.js';
import { lerAreaPreferida, salvarAreaPreferida } from './armazenamento.js';

const lista = document.querySelector('#lista-solucoes');
const filtro = document.querySelector('#filtro-area');
const resumo = document.querySelector('#resumo-filtro');
let solucoes = [];

function exibirSolucoes(area) {
  const selecionadas = area === 'todas'
    ? solucoes
    : solucoes.filter((solucao) => solucao.area === area);

  lista.innerHTML = selecionadas.map(criarCartao).join('');
  resumo.textContent = `${selecionadas.length} soluções encontradas`;
}

async function iniciar() {
  iniciarMenu();
  iniciarModal();

  solucoes = await obterSolucoes();
  if (!solucoes) {
    lista.innerHTML = '<p>Não foi possível carregar as soluções. Tente novamente mais tarde.</p>';
    return;
  }

  // Lê a área escolhida pelo endereço (vindo da página inicial) ou do localStorage
  const areaDoEndereco = new URLSearchParams(window.location.search).get('area');
  filtro.value = areaDoEndereco || lerAreaPreferida();
  if (!filtro.value) {
    filtro.value = 'todas';
  }
  exibirSolucoes(filtro.value);

  filtro.addEventListener('change', () => {
    salvarAreaPreferida(filtro.value);
    exibirSolucoes(filtro.value);
  });

  // Um único ouvinte na lista atende a todos os botões "Saiba mais"
  lista.addEventListener('click', (evento) => {
    const botao = evento.target.closest('button[data-id]');
    if (botao) {
      const escolhida = solucoes.find((solucao) => solucao.id === Number(botao.dataset.id));
      abrirModal(escolhida);
    }
  });
}

iniciar();
