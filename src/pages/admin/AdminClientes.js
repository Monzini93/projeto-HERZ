/**
 * View de listagem de clientes no painel admin.
 * Dados simulados em localStorage (compartilhados com CRM).
 */

import { obterClientesCRM, formatarMoedaBR } from "../../data/adminMockDados.js";

export function renderizarClientes(container) {
  const clientes = obterClientesCRM();

  container.innerHTML = `
    <h1 class="hz-admin-titulo-pagina">Clientes</h1>
    <p class="hz-admin-card-titulo" style="margin-bottom:1rem">Lista de clientes (dados em localStorage)</p>
    <div class="hz-admin-tabela-wrap">
      <table class="hz-admin-tabela">
        <thead>
          <tr>
            <th>Nome / Razão</th>
            <th>CNPJ</th>
            <th>E-mail</th>
            <th>Telefone</th>
            <th>Cliente desde</th>
          </tr>
        </thead>
        <tbody>
          ${clientes
            .map(
              (c) => `
            <tr>
              <td>${c.nome}</td>
              <td>${c.cnpj || "—"}</td>
              <td>${c.email}</td>
              <td>${c.telefone || "—"}</td>
              <td>${c.desde || "—"}</td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}
