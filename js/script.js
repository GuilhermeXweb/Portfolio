function irProjetos() {
  document
    .getElementById("projetos")
    .scrollIntoView({
      behavior: "smooth"
    });
}

function configurarMenuMobile() {
  const botaoMenu = document.getElementById("menu-toggle");
  const navegacao = document.getElementById("primary-navigation");

  function fecharMenu() {
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu");
    navegacao.classList.remove("is-open");
  }

  botaoMenu.addEventListener("click", () => {
    const menuAberto = botaoMenu.getAttribute("aria-expanded") === "true";

    botaoMenu.setAttribute("aria-expanded", String(!menuAberto));
    botaoMenu.setAttribute("aria-label", menuAberto ? "Abrir menu" : "Fechar menu");
    navegacao.classList.toggle("is-open", !menuAberto);
  });

  navegacao.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", fecharMenu);
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
      fecharMenu();
    }
  });
}

function configurarTema() {
    const botaoTema = document.getElementById("theme-toggle");
    const temaSalvo = localStorage.getItem("portfolioTheme");
    const temaInicial = temaSalvo === "light" ? "light" : "dark";

    function aplicarTema(tema) {
      const temaClaro = tema === "light";

      document.documentElement.dataset.theme = tema;
      botaoTema.setAttribute("aria-pressed", String(temaClaro));
      botaoTema.setAttribute(
        "aria-label",
        temaClaro ? "Ativar tema escuro" : "Ativar tema claro"
      );
      botaoTema.querySelector(".theme-toggle-icon").innerHTML = temaClaro
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"></path></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path></svg>';
      botaoTema.querySelector(".theme-toggle-label").textContent = temaClaro ? "Escuro" : "Claro";
    }

    aplicarTema(temaInicial);
    botaoTema.addEventListener("click", () => {
      const novoTema = document.documentElement.dataset.theme === "dark" ? "light" : "dark";

      localStorage.setItem("portfolioTheme", novoTema);
      aplicarTema(novoTema);
    });
}

function configurarDetalhesProjetos() {
  document.querySelectorAll(".project-details").forEach((detalhe) => {
    const resumo = detalhe.querySelector("summary");
    const conteudo = detalhe.querySelector(".project-details-content");

    resumo.addEventListener("click", (evento) => {
      evento.preventDefault();

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        detalhe.open = !detalhe.open;
        return;
      }

      if (detalhe.open) {
        const altura = conteudo.getBoundingClientRect().height;
        const animacao = conteudo.animate(
          [{ height: `${altura}px`, opacity: 1 }, { height: "0px", opacity: 0 }],
          { duration: 240, easing: "cubic-bezier(.4, 0, .2, 1)" }
        );
        animacao.onfinish = () => {
          detalhe.open = false;
          conteudo.style.height = "";
          conteudo.style.opacity = "";
        };
      } else {
        detalhe.open = true;
        const altura = conteudo.getBoundingClientRect().height;
        conteudo.animate(
          [{ height: "0px", opacity: 0 }, { height: `${altura}px`, opacity: 1 }],
          { duration: 280, easing: "cubic-bezier(.2, .8, .2, 1)" }
        );
      }
    });
  });
}

function atualizarAnoRodape() {
  const elementoAno = document.getElementById("current-year");
  if (elementoAno) {
    elementoAno.textContent = new Date().getFullYear();
  }
}

configurarTema();
configurarMenuMobile();
configurarDetalhesProjetos();
atualizarAnoRodape();
