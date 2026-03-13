// Componente de cartão reutilizável para serviços HERZ.

export function criarCartaoServico(servico, { aoVerDetalhes }) {
  const artigo = document.createElement("article");
  artigo.className = "hz-card";

  artigo.innerHTML = `
    <div class="hz-card-header">
      <div>
        <h3 class="hz-card-title">${servico.nome}</h3>
        <p class="hz-card-meta">${servico.tipo}</p>
      </div>
      ${servico.destaque ? '<span class="hz-badge-soft">Core HERZ</span>' : ""}
    </div>
    <p class="hz-card-meta">${servico.resumo}</p>
    <div class="hz-card-footer">
      <span class="hz-card-footer-meta">${servico.publico}</span>
      <button type="button" class="hz-button-ghost" data-acao="detalhes">
        Ver detalhes
      </button>
    </div>
  `;

  const botaoDetalhes = artigo.querySelector('button[data-acao="detalhes"]');
  if (botaoDetalhes && typeof aoVerDetalhes === "function") {
    botaoDetalhes.addEventListener("click", () => aoVerDetalhes(servico));
  }

  return artigo;
}

