/**
 * View de Configurações do painel admin.
 * Simulação de opções (sem persistência real).
 */

export function renderizarConfiguracoes(container) {
  container.innerHTML = `
    <h1 class="hz-admin-titulo-pagina">Configurações</h1>
    <p class="hz-admin-card-titulo" style="margin-bottom:1.5rem">Opções do painel (apenas demonstrativo)</p>

    <div class="hz-admin-grafico-container" style="max-width:560px">
      <div class="hz-admin-grafico-titulo">Geral</div>
      <div class="hz-admin-form-group">
        <label><input type="checkbox" checked /> Notificações por e-mail</label>
      </div>
      <div class="hz-admin-form-group">
        <label><input type="checkbox" checked /> Resumo diário no painel</label>
      </div>
      <div class="hz-admin-form-group">
        <label>Fuso horário</label>
        <select style="max-width:200px">
          <option>America/Sao_Paulo</option>
        </select>
      </div>
    </div>

    <div class="hz-admin-grafico-container" style="max-width:560px;margin-top:1rem">
      <div class="hz-admin-grafico-titulo">Aparência</div>
      <div class="hz-admin-form-group">
        <label>Tema</label>
        <select style="max-width:200px">
          <option>Claro</option>
          <option>Escuro</option>
          <option>Sistema</option>
        </select>
      </div>
    </div>

    <div style="margin-top:1.5rem">
      <button type="button" class="hz-admin-btn hz-admin-btn-primary">Salvar preferências</button>
    </div>
  `;
}
