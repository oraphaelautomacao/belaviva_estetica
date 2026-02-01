// ==================== VARIÁVEIS ====================
const params = new URLSearchParams(window.location.search);
const servico = params.get("servico");
const categoria = params.get("categoria");

const titulo = document.getElementById("page-titulo");
const subtitulo = document.getElementById("page-subtitulo");
const lista = document.getElementById("lista-produtos");

const CACHE_KEY_PRODUTOS = "produtos_cache_lista";
const CACHE_TIME = 5 * 60 * 1000; // 5 minutos

// Capitalizar primeira letra
function capitalizar(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() : "";
}

// ==================== FUNÇÃO PRINCIPAL ====================
async function carregarProdutos() {
  let produtos;

  // Verifica cache
  const cache = localStorage.getItem(CACHE_KEY_PRODUTOS);
  if (cache) {
    const { data, timestamp } = JSON.parse(cache);
    if (Date.now() - timestamp < CACHE_TIME) {
      console.log("🔄 Usando cache de produtos");
      produtos = data;
    }
  }

  // Se não tiver cache válido, busca na API
  if (!produtos) {
    lista.innerHTML = "<p>Carregando produtos...</p>";

    try {
      const res = await fetch(
        "https://script.google.com/macros/s/AKfycbwPIt6aSHkLC_t_uEnPGvhprCJvPsIkvbwyiDCsRi_GehV6sQrA1_B1kXzk3-vo-cOj_g/exec"
      );
      produtos = await res.json();
      localStorage.setItem(
        CACHE_KEY_PRODUTOS,
        JSON.stringify({ data: produtos, timestamp: Date.now() })
      );
      console.log("🌐 Produtos carregados da API");
    } catch (err) {
      console.error("Erro ao carregar produtos: " + err);
      lista.innerHTML =
        "<p>Erro ao carregar produtos. Tente novamente mais tarde.</p>";
      return;
    }
  }

  renderizarProdutos(produtos);
}

// ==================== FUNÇÃO DE RENDER ====================
function renderizarProdutos(produtos) {
  const filtrados = filtrarProdutos(produtos, categoria);
  atualizarTitulos(categoria);
  renderizarLista(filtrados);
  configurarEventos(filtrados);
}

// ========================
// FUNÇÕES AUXILIARES
// ========================

function filtrarProdutos(produtos, categoria) {
  if (!categoria) return produtos;
  return produtos.filter(
    (p) => (p.categoria || "").toLowerCase() === categoria.toLowerCase()
  );
}

function atualizarTitulos(categoria) {
  if (categoria) {
    titulo.innerText = capitalizar(categoria);
    subtitulo.innerText = `Confira nossas especialidades em ${capitalizar(
      categoria
    )}`;
  } else {
    titulo.innerText = "Nossos serviços";
    subtitulo.innerText = "Confira todas as opções disponíveis";
  }
}

function renderizarLista(filtrados) {
  lista.innerHTML = "";

  if (filtrados.length === 0) {
    lista.innerHTML = `<p>Nenhum produto encontrado para ${capitalizar(
      categoria || "esta busca"
    )}.</p>`;
    return;
  }

  filtrados.forEach((produto) => {
    lista.insertAdjacentHTML("beforeend", criarProdutoHTML(produto));
  });
}

function criarProdutoHTML(produto) {
  return `
    <a data-id="${produto.id}" class="item-link product">
      <img src="${produto.imagem || "images/default.png"}" alt="${
    produto.nome
  }" onerror="this.onerror=null; this.src='/images/default.png';">
      <p class="product-name">${produto.nome}</p>
      <p class="rate">&#9733;&#9733;&#9733;&#9733;&#9733; <span>(5.0)</span></p>
      <div class="see-more">Ver mais</div>
    </a>`;
}

function configurarEventos(produtos) {
  document.querySelectorAll(".item-link").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const produto = produtos.find((p) => p.id == el.dataset.id);
      if (produto) abrirPopup(produto);
    });
  });

  configurarFechamentoPopup();
}

// ========================
// POPUP
// ========================

function abrirPopup(produto) {
  document.getElementById("popup-img").src =
    produto.imagem || "images/default.png";
  document.getElementById("popup-nome").innerText = produto.nome || "Produto";
  document.getElementById("popup-descricao").innerText =
    produto.descricao || "Descrição não disponível.";

  const telefone = "";
  const msg = encodeURIComponent(
    `Olá! Gostaria de agendar o serviço: *${produto.nome}*`
  );
  document.getElementById("popup-whats").onclick = () =>
    window.open(`https://wa.me/${telefone}?text=${msg}`, "_blank");

  document.getElementById("popup").style.display = "flex";
}

function configurarFechamentoPopup() {
  const popup = document.getElementById("popup");

  document.querySelector(".popup-close").onclick = () => {
    popup.style.display = "none";
  };

  popup.onclick = (e) => {
    if (e.target.id === "popup") popup.style.display = "none";
  };
}


//
document.addEventListener("click", (e) => {
  // popover toggle (se existir)
  if (e.target.closest(".popover-toggle")) {
    const toggleBtn = document.querySelector(".popover-toggle");
    const popover = document.querySelector(".popover");
    const icon = toggleBtn?.querySelector("i");
    if (!popover) return;
    const isOpen = popover.style.display === "block";
    popover.style.display = isOpen ? "none" : "block";
    if (icon)
      icon.classList.replace(
        isOpen ? "ri-close-large-line" : "ri-more-fill",
        isOpen ? "ri-more-fill" : "ri-close-large-line"
      );
    e.stopPropagation();
    return;
  }

  // fechar popover ao clicar fora
  // (popovers e frete já tratados; clicar fora fecha frete por FreteUI listener)
});
//

// ==================== INICIALIZAÇÃO ====================
document.addEventListener("DOMContentLoaded", carregarProdutos);
