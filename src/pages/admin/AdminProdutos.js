/**
 * View de gestão de produtos no painel admin.
 * CRUD simulado com localStorage.
 */

import {
  obterProdutosAdmin,
  salvarProdutosAdmin,
  formatarMoedaBR,
} from "../../data/adminMockDados.js";

export function renderizarProdutos(container) {
  const produtos = obterProdutosAdmin();

  container.innerHTML = `
    <h1 class="hz-admin-titulo-pagina">Produtos</h1>
    <div class="hz-admin-secao-header">
      <p class="hz-admin-card-titulo" style="margin:0">Listagem de produtos (dados em localStorage)</p>
      <button type="button" class="hz-admin-btn hz-admin-btn-primary" data-acao="novo-produto">+ Novo produto</button>
    </div>
    <div class="hz-admin-tabela-wrap">
      <table class="hz-admin-tabela">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Categoria</th>
            <th>Preço</th>
            <th>Estoque</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          ${produtos
            .map(
              (p) => `
            <tr data-id="${p.id}">
              <td>${p.nome}</td>
              <td>${p.categoria}</td>
              <td>${formatarMoedaBR(p.preco)}</td>
              <td>${p.estoque}</td>
              <td><span class="hz-admin-status ${p.status}">${p.status}</span></td>
              <td>
                <button type="button" class="hz-admin-btn hz-admin-btn-ghost" data-acao="editar" data-id="${p.id}">Editar</button>
                <button type="button" class="hz-admin-btn hz-admin-btn-danger" data-acao="excluir" data-id="${p.id}">Excluir</button>
              </td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;

  container.querySelector('[data-acao="novo-produto"]')?.addEventListener("click", () => abrirModalProduto(container, null));
  container.querySelectorAll('[data-acao="editar"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const p = produtos.find((x) => x.id === id);
      if (p) abrirModalProduto(container, p);
    });
  });
  container.querySelectorAll('[data-acao="excluir"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const novaLista = produtos.filter((x) => x.id !== id);
      salvarProdutosAdmin(novaLista);
      renderizarProdutos(container);
    });
  });
}

function abrirModalProduto(container, produto) {
  const ehEdicao = !!produto;
  const id = produto?.id ?? `p${Date.now()}`;
  const nome = produto?.nome ?? "";
  const categoria = produto?.categoria ?? "Tecnologia Educacional";
  const preco = produto?.preco ?? 0;
  const estoque = produto?.estoque ?? 0;
  const status = produto?.status ?? "ativo";

  const overlay = document.createElement("div");
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.4);display:flex;align-items:center;justify-content:center;z-index:100;padding:1rem;";
  overlay.innerHTML = `
    <div style="background:#fff;border-radius:12px;padding:1.5rem;max-width:400px;width:100%;box-shadow:0 20px 40px rgba(0,0,0,0.15)">
      <h2 style="margin:0 0 1rem;font-size:1.25rem">${ehEdicao ? "Editar produto" : "Novo produto"}</h2>
      <form id="formProduto">
        <div class="hz-admin-form-group">
          <label>Nome</label>
          <input type="text" name="nome" value="${nome}" required />
        </div>
        <div class="hz-admin-form-group">
          <label>Categoria</label>
          <select name="categoria">
            <option ${categoria === "Tecnologia Educacional" ? "selected" : ""}>Tecnologia Educacional</option>
            <option ${categoria === "Plataformas Digitais" ? "selected" : ""}>Plataformas Digitais</option>
            <option ${categoria === "Infraestrutura" ? "selected" : ""}>Infraestrutura</option>
            <option ${categoria === "Segurança & Monitoramento" ? "selected" : ""}>Segurança & Monitoramento</option>
          </select>
        </div>
        <div class="hz-admin-form-group">
          <label>Preço (R$)</label>
          <input type="number" name="preco" value="${preco}" min="0" step="1" required />
        </div>
        <div class="hz-admin-form-group">
          <label>Estoque</label>
          <input type="number" name="estoque" value="${estoque}" min="0" required />
        </div>
        <div class="hz-admin-form-group">
          <label>Status</label>
          <select name="status">
            <option value="ativo" ${status === "ativo" ? "selected" : ""}>Ativo</option>
            <option value="inativo" ${status === "inativo" ? "selected" : ""}>Inativo</option>
          </select>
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
    const lista = obterProdutosAdmin();
    const idx = lista.findIndex((x) => x.id === id);
    const novo = {
      id,
      nome: form.nome.value.trim(),
      categoria: form.categoria.value,
      preco: Number(form.preco.value) || 0,
      estoque: Number(form.estoque.value) || 0,
      status: form.status.value,
    };
    if (idx >= 0) lista[idx] = novo;
    else lista.push(novo);
    salvarProdutosAdmin(lista);
    overlay.remove();
    renderizarProdutos(container);
  });
}
