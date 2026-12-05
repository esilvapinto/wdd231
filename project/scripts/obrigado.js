// Página de ação do formulário: mostra os dados enviados
import { iniciarMenu } from './menu.js';
import { registrarSolicitacao } from './armazenamento.js';

iniciarMenu();

const parametros = new URLSearchParams(window.location.search);
const campos = [
  ['nome', 'Nome'],
  ['email', 'E-mail'],
  ['telefone', 'Telefone'],
  ['empresa', 'Empresa'],
  ['area', 'Área de interesse'],
  ['mensagem', 'Mensagem'],
  ['data-envio', 'Enviado em']
];

const lista = document.querySelector('#dados-enviados');

if (!parametros.has('nome')) {
  lista.outerHTML = '<p>Nenhum dado foi recebido. <a href="contato.html">Preencha o formulário de contato</a>.</p>';
} else {
  // textContent evita que o texto digitado seja interpretado como HTML
  campos.forEach(([chave, rotulo]) => {
    const termo = document.createElement('dt');
    const valor = document.createElement('dd');
    termo.textContent = rotulo;
    valor.textContent = parametros.get(chave) || 'Não informado';
    lista.append(termo, valor);
  });

  const total = registrarSolicitacao();
  document.querySelector('#total-solicitacoes').textContent =
    `Este navegador já enviou ${total} ${total === 1 ? 'solicitação' : 'solicitações'} de demonstração.`;
}
