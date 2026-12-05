// Funções de apoio para o localStorage
const CHAVE_AREA = 'esp-area-preferida';
const CHAVE_SOLICITACOES = 'esp-total-solicitacoes';

export function lerAreaPreferida() {
  return localStorage.getItem(CHAVE_AREA) || 'todas';
}

export function salvarAreaPreferida(area) {
  localStorage.setItem(CHAVE_AREA, area);
}

export function registrarSolicitacao() {
  const total = Number(localStorage.getItem(CHAVE_SOLICITACOES)) + 1;
  localStorage.setItem(CHAVE_SOLICITACOES, total);
  return total;
}
