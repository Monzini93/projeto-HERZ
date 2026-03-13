/**
 * View de gestão de eventos no painel admin.
 * Lista com contagem de inscrições simulada, dados em localStorage.
 */

import { obterEventosAdmin } from "../../data/adminMockDados.js";

export function renderizarEventos(container) {
  const eventos = obterEventosAdmin();

  container.innerHTML = `
    <h1 class="hz-admin-titulo-pagina">Eventos</h1>
    <p class="hz-admin-card-titulo" style="margin-bottom:1rem">Eventos com contagem de inscrições (dados em localStorage)</p>
    <div class="hz-admin-tabela-wrap">
      <table class="hz-admin-tabela">
        <thead>
          <tr>
            <th>Evento</th>
            <th>Data</th>
            <th>Local</th>
            <th>Inscrições</th>
            <th>Capacidade</th>
            <th>Ocupação</th>
          </tr>
        </thead>
        <tbody>
          ${eventos
            .map((e) => {
              const pct = e.capacidade ? Math.round((e.inscricoes / e.capacidade) * 100) : 0;
              return `
            <tr>
              <td>${e.nome}</td>
              <td>${e.data}</td>
              <td>${e.local}</td>
              <td>${e.inscricoes}</td>
              <td>${e.capacidade}</td>
              <td>
                <div class="hz-admin-grafico-barra-wrap" style="max-width:120px">
                  <div class="hz-admin-grafico-barra ouro" style="width:${pct}%"></div>
                </div>
                <span style="font-size:0.8rem;color:var(--hz-gray-500)">${pct}%</span>
              </td>
            </tr>
          `;
            })
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}
