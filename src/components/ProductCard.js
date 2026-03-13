// Componente responsável por montar o cartão de produto reutilizável.
// Não conhece detalhes de roteamento ou de estado de carrinho; recebe callbacks.

import { formatarMoedaBR } from "../data/mockDados.js";

export function criarCartaoProduto(produto, { aoVerDetalhes, aoAdicionarAoCarrinho }) {
  const artigo = document.createElement("article");
  artigo.className = "hz-card";

  artigo.innerHTML = `
    <div class="hz-card-header">
      <div>
        <h3 class="hz-card-title">${produto.nome}</h3>
        <p class="hz-card-meta">${produto.categoria}</p>
      </div>
      <span class="hz-badge-soft">${produto.nivel}</span>
    </div>
    <p class="hz-card-meta">${produto.entrega}</p>
    <div class="hz-card-footer">
      <div class="hz-card-footer-meta">
        <span class="hz-price-tag">${formatarMoedaBR(produto.preco)}</span>
      </div>
      <div class="hz-card-footer-actions">
        <button type="button" class="hz-button-ghost" data-acao="detalhes">
          Ver detalhes
        </button>
        <button type="button" class="hz-button-primary" data-acao="adicionar">
          Adicionar
        </button>
      </div>
    </div>
  `;

  const botaoDetalhes = artigo.querySelector('button[data-acao="detalhes"]');
  const botaoAdicionar = artigo.querySelector('button[data-acao="adicionar"]');

  if (botaoDetalhes && typeof aoVerDetalhes === "function") {
    botaoDetalhes.addEventListener("click", () => aoVerDetalhes(produto));
  }

  if (botaoAdicionar && typeof aoAdicionarAoCarrinho === "function") {
    botaoAdicionar.addEventListener("click", () => aoAdicionarAoCarrinho(produto));
  }

  return artigo;
}

