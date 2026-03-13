/**
 * View CRM: lista de clientes, lista de leads e pipeline de status.
 * Dados em localStorage; ações simuladas (adicionar lead, alterar status, ver detalhes).
 */

import {
  obterLeadsCRM,
  salvarLeadsCRM,
  obterClientesCRM,
} from "../../data/adminMockDados.js";

const STATUS_PIPELINE = ["novo", "qualificado", "proposta_enviada", "negociacao"];

function labelStatus(s) {
  const map = { novo: "Novo", qualificado: "Qualificado", proposta_enviada: "Proposta enviada", negociacao: "Negociação" };
  return map[s] || s;
}

export function renderizarCRM(container) {
  const leads = obterLeadsCRM();
  const clientes = obterClientesCRM();

  // Agrupar leads por status para o pipeline
  const porStatus = {};
  STATUS_PIPELINE.forEach((s) => (porStatus[s] = leads.filter((l) => l.status === s)));

  container.innerHTML = `
    <h1 class="hz-admin-titulo-pagina">CRM</h1>

    <div class="hz-admin-secao-header">
      <p class="hz-admin-card-titulo" style="margin:0">Pipeline de leads (arraste para alterar status — simulado)</p>
      <button type="button" class="hz-admin-btn hz-admin-btn-primary" data-acao="novo-lead">+ Novo lead</button>
    </div>

    <div class="hz-admin-pipeline">
      ${STATUS_PIPELINE.map(
        (status) => `
        <div class="hz-admin-pipeline-coluna" data-status="${status}">
          <div class="hz-admin-pipeline-coluna-titulo">${labelStatus(status)}</div>
          <div class="hz-admin-pipeline-cards">
            ${(porStatus[status] || [])
              .map(
                (l) => `
              <div class="hz-admin-pipeline-card" data-id="${l.id}" data-status="${l.status}">
                <div class="hz-admin-pipeline-card-nome">${l.nome}</div>
                <div class="hz-admin-pipeline-card-empresa">${l.empresa}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
      ).join("")}
    </div>

    <div class="hz-admin-grafico-container" style="margin-top:1.5rem">
      <div class="hz-admin-grafico-titulo">Lista de leads</div>
      <div class="hz-admin-tabela-wrap">
        <table class="hz-admin-tabela">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Empresa</th>
              <th>E-mail</th>
              <th>Telefone</th>
              <th>Status</th>
              <th>Último contato</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            ${leads
              .map(
                (l) => `
              <tr data-id="${l.id}">
                <td>${l.nome}</td>
                <td>${l.empresa}</td>
                <td>${l.email}</td>
                <td>${l.telefone}</td>
                <td><span class="hz-admin-status ${l.status}">${labelStatus(l.status)}</span></td>
                <td>${l.ultimoContato}</td>
                <td>
                  <select class="hz-status-lead" data-id="${l.id}" style="padding:0.25rem 0.5rem;border-radius:6px;font-size:0.8rem">
                    ${STATUS_PIPELINE.map((s) => `<option value="${s}" ${s === l.status ? "selected" : ""}>${labelStatus(s)}</option>`).join("")}
                  </select>
                  <button type="button" class="hz-admin-btn hz-admin-btn-ghost" data-acao="detalhes" data-id="${l.id}">Ver</button>
                </td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="hz-admin-grafico-container" style="margin-top:1.5rem">
      <div class="hz-admin-grafico-titulo">Clientes</div>
      <div class="hz-admin-tabela-wrap">
        <table class="hz-admin-tabela">
          <thead>
            <tr>
              <th>Nome</th>
              <th>CNPJ</th>
              <th>E-mail</th>
              <th>Desde</th>
            </tr>
          </thead>
          <tbody>
            ${clientes.map((c) => `<tr><td>${c.nome}</td><td>${c.cnpj || "—"}</td><td>${c.email}</td><td>${c.desde || "—"}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  container.querySelector('[data-acao="novo-lead"]')?.addEventListener("click", () => abrirModalLead(container, null));
  container.querySelectorAll(".hz-status-lead").forEach((sel) => {
    sel.addEventListener("change", () => {
      const id = sel.dataset.id;
      const lista = obterLeadsCRM();
      const lead = lista.find((x) => x.id === id);
      if (lead) {
        lead.status = sel.value;
        salvarLeadsCRM(lista);
        renderizarCRM(container);
      }
    });
  });
  container.querySelectorAll('[data-acao="detalhes"]').forEach((btn) => {
    const id = btn.dataset.id;
    const lead = leads.find((l) => l.id === id);
    if (lead) btn.addEventListener("click", () => abrirModalDetalhes(lead));
  });
}

function abrirModalLead(container, lead) {
  const ehEdicao = !!lead;
  const id = lead?.id ?? `L${Date.now()}`;

  const overlay = document.createElement("div");
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.4);display:flex;align-items:center;justify-content:center;z-index:100;padding:1rem;";
  overlay.innerHTML = `
    <div style="background:#fff;border-radius:12px;padding:1.5rem;max-width:420px;width:100%;box-shadow:0 20px 40px rgba(0,0,0,0.15)">
      <h2 style="margin:0 0 1rem;font-size:1.25rem">${ehEdicao ? "Editar lead" : "Novo lead"}</h2>
      <form id="formLead">
        <div class="hz-admin-form-group">
          <label>Nome</label>
          <input type="text" name="nome" value="${lead?.nome ?? ""}" required />
        </div>
        <div class="hz-admin-form-group">
          <label>Empresa</label>
          <input type="text" name="empresa" value="${lead?.empresa ?? ""}" />
        </div>
        <div class="hz-admin-form-group">
          <label>E-mail</label>
          <input type="email" name="email" value="${lead?.email ?? ""}" />
        </div>
        <div class="hz-admin-form-group">
          <label>Telefone</label>
          <input type="text" name="telefone" value="${lead?.telefone ?? ""}" />
        </div>
        <div class="hz-admin-form-group">
          <label>Status</label>
          <select name="status">
            ${STATUS_PIPELINE.map((s) => `<option value="${s}" ${lead?.status === s ? "selected" : ""}>${labelStatus(s)}</option>`).join("")}
          </select>
        </div>
        <div class="hz-admin-form-group">
          <label>Notas</label>
          <textarea name="notas">${lead?.notas ?? ""}</textarea>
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
    const lista = obterLeadsCRM();
    const hoje = new Date().toISOString().slice(0, 10);
    const idx = lista.findIndex((x) => x.id === id);
    const novo = {
      id,
      nome: form.nome.value.trim(),
      empresa: form.empresa.value.trim(),
      email: form.email.value.trim(),
      telefone: form.telefone.value.trim(),
      status: form.status.value,
      ultimoContato: hoje,
      notas: form.notas.value.trim(),
    };
    if (idx >= 0) lista[idx] = novo;
    else lista.push(novo);
    salvarLeadsCRM(lista);
    overlay.remove();
    renderizarCRM(container);
  });
}

function abrirModalDetalhes(lead) {
  const overlay = document.createElement("div");
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.4);display:flex;align-items:center;justify-content:center;z-index:100;padding:1rem;";
  overlay.innerHTML = `
    <div style="background:#fff;border-radius:12px;padding:1.5rem;max-width:400px;width:100%;box-shadow:0 20px 40px rgba(0,0,0,0.15)">
      <h2 style="margin:0 0 1rem;font-size:1.25rem">Detalhes do lead</h2>
      <p><strong>Nome:</strong> ${lead.nome}</p>
      <p><strong>Empresa:</strong> ${lead.empresa}</p>
      <p><strong>E-mail:</strong> ${lead.email}</p>
      <p><strong>Telefone:</strong> ${lead.telefone}</p>
      <p><strong>Status:</strong> ${labelStatus(lead.status)}</p>
      <p><strong>Último contato:</strong> ${lead.ultimoContato}</p>
      <p><strong>Notas:</strong> ${lead.notas || "—"}</p>
      <div style="margin-top:1rem">
        <button type="button" class="hz-admin-btn hz-admin-btn-secondary" data-fechar>Fechar</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector("[data-fechar]").addEventListener("click", () => overlay.remove());
}
