/**
 * View de Relatórios BI: gráficos de vendas mensais, crescimento de clientes e desempenho de produtos.
 * Dados mock ilustrativos.
 */

import { relatoriosBIMock, formatarMoedaBR } from "../../data/adminMockDados.js";

export function renderizarRelatoriosBI(container) {
  const { vendasMensais, crescimentoClientes, desempenhoProdutos } = relatoriosBIMock;
  const maxVendas = Math.max(...vendasMensais.map((m) => m.valor));
  const maxClientes = Math.max(...crescimentoClientes.map((m) => m.quantidade));
  const maxReceita = Math.max(...desempenhoProdutos.map((p) => p.receita));

  container.innerHTML = `
    <h1 class="hz-admin-titulo-pagina">Relatórios BI</h1>
    <p class="hz-admin-card-titulo" style="margin-bottom:1.5rem">Analytics ilustrativos (dados mock)</p>

    <div class="hz-admin-grafico-container">
      <div class="hz-admin-grafico-titulo">Vendas mensais</div>
      <div class="hz-admin-grafico-barras">
        ${vendasMensais
          .map(
            (m) => `
          <div class="hz-admin-grafico-linha">
            <span class="hz-admin-grafico-label">${m.mes}</span>
            <div class="hz-admin-grafico-barra-wrap">
              <div class="hz-admin-grafico-barra" style="width:${(m.valor / maxVendas) * 100}%"></div>
            </div>
            <span class="hz-admin-grafico-valor">${formatarMoedaBR(m.valor)}</span>
          </div>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="hz-admin-grafico-container">
      <div class="hz-admin-grafico-titulo">Crescimento de clientes</div>
      <div class="hz-admin-grafico-barras">
        ${crescimentoClientes
          .map(
            (m) => `
          <div class="hz-admin-grafico-linha">
            <span class="hz-admin-grafico-label">${m.mes}</span>
            <div class="hz-admin-grafico-barra-wrap">
              <div class="hz-admin-grafico-barra ouro" style="width:${(m.quantidade / maxClientes) * 100}%"></div>
            </div>
            <span class="hz-admin-grafico-valor">${m.quantidade}</span>
          </div>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="hz-admin-grafico-container">
      <div class="hz-admin-grafico-titulo">Desempenho de produtos (receita)</div>
      <div class="hz-admin-grafico-barras">
        ${desempenhoProdutos
          .map(
            (p) => `
          <div class="hz-admin-grafico-linha">
            <span class="hz-admin-grafico-label">${p.nome.slice(0, 22)}${p.nome.length > 22 ? "…" : ""}</span>
            <div class="hz-admin-grafico-barra-wrap">
              <div class="hz-admin-grafico-barra" style="width:${(p.receita / maxReceita) * 100}%"></div>
            </div>
            <span class="hz-admin-grafico-valor">${formatarMoedaBR(p.receita)}</span>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  `;
}
