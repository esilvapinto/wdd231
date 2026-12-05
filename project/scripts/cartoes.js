// Monta o HTML de cada cartão de solução com template literals
const classesArea = {
  'Supply Chain': 'area-supply',
  'Inteligência Artificial': 'area-ia',
  'Gestão Empresarial': 'area-gestao'
};

export function criarCartao(solucao) {
  return `
    <article class="cartao">
      <p class="etiqueta ${classesArea[solucao.area]}">${solucao.area}</p>
      <h2>${solucao.titulo}</h2>
      <p><strong>Problema:</strong> ${solucao.problema}</p>
      <ul class="detalhes">
        <li><strong>Prazo:</strong> ${solucao.prazo} semanas</li>
        <li><strong>Formato:</strong> ${solucao.formato}</li>
      </ul>
      <button type="button" class="botao botao-secundario" data-id="${solucao.id}">Saiba mais</button>
    </article>`;
}
