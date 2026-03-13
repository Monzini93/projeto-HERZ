/**
 * Layout do painel administrativo: sidebar + topbar + área de conteúdo.
 * Navegação via hash #admin/<secao>.
 */

const ITENS_MENU = [
  { id: "dashboard", label: "Dashboard", icon: "📊" },
  { id: "produtos", label: "Produtos", icon: "📦" },
  { id: "pedidos", label: "Pedidos", icon: "🛒" },
  { id: "clientes", label: "Clientes", icon: "👥" },
  { id: "artigos", label: "Artigos", icon: "📄" },
  { id: "eventos", label: "Eventos", icon: "📅" },
  { id: "crm", label: "CRM", icon: "🎯" },
  { id: "relatorios", label: "Relatórios BI", icon: "📈" },
  { id: "configuracoes", label: "Configurações", icon: "⚙️" },
];

/**
 * Monta o layout completo do admin e retorna o elemento de conteúdo onde as views serão injetadas.
 * @param {HTMLElement} raiz - Elemento raiz (appRoot)
 * @param {string} secaoAtiva - Id da seção ativa (dashboard, produtos, etc.)
 * @param {Function} aoSair - Callback ao clicar em Sair
 * @returns {{ container: HTMLElement, wrapper: HTMLElement }}
 */
export function criarLayoutAdmin(raiz, secaoAtiva, aoSair) {
  document.body.classList.add("hz-admin-ativo");

  const wrapper = document.createElement("div");
  wrapper.className = "hz-admin";

  // Sidebar
  const sidebar = document.createElement("aside");
  sidebar.className = "hz-admin-sidebar";

  const logo = document.createElement("div");
  logo.className = "hz-admin-sidebar-logo";
  logo.innerHTML = '<span class="hz-admin-sidebar-logo-mark">H</span><span>Admin HERZ</span>';

  const nav = document.createElement("nav");
  nav.className = "hz-admin-sidebar-nav";
  nav.setAttribute("aria-label", "Menu do painel");

  ITENS_MENU.forEach((item) => {
    const a = document.createElement("a");
    a.href = `#admin/${item.id}`;
    a.setAttribute("data-admin-secao", item.id);
    if (item.id === secaoAtiva) a.classList.add("ativo");
    a.innerHTML = `<span class="icon" aria-hidden="true">${item.icon}</span><span class="texto">${item.label}</span>`;
    nav.appendChild(a);
  });

  sidebar.appendChild(logo);
  sidebar.appendChild(nav);
  wrapper.appendChild(sidebar);

  // Área principal (topbar + conteúdo)
  const main = document.createElement("div");
  main.className = "hz-admin-main";

  const topbar = document.createElement("div");
  topbar.className = "hz-admin-topbar";

  const buscaWrap = document.createElement("div");
  buscaWrap.className = "hz-admin-topbar-busca";
  buscaWrap.innerHTML = `
    <input type="search" placeholder="Buscar no painel..." aria-label="Busca no painel" />
  `;

  const direita = document.createElement("div");
  direita.className = "hz-admin-topbar-direita";

  const notif = document.createElement("button");
  notif.type = "button";
  notif.className = "hz-admin-topbar-notificacoes";
  notif.setAttribute("aria-label", "Notificações");
  notif.innerHTML = "🔔<span class='badge'></span>";

  const usuario = document.createElement("div");
  usuario.className = "hz-admin-topbar-usuario";
  usuario.innerHTML = `
    <span class="hz-admin-topbar-usuario-avatar">A</span>
    <span>Administrador</span>
  `;

  const btnSair = document.createElement("button");
  btnSair.type = "button";
  btnSair.className = "hz-admin-topbar-logout";
  btnSair.textContent = "Sair";
  btnSair.addEventListener("click", () => {
    if (typeof aoSair === "function") aoSair();
  });

  topbar.appendChild(buscaWrap);
  direita.appendChild(notif);
  direita.appendChild(usuario);
  direita.appendChild(btnSair);
  topbar.appendChild(direita);
  main.appendChild(topbar);

  const container = document.createElement("div");
  container.className = "hz-admin-conteudo";
  main.appendChild(container);
  wrapper.appendChild(main);

  raiz.innerHTML = "";
  raiz.appendChild(wrapper);

  return { container, wrapper };
}

/**
 * Remove o layout admin e a classe do body.
 * @param {HTMLElement} raiz
 */
export function removerLayoutAdmin(raiz) {
  document.body.classList.remove("hz-admin-ativo");
  raiz.innerHTML = "";
}
