/**
 * Ponto de entrada do painel administrativo.
 * Renderiza o layout e a seção ativa; navegação via #admin/<secao>.
 */

import { criarLayoutAdmin, removerLayoutAdmin } from "./AdminLayout.js";
import { renderizarDashboard } from "./AdminDashboard.js";
import { renderizarProdutos } from "./AdminProdutos.js";
import { renderizarPedidos } from "./AdminPedidos.js";
import { renderizarClientes } from "./AdminClientes.js";
import { renderizarArtigos } from "./AdminArtigos.js";
import { renderizarEventos } from "./AdminEventos.js";
import { renderizarCRM } from "./AdminCRM.js";
import { renderizarRelatoriosBI } from "./AdminRelatoriosBI.js";
import { renderizarConfiguracoes } from "./AdminConfiguracoes.js";

const SECOES_VALIDAS = [
  "dashboard",
  "produtos",
  "pedidos",
  "clientes",
  "artigos",
  "eventos",
  "crm",
  "relatorios",
  "configuracoes",
];

const RENDERIZADORES = {
  dashboard: renderizarDashboard,
  produtos: renderizarProdutos,
  pedidos: renderizarPedidos,
  clientes: renderizarClientes,
  artigos: renderizarArtigos,
  eventos: renderizarEventos,
  crm: renderizarCRM,
  relatorios: renderizarRelatoriosBI,
  configuracoes: renderizarConfiguracoes,
};

/**
 * Renderiza o painel administrativo na raiz da aplicação.
 * @param {HTMLElement} raiz - Elemento #appRoot
 * @param {string} subRota - Parte após "admin/" no hash (ex: "dashboard", "produtos")
 * @param {Function} aoSair - Callback ao clicar em Sair (ex: voltar para #home)
 */
export function renderizarAdmin(raiz, subRota, aoSair) {
  const secao = SECOES_VALIDAS.includes(subRota) ? subRota : "dashboard";

  const { container } = criarLayoutAdmin(raiz, secao, () => {
    removerLayoutAdmin(raiz);
    if (typeof aoSair === "function") aoSair();
  });

  const render = RENDERIZADORES[secao];
  if (render && typeof render === "function") {
    render(container);
  }
}
