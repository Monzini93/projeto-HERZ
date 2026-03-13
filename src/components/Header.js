// Componente responsável apenas por ligar os eventos de navegação
// no cabeçalho já definido em HTML.

export function inicializarHeader({ aoNavegar, aoAbrirCarrinho, aoAbrirUsuario, aoBuscarGlobal }) {
  const linksNavegacao = document.querySelectorAll("a[data-route]");

  linksNavegacao.forEach((link) => {
    link.addEventListener("click", (evento) => {
      const rota = link.dataset.route;
      if (!rota || typeof aoNavegar !== "function") return;

      evento.preventDefault();
      aoNavegar(rota);
    });
  });

  const botaoCarrinho = document.getElementById("cartButton");
  if (botaoCarrinho && typeof aoAbrirCarrinho === "function") {
    botaoCarrinho.addEventListener("click", (evento) => {
      evento.preventDefault();
      aoAbrirCarrinho();
    });
  }

  const botaoUsuario = document.getElementById("userButton");
  if (botaoUsuario && typeof aoAbrirUsuario === "function") {
    botaoUsuario.addEventListener("click", (evento) => {
      evento.preventDefault();
      aoAbrirUsuario();
    });
  }

  const formularioBusca = document.getElementById("globalSearchForm");
  const campoBusca = document.getElementById("globalSearchInput");
  const triggerBusca = formularioBusca?.querySelector(".hz-search-trigger");

  if (triggerBusca && campoBusca) {
    triggerBusca.addEventListener("click", () => {
      campoBusca.focus();
      triggerBusca.setAttribute("aria-expanded", "true");
    });
    campoBusca.addEventListener("blur", () => {
      triggerBusca.setAttribute("aria-expanded", "false");
    });
  }

  if (formularioBusca && campoBusca && typeof aoBuscarGlobal === "function") {
    formularioBusca.addEventListener("submit", (evento) => {
      evento.preventDefault();
      aoBuscarGlobal(campoBusca.value.trim());
    });
  }
}

