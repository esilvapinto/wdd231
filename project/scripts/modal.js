// Janela modal acessível com o elemento <dialog>
const modal = document.querySelector('#modal-solucao');
const conteudo = document.querySelector('#modal-conteudo');

export function abrirModal(solucao) {
  const itensEntrega = solucao.entregas.map((entrega) => `<li>${entrega}</li>`).join('');

  conteudo.innerHTML = `
    <p class="etiqueta-modal">${solucao.area}</p>
    <h2 id="modal-titulo">${solucao.titulo}</h2>
    <p><strong>Problema:</strong> ${solucao.problema}</p>
    <p><strong>Resultado esperado:</strong> ${solucao.resultado}</p>
    <p><strong>Prazo estimado:</strong> ${solucao.prazo} semanas &bull; <strong>Formato:</strong> ${solucao.formato}</p>
    <h3>O que você recebe</h3>
    <ul>${itensEntrega}</ul>
    <a class="botao" href="contato.html">Quero conversar sobre isso</a>`;

  modal.showModal();
}

export function iniciarModal() {
  document.querySelector('#fechar-modal').addEventListener('click', () => modal.close());

  // Fecha ao clicar fora da caixa (no fundo escurecido)
  modal.addEventListener('click', (evento) => {
    if (evento.target === modal) {
      modal.close();
    }
  });
}
