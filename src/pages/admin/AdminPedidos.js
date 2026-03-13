/**
 * View de gestão de pedidos no painel admin.
 * Listagem e atualização de status simulada com localStorage.
 */

import {
  obterPedidosAdmin,
  salvarPedidosAdmin,
  formatarMoedaBR,
} from "../../data/adminMockDados.js";

const STATUS_OPCOES = ["pendente", "enviado", "faturado", "entregue", "cancelado"];

export function renderizarPedidos(container) {
  const pedidos = obterPedidosAdmin();

  container.innerHTML = `
    <h1 class="hz-admin-titulo-pagina">Pedidos</h1>
    <p class="hz-admin-card-titulo" style="margin-bottom:1rem">Listagem de pedidos (dados em localStorage)</p>
    <div class="hz-admin-tabela-wrap">
      <table class="hz-admin-tabela">
        <thead>
          <tr>
            <th>Nº</th>
            <th>Cliente</th>
            <th>Produtos</th>
            <th>Total</th>
            <th>Status</th>
            <th>Data</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          ${pedidos
            .map(
              (p) => `
            <tr data-id="${p.id}">
              <td>#${p.id}</td>
              <td>${p.cliente}</td>
              <td>${Array.isArray(p.produtos) ? p.produtos.join(", ") : p.produtos}</td>
              <td>${formatarMoedaBR(p.total)}</td>
              <td><span class="hz-admin-status ${p.status}">${p.status}</span></td>
              <td>${p.data}</td>
              <td>
                <select class="hz-admin-status-atualizar" data-id="${p.id}" style="padding:0.25rem 0.5rem;border-radius:6px;font-size:0.8rem">
                  ${STATUS_OPCOES.map((s) => `<option value="${s}" ${s === p.status ? "selected" : ""}>${s}</option>`).join("")}
                </select>
              </td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;

  container.querySelectorAll(".hz-admin-status-atualizar").forEach((sel) => {
    sel.addEventListener("change", () => {
      const id = sel.dataset.id;
      const lista = obterPedidosAdmin();
      const pedido = lista.find((x) => x.id === id);
      if (pedido) {
        pedido.status = sel.value;
        salvarPedidosAdmin(lista);
        renderizarPedidos(container);
      }
    });
  });
}
