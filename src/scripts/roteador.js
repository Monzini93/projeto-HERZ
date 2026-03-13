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
import { renderizarAdmin } from "../pages/admin/index.js";

export function navegarPara(rota, parametros = {}) {
  const raizAplicacao = document.getElementById("appRoot");
  if (!raizAplicacao) return;

  // Mantém o hash coerente com a navegação (admin aceita sub-rota: admin/dashboard).
  if (rota === "admin" && parametros.secao) {
    window.location.hash = `#admin/${parametros.secao}`;
  } else {
    window.location.hash = rota === "home" ? "#home" : `#${rota}`;
  }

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
    case "admin":
      renderizarAdmin(raizAplicacao, parametros.secao || "dashboard", () => navegarPara("home"));
      break;
    default:
      renderizarHome(raizAplicacao, navegarPara);
  }
}

function resolverRota(hash) {
  if (!hash || hash === "home") {
    navegarPara("home");
  } else if (hash === "admin" || hash.startsWith("admin/")) {
    const secao = hash === "admin" ? "dashboard" : hash.split("/")[1];
    navegarPara("admin", { secao });
  } else if (hash.startsWith("produtos/")) {
    navegarPara("produtos", { id: hash.split("/")[1] });
  } else if (hash.startsWith("servicos/")) {
    navegarPara("servicos", { id: hash.split("/")[1] });
  } else if (hash.startsWith("artigos/")) {
    navegarPara("artigos", { id: hash.split("/")[1] });
  } else {
    navegarPara(hash);
  }
}

export function inicializarRoteador() {
  const hash = window.location.hash.replace("#", "");
  resolverRota(hash);

  window.addEventListener("hashchange", () => {
    const novoHash = window.location.hash.replace("#", "");
    resolverRota(novoHash);
  });
}

