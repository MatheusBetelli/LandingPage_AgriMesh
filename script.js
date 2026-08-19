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
});