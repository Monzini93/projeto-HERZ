/**
 * View de gestão de artigos no painel admin.
 * Listagem com botões de editar e criar (simulados), dados em localStorage.
 */

import { obterArtigosAdmin, salvarArtigosAdmin } from "../../data/adminMockDados.js";

export function renderizarArtigos(container) {
  const artigos = obterArtigosAdmin();

  container.innerHTML = `
    <h1 class="hz-admin-titulo-pagina">Artigos</h1>
    <div class="hz-admin-secao-header">
      <p class="hz-admin-card-titulo" style="margin:0">Listagem de artigos (dados em localStorage)</p>
      <button type="button" class="hz-admin-btn hz-admin-btn-primary" data-acao="novo-artigo">+ Novo artigo</button>
    </div>
    <div class="hz-admin-tabela-wrap">
      <table class="hz-admin-tabela">
        <thead>
          <tr>
            <th>Título</th>
            <th>Categoria</th>
            <th>Publicado</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          ${artigos
            .map(
              (a) => `
            <tr data-id="${a.id}">
              <td>${a.titulo}</td>
              <td>${a.categoria}</td>
              <td>${a.publicado ? "Sim" : "Não"}</td>
              <td>
                <button type="button" class="hz-admin-btn hz-admin-btn-ghost" data-acao="editar" data-id="${a.id}">Editar</button>
              </td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;

  container.querySelector('[data-acao="novo-artigo"]')?.addEventListener("click", () => abrirModalArtigo(container, null));
  container.querySelectorAll('[data-acao="editar"]').forEach((btn) => {
    const id = btn.dataset.id;
    const art = artigos.find((x) => x.id === id);
    if (art) btn.addEventListener("click", () => abrirModalArtigo(container, art));
  });
}

function abrirModalArtigo(container, artigo) {
  const ehEdicao = !!artigo;
  const id = artigo?.id ?? `a${Date.now()}`;
  const titulo = artigo?.titulo ?? "";
  const categoria = artigo?.categoria ?? "Engenharia & Educação";
  const publicado = artigo?.publicado ?? false;

  const overlay = document.createElement("div");
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.4);display:flex;align-items:center;justify-content:center;z-index:100;padding:1rem;";
  overlay.innerHTML = `
    <div style="background:#fff;border-radius:12px;padding:1.5rem;max-width:480px;width:100%;box-shadow:0 20px 40px rgba(0,0,0,0.15)">
      <h2 style="margin:0 0 1rem;font-size:1.25rem">${ehEdicao ? "Editar artigo" : "Novo artigo"}</h2>
      <form id="formArtigo">
        <div class="hz-admin-form-group">
          <label>Título</label>
          <input type="text" name="titulo" value="${titulo}" required />
        </div>
        <div class="hz-admin-form-group">
          <label>Categoria</label>
          <input type="text" name="categoria" value="${categoria}" />
        </div>
        <div class="hz-admin-form-group">
          <label><input type="checkbox" name="publicado" ${publicado ? "checked" : ""} /> Publicado</label>
        </div>
        <div style="display:flex;gap:0.5rem;justify-content:flex-end;margin-top:1rem">
          <button type="button" class="hz-admin-btn hz-admin-btn-secondary" data-fechar>Cancelar</button>
          <button type="submit" class="hz-admin-btn hz-admin-btn-primary">Salvar</button>
        </div>
      </form>
    </div>
  `;

  document.body.appendChild(overlay);

  overlay.querySelector("[data-fechar]").addEventListener("click", () => overlay.remove());
  overlay.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    const lista = obterArtigosAdmin();
    const idx = lista.findIndex((x) => x.id === id);
    const novo = {
      id,
      titulo: form.titulo.value.trim(),
      categoria: form.categoria.value.trim(),
      publicado: form.publicado.checked,
    };
    if (idx >= 0) lista[idx] = novo;
    else lista.push(novo);
    salvarArtigosAdmin(lista);
    overlay.remove();
    renderizarArtigos(container);
  });
}
