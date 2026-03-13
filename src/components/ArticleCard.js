// Componente de cartão reutilizável para artigos do blog.

export function criarCartaoArtigo(artigo, { aoLerArtigo }) {
  const artigoElemento = document.createElement("article");
  artigoElemento.className = "hz-card";

  artigoElemento.innerHTML = `
    <div class="hz-card-header">
      <div>
        <h3 class="hz-card-title">${artigo.titulo}</h3>
        <p class="hz-card-meta">${artigo.categoria}</p>
      </div>
      <span class="hz-badge-outline">${artigo.leituraMin} min</span>
    </div>
    <p class="hz-card-meta">${artigo.resumo}</p>
    <div class="hz-card-footer">
      <span class="hz-card-footer-meta">
        ${artigo.destaque ? "Artigo em destaque" : "Conteúdo de apoio"}
      </span>
      <button type="button" class="hz-button-ghost" data-acao="ler">
        Ler artigo
        <span>→</span>
      </button>
    </div>
  `;

  const botaoLer = artigoElemento.querySelector('button[data-acao="ler"]');
  if (botaoLer && typeof aoLerArtigo === "function") {
    botaoLer.addEventListener("click", () => aoLerArtigo(artigo));
  }

  return artigoElemento;
}

