const hamburguer = document.querySelector(".hamburguer");
  const menu = document.querySelector(".menu");
  const links = document.querySelectorAll(".menu-link");

  // Abrir / Fechar menu ao clicar no ícone
  hamburguer.addEventListener("click", (e) => {
    e.stopPropagation(); // impede o clique de subir para o document
    menu.classList.toggle("ativo");
     hamburguer.classList.toggle("ativo");
  });

  // Fechar menu ao clicar em um link
  links.forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("ativo");
      hamburguer.classList.remove("ativo");
    });
  });

  // Fechar menu ao clicar fora dele
  document.addEventListener("click", (e) => {
    const clicouFora = !menu.contains(e.target) && !hamburguer.contains(e.target);
    if (clicouFora) {
      menu.classList.remove("ativo");
      hamburguer.classList.remove("ativo");
    }
  });

function enviarWhats(event) {
  event.preventDefault();
  const nome = document.getElementById("nome").value;
  const mensagem = document.getElementById("mensagem").value;
  const telefone = "onumeroaqui";
  const texto = `Me chamo ${nome}. ${mensagem}`;
  const msgFormatada = encodeURIComponent(texto);
  window.open(`https://wa.me/${telefone}?text=${msgFormatada}`, "_blank");
}