document.addEventListener("DOMContentLoaded", () => {
  // Seleciona todos os links que começam com "#"
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener("click", function (e) {
      // Impede o comportamento padrão de pulo instantâneo
      e.preventDefault();

      // Pega o destino pelo atributo href
      const targetId = this.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        // Faz a rolagem suave até a seção
        window.scrollTo({
          top: targetElement.offsetTop,
          behavior: "smooth"
        });
      }
    });
  });

  // Menu mobile: abre/fecha o painel de navegação no cabeçalho
  const header = document.querySelector(".header");
  const navToggle = document.querySelector(".nav-toggle");

  if (header && navToggle) {
    const closeMenu = () => {
      header.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = header.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Fecha o menu ao clicar em qualquer link de navegação
    header.querySelectorAll("nav a, .header-button").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    // Fecha o menu com a tecla Esc
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }
});