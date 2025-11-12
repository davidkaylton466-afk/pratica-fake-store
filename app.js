const API_URL = 'https://fakestoreapi.com/products';
const container = document.getElementById('produtos');
const statusMsg = document.getElementById('status');

async function carregarProdutos() {
  try {
    // Estado de carregamento
    statusMsg.textContent = 'Carregando produtos...';

    const resposta = await fetch(API_URL);

    if (!resposta.ok) {
      throw new Error(`Erro na requisição: ${resposta.status}`);
    }

    const produtos = await resposta.json();

    statusMsg.textContent = '';
    renderizarProdutos(produtos);
  } catch (erro) {
    console.error(erro);
    statusMsg.textContent = '❌ Ocorreu um erro ao carregar os produtos. Tente novamente mais tarde.';
  }
}

function renderizarProdutos(lista) {
  container.innerHTML = '';

  lista.forEach((produto) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.setAttribute('tabindex', '0');

    const img = document.createElement('img');
    img.src = produto.image;
    img.alt = `Imagem do produto ${produto.title}`;

    const titulo = document.createElement('h3');
    titulo.textContent = produto.title;

    const preco = document.createElement('p');
    preco.className = 'preco';
    preco.textContent = `R$ ${produto.price.toFixed(2)}`;

    const categoria = document.createElement('span');
    categoria.className = 'categoria';
    categoria.textContent = produto.category;

    card.append(img, titulo, preco, categoria);
    container.appendChild(card);
  });
}

carregarProdutos();
