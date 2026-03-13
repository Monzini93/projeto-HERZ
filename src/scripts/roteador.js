// Roteador simples baseado em hash para SPA.
// Centraliza a lógica de "qual página renderizar" a partir da rota atual.

import {
  renderizarHome,
  renderizarInstitucional,
  renderizarProdutos,
  renderizarDetalheProduto,
  renderizarServicos,
  renderizarDetalheServico,
  renderizarArtigos,
  renderizarDetalheArtigo,
  renderizarEventos,
  renderizarConsultoria,
  renderizarAreaUsuario,
  renderizarCarrinho,
  renderizarContato,
} from "../pages/index.js";

export function navegarPara(rota, parametros = {}) {
  const raizAplicacao = document.getElementById("appRoot");
  if (!raizAplicacao) return;

  // Mantém o hash coerente com a navegação.
  window.location.hash = rota === "home" ? "#home" : `#${rota}`;

  // Atualiza destaque de navegação principal.
  document.querySelectorAll("a[data-route]").forEach((link) => {
    if (link instanceof HTMLAnchorElement) {
      link.classList.toggle("hz-nav-link-active", link.dataset.route === rota);
    }
  });

  switch (rota) {
    case "home":
      renderizarHome(raizAplicacao, navegarPara);
      break;
    case "institucional":
      renderizarInstitucional(raizAplicacao, navegarPara);
      break;
    case "produtos":
      if (parametros.id) {
        renderizarDetalheProduto(raizAplicacao, navegarPara, parametros.id);
      } else {
        renderizarProdutos(raizAplicacao, navegarPara);
      }
      break;
    case "servicos":
      if (parametros.id) {
        renderizarDetalheServico(raizAplicacao, navegarPara, parametros.id);
      } else {
        renderizarServicos(raizAplicacao, navegarPara);
      }
      break;
    case "artigos":
      if (parametros.id) {
        renderizarDetalheArtigo(raizAplicacao, navegarPara, parametros.id);
      } else {
        renderizarArtigos(raizAplicacao, navegarPara);
      }
      break;
    case "eventos":
      renderizarEventos(raizAplicacao);
      break;
    case "consultoria":
      renderizarConsultoria(raizAplicacao);
      break;
    case "usuario":
      renderizarAreaUsuario(raizAplicacao, navegarPara);
      break;
    case "carrinho":
      renderizarCarrinho(raizAplicacao);
      break;
    case "contato":
      renderizarContato(raizAplicacao);
      break;
    default:
      renderizarHome(raizAplicacao, navegarPara);
  }
}

export function inicializarRoteador() {
  // Navega com base no hash atual na primeira carga.
  const hash = window.location.hash.replace("#", "");

  if (!hash || hash === "home") {
    navegarPara("home");
  } else if (hash.startsWith("produtos/")) {
    navegarPara("produtos", { id: hash.split("/")[1] });
  } else if (hash.startsWith("servicos/")) {
    navegarPara("servicos", { id: hash.split("/")[1] });
  } else if (hash.startsWith("artigos/")) {
    navegarPara("artigos", { id: hash.split("/")[1] });
  } else {
    navegarPara(hash);
  }

  // Escuta alterações manuais no hash (botões de voltar/avançar do navegador).
  window.addEventListener("hashchange", () => {
    const novoHash = window.location.hash.replace("#", "");

    if (!novoHash || novoHash === "home") {
      navegarPara("home");
    } else if (novoHash.startsWith("produtos/")) {
      navegarPara("produtos", { id: novoHash.split("/")[1] });
    } else if (novoHash.startsWith("servicos/")) {
      navegarPara("servicos", { id: novoHash.split("/")[1] });
    } else if (novoHash.startsWith("artigos/")) {
      navegarPara("artigos", { id: novoHash.split("/")[1] });
    } else {
      navegarPara(novoHash);
    }
  });
}

