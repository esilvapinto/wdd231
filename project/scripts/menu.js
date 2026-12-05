// Menu responsivo (botão hambúrguer) e ano atual no rodapé
export function iniciarMenu() {
  const botaoMenu = document.querySelector('#botao-menu');
  const menu = document.querySelector('#menu');

  botaoMenu.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    botaoMenu.setAttribute('aria-expanded', aberto);
    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });

  document.querySelector('#ano-atual').textContent = new Date().getFullYear();
}
