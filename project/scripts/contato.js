// Página Contato: sugere a área preferida e registra data e hora do envio
import { iniciarMenu } from './menu.js';
import { lerAreaPreferida } from './armazenamento.js';

iniciarMenu();

const campoArea = document.querySelector('#area');
const areaPreferida = lerAreaPreferida();
if (areaPreferida !== 'todas') {
  campoArea.value = areaPreferida;
}

document.querySelector('#formulario-contato').addEventListener('submit', () => {
  document.querySelector('#data-envio').value = new Date().toLocaleString('pt-BR');
});
