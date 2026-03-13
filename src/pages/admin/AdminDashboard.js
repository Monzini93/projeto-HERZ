/**
 * View do Dashboard do painel admin — visão geral de BI.
 */

import { dashboardMock } from "../../data/adminMockDados.js";

export function renderizarDashboard(container) {
  const t = dashboardMock.totais;
  const maxVendas = Math.max(...dashboardMock.vendasPorMes.map((m) => m.valor));

  container.innerHTML = `
    <h1 class="hz-admin-titulo-pagina">Dashboard</h1>

    <div class="hz-admin-cards">
      <div class="hz-admin-card">
        <div class="hz-admin-card-titulo">Vendas totais</div>
        <div class="hz-admin-card-valor destaque">${formatarMoeda(t.vendasTotal)}</div>
      </div>
      <div class="hz-admin-card">
        <div class="hz-admin-card-titulo">Clientes</div>
        <div class="hz-admin-card-valor">${t.quantidadeClientes}</div>
      </div>
      <div class="hz-admin-card">
        <div class="hz-admin-card-titulo">Pedidos este mês</div>
        <div class="hz-admin-card-valor">${t.pedidosMes}</div>
      </div>
      <div class="hz-admin-card">
        <div class="hz-admin-card-titulo">Produtos mais vistos</div>
        <div class="hz-admin-card-valor" style="font-size:0.95rem">${t.produtosMaisVistos.slice(0, 2).join(", ")}</div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));gap:1.5rem">
      <div class="hz-admin-grafico-container">
        <div class="hz-admin-grafico-titulo">Vendas ao longo do tempo</div>
        <div class="hz-admin-grafico-barras">
          ${dashboardMock.vendasPorMes
            .map(
              (m) => `
            <div class="hz-admin-grafico-linha">
              <span class="hz-admin-grafico-label">${m.mes}</span>
              <div class="hz-admin-grafico-barra-wrap">
                <div class="hz-admin-grafico-barra" style="width:${(m.valor / maxVendas) * 100}%"></div>
              </div>
              <span class="hz-admin-grafico-valor">${formatarMoeda(m.valor)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="hz-admin-grafico-container">
        <div class="hz-admin-grafico-titulo">Distribuição por categoria</div>
        <div class="hz-admin-grafico-barras">
          ${dashboardMock.distribuicaoCategorias
            .map(
              (c) => `
            <div class="hz-admin-grafico-linha">
              <span class="hz-admin-grafico-label">${c.categoria.slice(0, 18)}${c.categoria.length > 18 ? "…" : ""}</span>
              <div class="hz-admin-grafico-barra-wrap">
                <div class="hz-admin-grafico-barra ouro" style="width:${(c.quantidade / 42) * 100}%"></div>
              </div>
              <span class="hz-admin-grafico-valor">${c.quantidade}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:1.5rem">
      <div class="hz-admin-grafico-container">
        <div class="hz-admin-grafico-titulo">Top 5 produtos (receita)</div>
        <div class="hz-admin-grafico-barras">
          ${dashboardMock.topProdutos
            .map((p) => {
              const maxR = Math.max(...dashboardMock.topProdutos.map((x) => x.receita));
              return `
            <div class="hz-admin-grafico-linha">
              <span class="hz-admin-grafico-label">${p.nome.slice(0, 20)}…</span>
              <div class="hz-admin-grafico-barra-wrap">
                <div class="hz-admin-grafico-barra" style="width:${(p.receita / maxR) * 100}%"></div>
              </div>
              <span class="hz-admin-grafico-valor">${formatarMoeda(p.receita)}</span>
            </div>
          `;
            })
            .join("")}
        </div>
      </div>

      <div class="hz-admin-grafico-container">
        <div class="hz-admin-grafico-titulo">Atividades recentes</div>
        <ul class="hz-admin-atividades">
          ${dashboardMock.atividadesRecentes
            .map(
              (a) => `
            <li>
              <span>${a.texto}</span>
              <span class="hz-admin-atividades-tempo">${a.tempo}</span>
            </li>
          `
            )
            .join("")}
        </ul>
      </div>
    </div>
  `;
}

function formatarMoeda(valor) {
  return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}
