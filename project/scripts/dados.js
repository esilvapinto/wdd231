// Busca as soluções no arquivo JSON local
const url = 'dados/solucoes.json';

export async function obterSolucoes() {
  try {
    const resposta = await fetch(url);
    if (!resposta.ok) {
      throw new Error(`Erro ${resposta.status} ao buscar ${url}`);
    }
    const dados = await resposta.json();
    return dados.solucoes;
  } catch (erro) {
    console.error('Erro ao carregar as soluções:', erro);
    return null;
  }
}
