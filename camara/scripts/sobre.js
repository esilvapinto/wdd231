import { locais } from "../data/locais.mjs";

// ----- Cartões dos pontos de interesse -----
const galeria = document.querySelector("#galeria");
const modal = document.querySelector("#modal-local");
const modalTitulo = document.querySelector("#modal-titulo");
const modalEndereco = document.querySelector("#modal-endereco");
const modalMapa = document.querySelector("#modal-mapa");

function criarCartao(local, indice) {
  const cartao = document.createElement("article");
  cartao.classList.add("cartao", `cartao-${indice + 1}`);

  const titulo = document.createElement("h2");
  titulo.textContent = local.nome;

  const figura = document.createElement("figure");
  const imagem = document.createElement("img");
  imagem.src = local.imagem;
  imagem.alt = local.alt;
  imagem.width = 300;
  imagem.height = 200;
  imagem.loading = "lazy";
  figura.appendChild(imagem);

  const endereco = document.createElement("address");
  endereco.textContent = local.endereco;

  const descricao = document.createElement("p");
  descricao.textContent = local.descricao;

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Saiba mais";
  botao.setAttribute("aria-label", `Saiba mais sobre ${local.nome}`);
  botao.addEventListener("click", () => abrirModal(local));

  cartao.append(titulo, figura, endereco, descricao, botao);
  return cartao;
}

function abrirModal(local) {
  modalTitulo.textContent = local.nome;
  modalEndereco.textContent = local.endereco;
  modalMapa.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${local.nome}, Sombrio - SC`,
  )}`;
  modal.showModal();
}

document.querySelector("#fechar-modal").addEventListener("click", () => modal.close());

locais.forEach((local, indice) => galeria.appendChild(criarCartao(local, indice)));

// ----- Mensagem de acesso com localStorage -----
const CHAVE = "camara-ultimo-acesso";
const UM_DIA = 24 * 60 * 60 * 1000;
const agora = Date.now();
const ultimoAcesso = Number(localStorage.getItem(CHAVE));
let mensagem;

if (!ultimoAcesso) {
  mensagem = "Boas-vindas! Entre em contato conosco caso tenha alguma dúvida.";
} else {
  const dias = Math.floor((agora - ultimoAcesso) / UM_DIA);
  if (dias < 1) {
    mensagem = "Já voltou? Que legal!";
  } else {
    mensagem = `Seu último acesso foi há ${dias} ${dias === 1 ? "dia" : "dias"}.`;
  }
}

localStorage.setItem(CHAVE, agora);

const caixaMensagem = document.querySelector("#mensagem-acesso");
document.querySelector("#texto-mensagem").textContent = mensagem;
document
  .querySelector("#fechar-mensagem")
  .addEventListener("click", () => caixaMensagem.remove());
