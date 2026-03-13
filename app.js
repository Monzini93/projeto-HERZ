const APP_KEYS = {
  CART: "herz_cart",
  USER: "herz_user",
};

const mockData = {
  produtos: [
    {
      id: "kit-lab-robotica",
      nome: "Kit Laboratorial de Robótica Educacional",
      categoria: "Tecnologia Educacional",
      preco: 18990,
      destaque: true,
      selo: "Oferta do dia",
      nivel: "Ensino Fundamental II e Médio",
      entrega: "Entrega e instalação em até 30 dias",
    },
    {
      id: "plataforma-avaliacao",
      nome: "Plataforma de Avaliação Diagnóstica 360°",
      categoria: "Plataformas Digitais",
      preco: 12990,
      destaque: true,
      selo: "Licenciamento anual",
      nivel: "Redes municipais e privadas",
      entrega: "Implantação acompanhada por consultoria HERZ",
    },
    {
      id: "infra-labs",
      nome: "Infraestrutura Completa para Laboratório de Informática",
      categoria: "Infraestrutura",
      preco: 79900,
      destaque: false,
      selo: "Projeto Turn-key",
      nivel: "Instituições com +500 alunos",
      entrega: "Projeto executivo + implantação",
    },
    {
      id: "monitoramento-ambientes",
      nome: "Monitoring Hub – Ambientes Educacionais Seguros",
      categoria: "Segurança & Monitoramento",
      preco: 25900,
      destaque: true,
      selo: "Monitoramento 24/7",
      nivel: "Escolas e campi universitários",
      entrega: "Central de monitoramento integrada",
    },
    {
      id: "kit-maker",
      nome: "Kit Maker STEAM para Espaços Criativos",
      categoria: "Tecnologia Educacional",
      preco: 15990,
      destaque: false,
      selo: "Integração com BNCC",
      nivel: "Ensino Fundamental I e II",
      entrega: "Formação para professores inclusa",
    },
  ],
  servicos: [
    {
      id: "manutencao-it",
      nome: "Manutenção de Infraestrutura de TI",
      tipo: "Serviço Gerenciado",
      destaque: true,
      pilares: ["Rede e conectividade", "Servidores e backup", "Suporte remoto"],
      resumo:
        "Gestão contínua da infraestrutura de TI da instituição, com SLA corporativo e foco em disponibilidade.",
      publico: "Redes de ensino, mantenedoras, escolas de médio e grande porte.",
    },
    {
      id: "monitoramento-seguranca",
      nome: "Monitoramento e Segurança de Ambientes",
      tipo: "Serviço de Segurança",
      destaque: true,
      pilares: ["CFTV inteligente", "Controle de acesso", "Relatórios executivos"],
      resumo:
        "Arquitetura completa de proteção de ambientes educacionais com visão em tempo real e trilhas de auditoria.",
      publico: "Campi universitários, escolas com múltiplas unidades, hubs educacionais.",
    },
    {
      id: "manutencao-predial",
      nome: "Manutenção Predial de Ambientes Educacionais",
      tipo: "Engenharia & Facilities",
      destaque: false,
      pilares: ["Plano de manutenção", "Adequação normativa", "Conforto e eficiência energética"],
      resumo:
        "Gestão de ativos prediais com foco em segurança, conforto térmico/acústico e continuidade das aulas.",
      publico: "Instituições que operam múltiplos prédios ou campi.",
    },
    {
      id: "suporte-edtech",
      nome: "Suporte Especializado em Tecnologia Educacional",
      tipo: "Suporte Especializado",
      destaque: false,
      pilares: ["Integração com LMS", "Suporte a professores", "Catálogo de soluções edtech"],
      resumo:
        "Suporte dedicado para soluções educacionais digitais, garantindo uso pleno de plataformas e kits tecnológicos.",
      publico: "Escolas inovadoras, hubs makers, redes que escalam uso de tecnologia.",
    },
  ],
  artigos: [
    {
      id: "infraestrutura-inteligente-escolas",
      titulo: "Infraestrutura Inteligente para Escolas de Alta Performance",
      categoria: "Engenharia & Educação",
      destaque: true,
      leituraMin: 7,
      resumo:
        "Como alinhar projetos de engenharia, redes e ambientes físicos à estratégia pedagógica da instituição.",
    },
    {
      id: "roteiro-transformacao-digital",
      titulo: "Roteiro de Transformação Digital para Redes de Ensino",
      categoria: "Gestão Educacional",
      destaque: true,
      leituraMin: 9,
      resumo:
        "Do diagnóstico à governança: passos práticos para redes que desejam estruturar a transformação digital.",
    },
    {
      id: "seguranca-dados-educacionais",
      titulo: "Segurança de Dados em Ambientes Educacionais Conectados",
      categoria: "Segurança da Informação",
      destaque: false,
      leituraMin: 6,
      resumo:
        "Boas práticas para proteger dados de alunos, professores e gestores em plataformas educacionais.",
    },
    {
      id: "espacos-makers",
      titulo: "Como Estruturar Espaços Makers Alinhados à BNCC",
      categoria: "Tecnologia Educacional",
      destaque: true,
      leituraMin: 8,
      resumo: "Diretrizes técnicas e pedagógicas para montar laboratórios criativos e makers em escolas.",
    },
  ],
  eventos: [
    {
      id: "expo-herz-2026",
      nome: "HERZ Expo Educação & Engenharia 2026",
      data: "24–26 de agosto, 2026",
      local: "São Paulo · Centro de Convenções",
      publicoAlvo: "Gestores, mantenedores, coordenadores pedagógicos e equipes de TI.",
      resumo:
        "Encontro que conecta inovação em engenharia, tecnologia educacional e gestão de ambientes de aprendizagem.",
    },
  ],
  usuariosDemo: [
    {
      id: "gestor-municipal",
      nome: "Ana Paula – Gestora de Rede Municipal",
      cargo: "Diretora de Tecnologia Educacional",
      instituicao: "Rede Municipal de Ensino",
    },
  ],
};

function formatCurrency(brlNumber) {
  return brlNumber.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

function getCart() {
  try {
    const raw = window.localStorage.getItem(APP_KEYS.CART);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  window.localStorage.setItem(APP_KEYS.CART, JSON.stringify(items));
  updateCartBadge();
}

function addToCart(productId) {
  const product = mockData.produtos.find((p) => p.id === productId);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, nome: product.nome, preco: product.preco, qty: 1 });
  }
  saveCart(cart);
}

function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
}

function updateCartBadge() {
  const el = document.getElementById("cartCount");
  if (!el) return;
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  el.textContent = String(total);
}

function getUserFromCookie() {
  const cookies = document.cookie.split(";").map((c) => c.trim());
  const entry = cookies.find((c) => c.startsWith(`${APP_KEYS.USER}=`));
  if (!entry) return null;
  try {
    const encoded = entry.split("=")[1];
    const json = decodeURIComponent(encoded);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function setUserCookie(user) {
  const json = encodeURIComponent(JSON.stringify(user));
  const days = 7;
  const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
  document.cookie = `${APP_KEYS.USER}=${json}; expires=${expires}; path=/`;
}

function clearUserCookie() {
  document.cookie = `${APP_KEYS.USER}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

function getCurrentUser() {
  const fromCookie = getUserFromCookie();
  if (fromCookie) return fromCookie;
  return null;
}

function updateUserButton() {
  const user = getCurrentUser();
  const btn = document.getElementById("userButton");
  if (!btn) return;
  const avatar = btn.querySelector(".hz-user-avatar");
  if (user && avatar) {
    const initials = user.nome
      .split(" ")
      .filter(Boolean)
      .map((s) => s[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    avatar.textContent = initials;
  } else if (avatar) {
    avatar.textContent = "U";
  }
}

function setActiveNav(route) {
  document.querySelectorAll("[data-route]").forEach((el) => {
    if (el.tagName === "A") {
      el.classList.toggle("hz-nav-link-active", el.dataset.route === route);
    }
  });
}

function navigate(route, params = {}) {
  const app = document.getElementById("appRoot");
  if (!app) return;
  window.location.hash = route === "home" ? "#home" : `#${route}`;
  setActiveNav(route);

  switch (route) {
    case "home":
      renderHome(app);
      break;
    case "institucional":
      renderInstitucional(app);
      break;
    case "produtos":
      if (params.id) renderProdutoDetalhe(app, params.id);
      else renderProdutos(app);
      break;
    case "servicos":
      if (params.id) renderServicoDetalhe(app, params.id);
      else renderServicos(app);
      break;
    case "artigos":
      if (params.id) renderArtigoDetalhe(app, params.id);
      else renderArtigos(app);
      break;
    case "guia":
      renderGuiaEducacional(app);
      break;
    case "eventos":
      renderEventos(app);
      break;
    case "consultoria":
      renderConsultoria(app);
      break;
    case "usuario":
      renderAreaUsuario(app);
      break;
    case "contato":
      renderContato(app);
      break;
    case "carrinho":
      renderCarrinho(app);
      break;
    case "busca":
      renderBusca(app, params.query || "");
      break;
    default:
      renderHome(app);
  }
}

function attachNavHandlers() {
  document.querySelectorAll("a[data-route]").forEach((link) => {
    link.addEventListener("click", (evt) => {
      const route = link.dataset.route;
      if (!route) return;
      evt.preventDefault();
      if (route === "home") navigate("home");
      else navigate(route);
    });
  });

  const cartBtn = document.getElementById("cartButton");
  if (cartBtn) {
    cartBtn.addEventListener("click", (e) => {
      e.preventDefault();
      navigate("carrinho");
    });
  }

  const userBtn = document.getElementById("userButton");
  if (userBtn) {
    userBtn.addEventListener("click", (e) => {
      e.preventDefault();
      navigate("usuario");
    });
  }

  const searchForm = document.getElementById("globalSearchForm");
  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const value = document.getElementById("globalSearchInput").value || "";
      navigate("busca", { query: value.trim() });
    });
  }
}

function createSectionHeader(title, subtitle, linkLabel, onLinkClick) {
  const header = document.createElement("div");
  header.className = "hz-section-header";
  const left = document.createElement("div");
  const h2 = document.createElement("h2");
  h2.className = "hz-section-title";
  h2.textContent = title;
  left.appendChild(h2);
  if (subtitle) {
    const p = document.createElement("p");
    p.className = "hz-section-subtitle";
    p.textContent = subtitle;
    left.appendChild(p);
  }
  header.appendChild(left);
  if (linkLabel && onLinkClick) {
    const link = document.createElement("button");
    link.type = "button";
    link.className = "hz-section-link";
    link.innerHTML = `${linkLabel} <span>→</span>`;
    link.addEventListener("click", onLinkClick);
    header.appendChild(link);
  }
  return header;
}

function renderHome(app) {
  app.innerHTML = "";
  const page = document.createElement("div");
  page.className = "hz-page";

  const heroGrid = document.createElement("section");
  heroGrid.className = "hz-hero";

  const heroMain = document.createElement("div");
  heroMain.className = "hz-hero-card";
  heroMain.innerHTML = `
    <div class="hz-hero-badge">
      <span class="hz-hero-badge-pill"></span>
      Arquitetura para ecossistemas educacionais de alta performance
    </div>
    <h1 class="hz-hero-title">
      Plataforma corporativa para <span class="hz-hero-highlight">engenharia e soluções educacionais</span>.
    </h1>
    <p class="hz-hero-description">
      Integre infraestrutura, tecnologia e gestão pedagógica em um único ambiente. HERZ conecta decisões 
      de engenharia à excelência acadêmica.
    </p>
    <div class="hz-hero-cta-row">
      <button type="button" class="hz-button-primary" id="heroConsultingCta">
        Explorar consultoria estratégica
        <span>→</span>
      </button>
      <button type="button" class="hz-button-secondary" id="heroProductsCta">
        Ver ofertas para sua instituição
      </button>
    </div>
    <div class="hz-hero-meta">
      <div class="hz-hero-meta-item">
        <span class="hz-hero-metric-label">Ambientes monitorados</span>
        <span class="hz-hero-metric-value">+120.000 m²</span>
      </div>
      <div class="hz-hero-meta-item">
        <span class="hz-hero-metric-label">Projetos educacionais apoiados</span>
        <span class="hz-hero-metric-value">+300 instituições</span>
      </div>
      <div class="hz-hero-meta-item">
        <span class="hz-hero-metric-label">Satisfação executiva</span>
        <span class="hz-hero-metric-value">NPS 92</span>
      </div>
    </div>
  `;

  const heroOrbit = document.createElement("div");
  heroOrbit.className = "hz-hero-orbit";
  heroOrbit.innerHTML = `
    <p class="hz-hero-orbit-title">
      Uma visão integrada entre engenharia, TI e projetos pedagógicos.
    </p>
    <div class="hz-hero-orbit-grid">
      <div class="hz-pill-card">
        <span class="hz-pill-label">Arquitetura de plataforma</span>
        <span class="hz-pill-value">Stack corporativa para educação</span>
        <div class="hz-pill-tag-row">
          <span class="hz-tag">Infraestrutura inteligente</span>
          <span class="hz-tag">Monitoramento 24/7</span>
        </div>
      </div>
      <div class="hz-pill-card">
        <span class="hz-pill-label">Governança</span>
        <span class="hz-pill-value">Painéis executivos em tempo real</span>
        <div class="hz-pill-tag-row">
          <span class="hz-tag">Indicadores pedagógicos</span>
          <span class="hz-tag">Gestão de risco</span>
        </div>
      </div>
      <div class="hz-pill-card">
        <span class="hz-pill-label">Experiência acadêmica</span>
        <span class="hz-pill-value">Ambientes de aprendizagem ativos</span>
        <div class="hz-pill-tag-row">
          <span class="hz-tag">Labs makers</span>
          <span class="hz-tag">Espaços híbridos</span>
        </div>
      </div>
      <div class="hz-pill-card">
        <span class="hz-pill-label">Consultoria HERZ</span>
        <span class="hz-pill-value">Blueprint sob medida</span>
        <div class="hz-pill-tag-row">
          <span class="hz-tag">Estudos de viabilidade</span>
          <span class="hz-tag">Roadmap 3 anos</span>
        </div>
      </div>
    </div>
    <div class="hz-hero-orbit-ring"></div>
    <div class="hz-hero-orbit-dot"></div>
  `;

  heroGrid.appendChild(heroMain);
  heroGrid.appendChild(heroOrbit);

  heroMain.querySelector("#heroConsultingCta").addEventListener("click", () => navigate("consultoria"));
  heroMain.querySelector("#heroProductsCta").addEventListener("click", () => navigate("produtos"));

  const ofertasSection = document.createElement("section");
  ofertasSection.className = "hz-section";
  ofertasSection.appendChild(
    createSectionHeader(
      "Ofertas do dia",
      "Soluções prontas para acelerar a transformação da sua instituição.",
      "Ver todos os produtos",
      () => navigate("produtos")
    )
  );
  const ofertasCarousel = document.createElement("div");
  ofertasCarousel.className = "hz-carousel";
  mockData.produtos
    .filter((p) => p.destaque)
    .forEach((produto) => {
      const item = document.createElement("article");
      item.className = "hz-card hz-carousel-item";
      item.innerHTML = `
        <div class="hz-card-header">
          <div>
            <h3 class="hz-card-title">${produto.nome}</h3>
            <p class="hz-card-meta">${produto.nivel}</p>
          </div>
          <span class="hz-badge-soft">${produto.selo}</span>
        </div>
        <p class="hz-card-meta">${produto.entrega}</p>
        <div class="hz-card-footer">
          <div class="hz-card-footer-meta">
            <span class="hz-price-tag">${formatCurrency(produto.preco)}</span><br />
            <span>${produto.categoria}</span>
          </div>
          <div>
            <button type="button" class="hz-button-ghost" data-produto="${produto.id}">
              Adicionar ao carrinho
            </button>
          </div>
        </div>
      `;
      item.querySelector("button[data-produto]").addEventListener("click", () => {
        addToCart(produto.id);
      });
      ofertasCarousel.appendChild(item);
    });
  ofertasSection.appendChild(ofertasCarousel);

  const artigosSection = document.createElement("section");
  artigosSection.className = "hz-section";
  artigosSection.appendChild(
    createSectionHeader(
      "Artigos e insights",
      "Conteúdo curado para apoiar decisões de engenharia e gestão educacional.",
      "Ver todos os artigos",
      () => navigate("artigos")
    )
  );
  const artigosGrid = document.createElement("div");
  artigosGrid.className = "hz-grid-3";
  mockData.artigos
    .filter((a) => a.destaque)
    .forEach((artigo) => {
      const card = document.createElement("article");
      card.className = "hz-card";
      card.innerHTML = `
        <div class="hz-card-header">
          <div>
            <h3 class="hz-card-title">${artigo.titulo}</h3>
            <p class="hz-card-meta">${artigo.categoria}</p>
          </div>
          <span class="hz-badge-outline">${artigo.leituraMin} min</span>
        </div>
        <p class="hz-card-meta">${artigo.resumo}</p>
        <div class="hz-card-footer">
          <span class="hz-card-footer-meta">Artigo em destaque</span>
          <button type="button" class="hz-button-ghost" data-artigo="${artigo.id}">
            Ler artigo
            <span>→</span>
          </button>
        </div>
      `;
      card.querySelector("button[data-artigo]").addEventListener("click", () => {
        navigate("artigos", { id: artigo.id });
      });
      artigosGrid.appendChild(card);
    });
  artigosSection.appendChild(artigosGrid);

  const eventosSection = document.createElement("section");
  eventosSection.className = "hz-section";
  eventosSection.appendChild(
    createSectionHeader(
      "Expo & eventos",
      "Conecte-se a executivos e especialistas em engenharia e educação.",
      "Ver detalhes do evento",
      () => navigate("eventos")
    )
  );
  const evento = mockData.eventos[0];
  const eventoCard = document.createElement("article");
  eventoCard.className = "hz-card hz-card-muted";
  eventoCard.innerHTML = `
    <div class="hz-card-header">
      <div>
        <h3 class="hz-card-title">${evento.nome}</h3>
        <p class="hz-card-meta">${evento.publicoAlvo}</p>
      </div>
      <span class="hz-badge-soft">Edição 2026</span>
    </div>
    <p class="hz-card-meta">${evento.resumo}</p>
    <div class="hz-card-footer">
      <div class="hz-card-footer-meta">
        <strong>${evento.data}</strong><br />
        ${evento.local}
      </div>
      <button type="button" class="hz-button-ghost">
        Reservar agenda
        <span>→</span>
      </button>
    </div>
  `;
  eventosSection.appendChild(eventoCard);

  const servicosSection = document.createElement("section");
  servicosSection.className = "hz-section";
  servicosSection.appendChild(
    createSectionHeader(
      "Serviços especializados",
      "Portfólio integrado para TI, infraestrutura e tecnologia educacional.",
      "Explorar serviços",
      () => navigate("servicos")
    )
  );
  const servicosGrid = document.createElement("div");
  servicosGrid.className = "hz-grid-4";
  mockData.servicos.forEach((servico) => {
    const card = document.createElement("article");
    card.className = "hz-card";
    card.innerHTML = `
      <div class="hz-card-header">
        <div>
          <h3 class="hz-card-title">${servico.nome}</h3>
          <p class="hz-card-meta">${servico.tipo}</p>
        </div>
        ${servico.destaque ? '<span class="hz-badge-soft">Core HERZ</span>' : ""}
      </div>
      <p class="hz-card-meta">${servico.resumo}</p>
      <div class="hz-card-footer">
        <span class="hz-card-footer-meta">${servico.pilares.slice(0, 2).join(" · ")}</span>
        <button type="button" class="hz-button-ghost" data-servico="${servico.id}">
          Ver detalhes
        </button>
      </div>
    `;
    card.querySelector("button[data-servico]").addEventListener("click", () => {
      navigate("servicos", { id: servico.id });
    });
    servicosGrid.appendChild(card);
  });
  servicosSection.appendChild(servicosGrid);

  const sobreSection = document.createElement("section");
  sobreSection.className = "hz-section";
  sobreSection.appendChild(
    createSectionHeader(
      "Sobre a HERZ",
      "Engenharia, dados e experiência acadêmica em um mesmo portfólio.",
      "Ver visão institucional",
      () => navigate("institucional")
    )
  );
  const sobreGrid = document.createElement("div");
  sobreGrid.className = "hz-testimonials";
  const sobreCard = document.createElement("article");
  sobreCard.className = "hz-card";
  sobreCard.innerHTML = `
    <p class="hz-quote">
      A HERZ nasce no encontro entre engenharia, tecnologia da informação e gestão educacional. Atuamos desde o
      planejamento de infraestrutura física e lógica até a sustentação de plataformas digitais e ambientes 
      de aprendizagem híbridos.
    </p>
    <p class="hz-quote">
      Nosso foco é apoiar conselhos, mantenedoras e equipes diretivas na tomada de decisão, sempre conectando
      projetos de engenharia a indicadores acadêmicos e de experiência do estudante.
    </p>
  `;
  const depoimentosCard = document.createElement("article");
  depoimentosCard.className = "hz-card hz-card-muted";
  depoimentosCard.innerHTML = `
    <p class="hz-quote">
      “Com o apoio da HERZ, consolidamos um programa de transformação digital que conecta infraestrutura, 
      formação docente e indicadores de aprendizagem. Hoje temos previsibilidade orçamentária e clareza de rota.”
    </p>
    <p class="hz-quote-author">
      Ana Paula — Diretora de Tecnologia Educacional, rede municipal parceira HERZ
    </p>
    <div class="hz-micro-kpis">
      <div class="hz-micro-kpi">
        <span>+35%</span>
        <span>melhora em disponibilidade de ambientes digitais</span>
      </div>
      <div class="hz-micro-kpi">
        <span>-28%</span>
        <span>redução de chamados críticos de infraestrutura</span>
      </div>
    </div>
  `;
  sobreGrid.appendChild(sobreCard);
  sobreGrid.appendChild(depoimentosCard);
  sobreSection.appendChild(sobreGrid);

  const consultSection = document.createElement("section");
  consultSection.className = "hz-section";
  consultSection.appendChild(
    createSectionHeader(
      "Consultoria executiva HERZ",
      "Um blueprint sob medida para a realidade da sua instituição.",
      "Ver jornada de consultoria",
      () => navigate("consultoria")
    )
  );
  const consultCard = document.createElement("article");
  consultCard.className = "hz-card hz-card-muted";
  consultCard.innerHTML = `
    <p class="hz-card-meta">
      Estruturamos jornadas de consultoria que conectam diagnóstico técnico, análise de risco, projeções de 
      investimento e impactos acadêmicos. Nosso objetivo é apoiar decisões estratégicas com clareza, dados
      e cenários comparativos.
    </p>
    <div class="hz-card-footer">
      <span class="hz-card-footer-meta">
        Roteiros específicos para redes públicas, grupos privados, universidades e hubs de inovação.
      </span>
      <button type="button" class="hz-button-primary" id="consultHomeCta">
        Agendar conversa executiva
        <span>→</span>
      </button>
    </div>
  `;
  consultCard.querySelector("#consultHomeCta").addEventListener("click", () => {
    navigate("consultoria");
  });
  consultSection.appendChild(consultCard);

  page.appendChild(heroGrid);
  page.appendChild(ofertasSection);
  page.appendChild(artigosSection);
  page.appendChild(eventosSection);
  page.appendChild(servicosSection);
  page.appendChild(sobreSection);
  page.appendChild(consultSection);
  app.appendChild(page);
}

function renderInstitucional(app) {
  app.innerHTML = "";
  const page = document.createElement("div");
  page.className = "hz-page";
  const header = document.createElement("div");
  header.className = "hz-page-header";
  header.innerHTML = `
    <div>
      <h1 class="hz-page-title">HERZ Engenharia e Soluções Educacionais</h1>
      <p class="hz-page-subtitle">
        Uma visão de plataforma única para integrar engenharia, TI e ambientes de aprendizagem ao planejamento
        estratégico da instituição.
      </p>
    </div>
    <div class="hz-kpi-chip">Plataforma corporativa · B2B · Educação</div>
  `;
  const grid = document.createElement("div");
  grid.className = "hz-detail-layout";
  const main = document.createElement("div");
  main.className = "hz-detail-main";
  main.innerHTML = `
    <h2 class="hz-detail-title">Posicionamento institucional</h2>
    <div class="hz-detail-body">
      <p>
        A HERZ atua como parceiro estratégico para mantenedoras, redes de ensino, universidades e centros de 
        inovação educacional. Nossa proposta é conectar decisões de engenharia e tecnologia à visão acadêmica,
        evitando projetos isolados e investimentos sem continuidade.
      </p>
      <p>
        Trabalhamos desde a concepção de ambientes físicos e digitais até a operação contínua, sempre a partir
        de indicadores de desempenho, governança e experiência do estudante.
      </p>
      <p>
        Este protótipo demonstra a arquitetura de uma futura plataforma corporativa da HERZ, pensada para
        organizar produtos, serviços, projetos de consultoria e dados estratégicos em um único ambiente.
      </p>
    </div>
  `;
  const sidebar = document.createElement("div");
  sidebar.className = "hz-detail-sidebar";
  const cardEixos = document.createElement("article");
  cardEixos.className = "hz-card";
  cardEixos.innerHTML = `
    <h3 class="hz-card-title">Eixos de atuação</h3>
    <p class="hz-card-meta">Como a HERZ se posiciona no ecossistema educacional.</p>
    <ul class="hz-footer-list" style="margin-top:0.4rem">
      <li>Engenharia e infraestrutura de ambientes educacionais</li>
      <li>Gestão de TI e plataformas digitais</li>
      <li>Monitoramento e segurança de espaços físicos</li>
      <li>Projetos de tecnologia educacional e labs makers</li>
      <li>Consultoria em transformação digital na educação</li>
    </ul>
  `;
  const cardGuia = document.createElement("article");
  cardGuia.className = "hz-card hz-card-muted";
  cardGuia.innerHTML = `
    <h3 class="hz-card-title">Guia educacional HERZ</h3>
    <p class="hz-card-meta">
      Um playbook para apoiar gestores na priorização de iniciativas de infraestrutura e tecnologia.
    </p>
    <div class="hz-card-footer">
      <span class="hz-card-footer-meta">Conteúdos organizados por tipo de instituição e maturidade digital.</span>
      <button type="button" class="hz-button-ghost" id="goToGuideBtn">
        Acessar guia
        <span>→</span>
      </button>
    </div>
  `;
  cardGuia.querySelector("#goToGuideBtn").addEventListener("click", () => navigate("guia"));
  sidebar.appendChild(cardEixos);
  sidebar.appendChild(cardGuia);
  grid.appendChild(main);
  grid.appendChild(sidebar);
  page.appendChild(header);
  page.appendChild(grid);
  app.appendChild(page);
}

function renderProdutos(app) {
  app.innerHTML = "";
  const page = document.createElement("div");
  page.className = "hz-page";
  const header = document.createElement("div");
  header.className = "hz-page-header";
  header.innerHTML = `
    <div>
      <h1 class="hz-page-title">Portfólio de produtos</h1>
      <p class="hz-page-subtitle">
        Kits tecnológicos, plataformas digitais e soluções de infraestrutura para ambientes educacionais.
      </p>
    </div>
    <div class="hz-kpi-chip">Carrinho simulado · Sem backend</div>
  `;
  const toolbar = document.createElement("div");
  toolbar.className = "hz-toolbar";
  const chipsContainer = document.createElement("div");
  chipsContainer.className = "hz-chips";
  const categorias = ["Todos", ...Array.from(new Set(mockData.produtos.map((p) => p.categoria)))];
  let filtroAtual = "Todos";
  categorias.forEach((cat) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `hz-chip ${cat === filtroAtual ? "hz-chip-active" : ""}`;
    chip.textContent = cat;
    chip.addEventListener("click", () => {
      filtroAtual = cat;
      renderLista();
    });
    chipsContainer.appendChild(chip);
  });
  toolbar.appendChild(chipsContainer);
  const filtersRight = document.createElement("div");
  filtersRight.className = "hz-toolbar-filters";
  filtersRight.innerHTML = `
    <select class="hz-select-sm" id="produtoOrdenacao">
      <option value="relevancia">Ordenar por relevância</option>
      <option value="preco-asc">Menor investimento</option>
      <option value="preco-desc">Maior investimento</option>
    </select>
  `;
  toolbar.appendChild(filtersRight);

  const grid = document.createElement("div");
  grid.className = "hz-grid-3";

  function renderLista() {
    grid.innerHTML = "";
    const chips = chipsContainer.querySelectorAll(".hz-chip");
    chips.forEach((c) => {
      c.classList.toggle("hz-chip-active", c.textContent === filtroAtual);
    });
    const select = document.getElementById("produtoOrdenacao");
    const ordenacao = select ? select.value : "relevancia";
    let produtos = [...mockData.produtos];
    if (filtroAtual !== "Todos") {
      produtos = produtos.filter((p) => p.categoria === filtroAtual);
    }
    if (ordenacao === "preco-asc") produtos.sort((a, b) => a.preco - b.preco);
    else if (ordenacao === "preco-desc") produtos.sort((a, b) => b.preco - a.preco);
    else produtos.sort((a, b) => Number(b.destaque) - Number(a.destaque));

    produtos.forEach((produto) => {
      const card = document.createElement("article");
      card.className = "hz-card";
      card.innerHTML = `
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
            <span class="hz-price-tag">${formatCurrency(produto.preco)}</span>
          </div>
          <div style="display:flex;gap:.4rem">
            <button type="button" class="hz-button-ghost" data-detalhe="${produto.id}">
              Ver detalhes
            </button>
            <button type="button" class="hz-button-primary" data-add="${produto.id}">
              Adicionar
            </button>
          </div>
        </div>
      `;
      card.querySelector("button[data-detalhe]").addEventListener("click", () => {
        navigate("produtos", { id: produto.id });
      });
      card.querySelector("button[data-add]").addEventListener("click", () => {
        addToCart(produto.id);
      });
      grid.appendChild(card);
    });
  }

  filtersRight.querySelector("#produtoOrdenacao").addEventListener("change", renderLista);
  renderLista();

  page.appendChild(header);
  page.appendChild(toolbar);
  page.appendChild(grid);
  app.appendChild(page);
}

function renderProdutoDetalhe(app, id) {
  const produto = mockData.produtos.find((p) => p.id === id);
  if (!produto) {
    navigate("produtos");
    return;
  }
  app.innerHTML = "";
  const page = document.createElement("div");
  page.className = "hz-page";
  const header = document.createElement("div");
  header.className = "hz-page-header";
  header.innerHTML = `
    <div>
      <h1 class="hz-page-title">${produto.nome}</h1>
      <p class="hz-page-subtitle">
        Solução pensada para ambientes educacionais que precisam de previsibilidade e suporte especializado.
      </p>
    </div>
    <div class="hz-kpi-chip">${produto.categoria}</div>
  `;
  const layout = document.createElement("div");
  layout.className = "hz-detail-layout";
  const main = document.createElement("div");
  main.className = "hz-detail-main";
  main.innerHTML = `
    <div class="hz-meta-row">
      <span class="hz-meta-pill">Oferta do portfólio HERZ</span>
      <span class="hz-meta-pill">Ideal para: ${produto.nivel}</span>
    </div>
    <div class="hz-detail-body">
      <p>
        Este produto é apresentado como demonstração de portfólio. Em um ambiente real, aqui estariam
        especificações técnicas detalhadas, componentes, SLA de suporte e modelos de implantação.
      </p>
      <p>
        A ideia é evidenciar como a futura plataforma HERZ poderá organizar informações de engenharia, TI
        e uso pedagógico de forma clara para equipes técnicas e executivas.
      </p>
    </div>
  `;
  const sidebar = document.createElement("div");
  sidebar.className = "hz-detail-sidebar";
  const cardInvest = document.createElement("article");
  cardInvest.className = "hz-card";
  cardInvest.innerHTML = `
    <h3 class="hz-card-title">Investimento estimado</h3>
    <p class="hz-card-meta">
      Valores fictícios apenas para fins de demonstração.
    </p>
    <p class="hz-card-meta" style="margin-top:.7rem">
      <span class="hz-price-tag">${formatCurrency(produto.preco)}</span> · modelo de assinatura anual
    </p>
    <div class="hz-card-footer">
      <span class="hz-card-footer-meta">Carrinho simulado, sem integração com meios de pagamento.</span>
      <button type="button" class="hz-button-primary" id="addFromDetail">
        Adicionar ao carrinho
      </button>
    </div>
  `;
  cardInvest.querySelector("#addFromDetail").addEventListener("click", () => {
    addToCart(produto.id);
  });
  const cardRelacionados = document.createElement("article");
  cardRelacionados.className = "hz-card hz-card-muted";
  cardRelacionados.innerHTML = `
    <h3 class="hz-card-title">Soluções relacionadas</h3>
    <p class="hz-card-meta">
      Produtos que normalmente compõem o mesmo projeto em instituições parceiras.
    </p>
    <div class="hz-card-footer">
      <span class="hz-card-footer-meta">Explore o catálogo completo.</span>
      <button type="button" class="hz-button-ghost" id="goToProdutos">
        Voltar para produtos
        <span>→</span>
      </button>
    </div>
  `;
  cardRelacionados.querySelector("#goToProdutos").addEventListener("click", () => navigate("produtos"));
  sidebar.appendChild(cardInvest);
  sidebar.appendChild(cardRelacionados);
  layout.appendChild(main);
  layout.appendChild(sidebar);
  page.appendChild(header);
  page.appendChild(layout);
  app.appendChild(page);
}

function renderServicos(app) {
  app.innerHTML = "";
  const page = document.createElement("div");
  page.className = "hz-page";
  const header = document.createElement("div");
  header.className = "hz-page-header";
  header.innerHTML = `
    <div>
      <h1 class="hz-page-title">Serviços HERZ</h1>
      <p class="hz-page-subtitle">
        Serviços gerenciados que ligam engenharia, TI e operação acadêmica do dia a dia.
      </p>
    </div>
    <div class="hz-kpi-chip">Modelo B2B · Contratos corporativos</div>
  `;
  const grid = document.createElement("div");
  grid.className = "hz-grid-3";
  mockData.servicos.forEach((servico) => {
    const card = document.createElement("article");
    card.className = "hz-card";
    card.innerHTML = `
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
        <button type="button" class="hz-button-ghost" data-servico="${servico.id}">
          Ver detalhes
        </button>
      </div>
    `;
    card.querySelector("button[data-servico]").addEventListener("click", () => {
      navigate("servicos", { id: servico.id });
    });
    grid.appendChild(card);
  });
  page.appendChild(header);
  page.appendChild(grid);
  app.appendChild(page);
}

function renderServicoDetalhe(app, id) {
  const servico = mockData.servicos.find((s) => s.id === id);
  if (!servico) {
    navigate("servicos");
    return;
  }
  app.innerHTML = "";
  const page = document.createElement("div");
  page.className = "hz-page";
  const header = document.createElement("div");
  header.className = "hz-page-header";
  header.innerHTML = `
    <div>
      <h1 class="hz-page-title">${servico.nome}</h1>
      <p class="hz-page-subtitle">
        Serviço estruturado para garantir continuidade operacional e previsibilidade orçamentária em ambientes educacionais.
      </p>
    </div>
    <div class="hz-kpi-chip">${servico.tipo}</div>
  `;
  const layout = document.createElement("div");
  layout.className = "hz-detail-layout";
  const main = document.createElement("div");
  main.className = "hz-detail-main";
  main.innerHTML = `
    <div class="hz-meta-row">
      <span class="hz-meta-pill">Serviço gerenciado HERZ</span>
      <span class="hz-meta-pill">Público alvo: ${servico.publico}</span>
    </div>
    <div class="hz-detail-body">
      <p>
        Em um ambiente real, este módulo concentraria SLAs, catálogos de serviço, playbooks operacionais e
        integrações com ferramentas de gestão de chamados e monitoramento.
      </p>
      <p>
        Para a reunião, o objetivo é apenas demonstrar como a plataforma organiza os serviços e como a equipe
        executiva pode navegar entre produtos, serviços e consultoria.
      </p>
      <p>
        Os pilares deste serviço, apresentados de forma resumida, são:
      </p>
      <ul>
        ${servico.pilares.map((p) => `<li>${p}</li>`).join("")}
      </ul>
    </div>
  `;
  const sidebar = document.createElement("div");
  sidebar.className = "hz-detail-sidebar";
  const cardContato = document.createElement("article");
  cardContato.className = "hz-card";
  cardContato.innerHTML = `
    <h3 class="hz-card-title">Simular contratação</h3>
    <p class="hz-card-meta">
      Formulário fictício para ilustrar o fluxo de interesse neste serviço.
    </p>
    <form class="hz-form" id="formInteresseServico">
      <div class="hz-field">
        <label for="instituicaoServico">Instituição</label>
        <input id="instituicaoServico" required />
      </div>
      <div class="hz-field">
        <label for="contatoServico">Contato</label>
        <input id="contatoServico" required />
      </div>
      <button type="submit" class="hz-button-primary">Registrar interesse</button>
      <div class="hz-form-success" id="feedbackServico" style="display:none">
        Interesse registrado localmente. Nenhum dado foi enviado para servidores.
      </div>
    </form>
  `;
  const form = cardContato.querySelector("#formInteresseServico");
  const feedback = cardContato.querySelector("#feedbackServico");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    feedback.style.display = "block";
    setTimeout(() => {
      feedback.style.display = "none";
    }, 2600);
  });
  const cardBack = document.createElement("article");
  cardBack.className = "hz-card hz-card-muted";
  cardBack.innerHTML = `
    <h3 class="hz-card-title">Explorar outros serviços</h3>
    <p class="hz-card-meta">Você pode alternar entre serviços sem perder o contexto da reunião.</p>
    <div class="hz-card-footer">
      <span class="hz-card-footer-meta">Demonstração 100% local, sem integração externa.</span>
      <button type="button" class="hz-button-ghost" id="backServicosBtn">
        Voltar para lista
        <span>→</span>
      </button>
    </div>
  `;
  cardBack.querySelector("#backServicosBtn").addEventListener("click", () => navigate("servicos"));
  sidebar.appendChild(cardContato);
  sidebar.appendChild(cardBack);
  layout.appendChild(main);
  layout.appendChild(sidebar);
  page.appendChild(header);
  page.appendChild(layout);
  app.appendChild(page);
}

function renderArtigos(app) {
  app.innerHTML = "";
  const page = document.createElement("div");
  page.className = "hz-page";
  const header = document.createElement("div");
  header.className = "hz-page-header";
  header.innerHTML = `
    <div>
      <h1 class="hz-page-title">Artigos e publicações</h1>
      <p class="hz-page-subtitle">
        Conteúdo de referência para apoiar conselhos, mantenedoras e equipes técnicas em decisões estruturais.
      </p>
    </div>
    <div class="hz-kpi-chip">Blog curado · Conteúdos demonstrativos</div>
  `;
  const grid = document.createElement("div");
  grid.className = "hz-grid-3";
  mockData.artigos.forEach((artigo) => {
    const card = document.createElement("article");
    card.className = "hz-card";
    card.innerHTML = `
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
        <button type="button" class="hz-button-ghost" data-artigo="${artigo.id}">
          Ler artigo
          <span>→</span>
        </button>
      </div>
    `;
    card.querySelector("button[data-artigo]").addEventListener("click", () => {
      navigate("artigos", { id: artigo.id });
    });
    grid.appendChild(card);
  });
  page.appendChild(header);
  page.appendChild(grid);
  app.appendChild(page);
}

function renderArtigoDetalhe(app, id) {
  const artigo = mockData.artigos.find((a) => a.id === id);
  if (!artigo) {
    navigate("artigos");
    return;
  }
  app.innerHTML = "";
  const page = document.createElement("div");
  page.className = "hz-page";
  const header = document.createElement("div");
  header.className = "hz-page-header";
  header.innerHTML = `
    <div>
      <h1 class="hz-page-title">${artigo.titulo}</h1>
      <p class="hz-page-subtitle">${artigo.resumo}</p>
    </div>
    <div class="hz-kpi-chip">${artigo.categoria}</div>
  `;
  const layout = document.createElement("div");
  layout.className = "hz-detail-layout";
  const main = document.createElement("div");
  main.className = "hz-detail-main";
  main.innerHTML = `
    <div class="hz-meta-row">
      <span class="hz-meta-pill">Leitura estimada: ${artigo.leituraMin} min</span>
      <span class="hz-meta-pill">Conteúdo demonstrativo</span>
    </div>
    <div class="hz-detail-body">
      <p>
        Este texto não representa um artigo real, mas sim o espaço onde conteúdos de referência da HERZ poderão 
        ser organizados por tema, público e nível de maturidade digital da instituição.
      </p>
      <p>
        Durante a apresentação, você pode utilizar este módulo para discutir exemplos de indicadores, casos
        de sucesso e aprendizados de projetos de engenharia e tecnologia educacional.
      </p>
      <p>
        O objetivo é demonstrar que a plataforma tem espaço dedicado para conhecimento, não apenas para
        produtos e serviços, reforçando a HERZ como parceira de longo prazo.
      </p>
    </div>
  `;
  const sidebar = document.createElement("div");
  sidebar.className = "hz-detail-sidebar";
  const cardGuia = document.createElement("article");
  cardGuia.className = "hz-card";
  cardGuia.innerHTML = `
    <h3 class="hz-card-title">Conectar com o guia educacional</h3>
    <p class="hz-card-meta">
      Este artigo poderia integrar trilhas de conteúdo por persona (TI, mantenedor, coordenação pedagógica, etc.).
    </p>
    <div class="hz-card-footer">
      <span class="hz-card-footer-meta">Demonstração de curadoria de conteúdo.</span>
      <button type="button" class="hz-button-ghost" id="goToGuideFromArticle">
        Ver guia educacional
        <span>→</span>
      </button>
    </div>
  `;
  cardGuia.querySelector("#goToGuideFromArticle").addEventListener("click", () => navigate("guia"));
  const cardBack = document.createElement("article");
  cardBack.className = "hz-card hz-card-muted";
  cardBack.innerHTML = `
    <h3 class="hz-card-title">Voltar para listagem</h3>
    <p class="hz-card-meta">Retorne à lista de artigos para escolher outro conteúdo de apoio.</p>
    <div class="hz-card-footer">
      <span class="hz-card-footer-meta">Ambiente totalmente local, sem envio de dados.</span>
      <button type="button" class="hz-button-ghost" id="backArtigosBtn">
        Ver todos os artigos
        <span>→</span>
      </button>
    </div>
  `;
  cardBack.querySelector("#backArtigosBtn").addEventListener("click", () => navigate("artigos"));
  sidebar.appendChild(cardGuia);
  sidebar.appendChild(cardBack);
  layout.appendChild(main);
  layout.appendChild(sidebar);
  page.appendChild(header);
  page.appendChild(layout);
  app.appendChild(page);
}

function renderEventos(app) {
  const evento = mockData.eventos[0];
  app.innerHTML = "";
  const page = document.createElement("div");
  page.className = "hz-page";
  const header = document.createElement("div");
  header.className = "hz-page-header";
  header.innerHTML = `
    <div>
      <h1 class="hz-page-title">${evento.nome}</h1>
      <p class="hz-page-subtitle">${evento.resumo}</p>
    </div>
    <div class="hz-kpi-chip">Expo · Evento demonstrativo</div>
  `;
  const layout = document.createElement("div");
  layout.className = "hz-two-column";
  const main = document.createElement("div");
  main.className = "hz-profile-card";
  main.innerHTML = `
    <h2 class="hz-card-title">Apresentação do evento</h2>
    <p class="hz-card-meta">
      Data: <strong>${evento.data}</strong><br />
      Local: ${evento.local}
    </p>
    <p class="hz-card-meta" style="margin-top:.7rem">
      Público: ${evento.publicoAlvo}
    </p>
    <p class="hz-card-meta" style="margin-top:.7rem">
      Nesta plataforma, a HERZ poderá concentrar inscrições, agenda, expositores e espaços de demonstração de
      soluções em um único lugar, conectando o evento à jornada de relacionamento com cada instituição.
    </p>
  `;
  const sidebar = document.createElement("div");
  sidebar.className = "hz-profile-card";
  sidebar.innerHTML = `
    <h3 class="hz-card-title">Pré-inscrição no evento</h3>
    <p class="hz-card-meta">
      Formulário fictício para demonstração. Nenhuma informação será enviada para servidores.
    </p>
    <form class="hz-form" id="eventoForm">
      <div class="hz-field">
        <label for="nomeEvento">Nome completo</label>
        <input id="nomeEvento" required />
      </div>
      <div class="hz-field">
        <label for="instituicaoEvento">Instituição</label>
        <input id="instituicaoEvento" required />
      </div>
      <div class="hz-field">
        <label for="emailEvento">E-mail corporativo</label>
        <input id="emailEvento" type="email" required />
      </div>
      <button type="submit" class="hz-button-primary">Registrar pré-inscrição</button>
      <div class="hz-form-success" id="eventoFeedback" style="display:none">
        Pré-inscrição registrada localmente. Use este momento para discutir o fluxo desejado.
      </div>
    </form>
  `;
  const form = sidebar.querySelector("#eventoForm");
  const feedback = sidebar.querySelector("#eventoFeedback");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    feedback.style.display = "block";
    setTimeout(() => {
      feedback.style.display = "none";
    }, 2600);
  });
  layout.appendChild(main);
  layout.appendChild(sidebar);
  page.appendChild(header);
  page.appendChild(layout);
  app.appendChild(page);
}

function renderConsultoria(app) {
  app.innerHTML = "";
  const page = document.createElement("div");
  page.className = "hz-page";
  const header = document.createElement("div");
  header.className = "hz-page-header";
  header.innerHTML = `
    <div>
      <h1 class="hz-page-title">Consultoria executiva HERZ</h1>
      <p class="hz-page-subtitle">
        Uma jornada de decisão para alinhar infraestrutura, tecnologia e visão acadêmica em um mesmo blueprint.
      </p>
    </div>
    <div class="hz-kpi-chip">Jornadas de diagnóstico · Roadmaps</div>
  `;
  const layout = document.createElement("div");
  layout.className = "hz-two-column";
  const main = document.createElement("div");
  main.className = "hz-profile-card";
  main.innerHTML = `
    <h2 class="hz-card-title">Descrição da consultoria</h2>
    <p class="hz-card-meta">
      A consultoria HERZ combina análise técnica, dados de uso e cenários financeiros para apoiar decisões
      de médio e longo prazo em instituições de ensino.
    </p>
    <ul class="hz-footer-list" style="margin-top:.7rem">
      <li>Diagnóstico de infraestrutura física e lógica</li>
      <li>Mapeamento de plataformas digitais e integrações</li>
      <li>Análise de riscos, redundância e segurança</li>
      <li>Roadmap de investimentos por horizonte de tempo</li>
      <li>Conexão com indicadores pedagógicos e de experiência</li>
    </ul>
  `;
  const sidebar = document.createElement("div");
  sidebar.className = "hz-profile-card";
  sidebar.innerHTML = `
    <h3 class="hz-card-title">Solicitar contato da consultoria</h3>
    <p class="hz-card-meta">
      Simulação de formulário de contato. Útil para conduzir a conversa na reunião.
    </p>
    <form class="hz-form" id="consultForm">
      <div class="hz-form-row hz-form-row-2">
        <div class="hz-field">
          <label for="consultNome">Nome</label>
          <input id="consultNome" required />
        </div>
        <div class="hz-field">
          <label for="consultCargo">Cargo</label>
          <input id="consultCargo" required />
        </div>
      </div>
      <div class="hz-field">
        <label for="consultInstituicao">Instituição</label>
        <input id="consultInstituicao" required />
      </div>
      <div class="hz-field">
        <label for="consultEscopo">Principal desafio atual</label>
        <textarea id="consultEscopo" required></textarea>
      </div>
      <button type="submit" class="hz-button-primary">Simular envio</button>
      <div class="hz-form-success" id="consultFeedback" style="display:none">
        Solicitação registrada apenas neste navegador. Nenhum dado é transmitido.
      </div>
    </form>
  `;
  const form = sidebar.querySelector("#consultForm");
  const feedback = sidebar.querySelector("#consultFeedback");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    feedback.style.display = "block";
    setTimeout(() => {
      feedback.style.display = "none";
    }, 2600);
  });
  layout.appendChild(main);
  layout.appendChild(sidebar);
  page.appendChild(header);
  page.appendChild(layout);
  app.appendChild(page);
}

function renderAreaUsuario(app) {
  app.innerHTML = "";
  const user = getCurrentUser();
  const page = document.createElement("div");
  page.className = "hz-page";
  const header = document.createElement("div");
  header.className = "hz-page-header";
  header.innerHTML = `
    <div>
      <h1 class="hz-page-title">Área do usuário</h1>
      <p class="hz-page-subtitle">
        Simulação de autenticação simples, com sessão armazenada em cookies do navegador.
      </p>
    </div>
    <div class="hz-kpi-chip">${user ? "Sessão ativa" : "Sessão não iniciada"}</div>
  `;
  const layout = document.createElement("div");
  layout.className = "hz-two-column";
  const perfilCard = document.createElement("div");
  perfilCard.className = "hz-profile-card";
  if (user) {
    perfilCard.innerHTML = `
      <div class="hz-profile-header">
        <div class="hz-avatar-lg">${user.nome
          .split(" ")
          .filter(Boolean)
          .map((s) => s[0])
          .join("")
          .slice(0, 2)
          .toUpperCase()}</div>
        <div>
          <div class="hz-profile-name">${user.nome}</div>
          <div class="hz-profile-meta">${user.cargo || "Perfil demonstrativo"}</div>
        </div>
      </div>
      <p class="hz-profile-meta">
        Esta sessão está armazenada em um cookie local do navegador e será mantida enquanto não for encerrada.
      </p>
      <button type="button" class="hz-button-ghost" id="logoutBtn">
        Encerrar sessão simulada
      </button>
    `;
    perfilCard.querySelector("#logoutBtn").addEventListener("click", () => {
      clearUserCookie();
      updateUserButton();
      renderAreaUsuario(app);
    });
  } else {
    perfilCard.innerHTML = `
      <h2 class="hz-card-title">Simular login</h2>
      <p class="hz-card-meta">
        Este formulário cria uma sessão fictícia armazenada em cookies, apenas para fins de demonstração.
      </p>
      <form class="hz-form" id="loginForm">
        <div class="hz-field">
          <label for="loginNome">Nome</label>
          <input id="loginNome" required />
        </div>
        <div class="hz-field">
          <label for="loginInstituicao">Instituição</label>
          <input id="loginInstituicao" required />
        </div>
        <button type="submit" class="hz-button-primary">Iniciar sessão simulada</button>
        <div class="hz-form-success" id="loginFeedback" style="display:none">
          Sessão criada neste navegador. O avatar no topo será atualizado.
        </div>
      </form>
    `;
    const form = perfilCard.querySelector("#loginForm");
    const feedback = perfilCard.querySelector("#loginFeedback");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = document.getElementById("loginNome").value;
      const instituicao = document.getElementById("loginInstituicao").value;
      const demoUser = {
        nome,
        instituicao,
        cargo: "Gestor educacional (demo)",
      };
      setUserCookie(demoUser);
      updateUserButton();
      feedback.style.display = "block";
      setTimeout(() => {
        renderAreaUsuario(app);
      }, 800);
    });
  }

  const cartCard = document.createElement("div");
  cartCard.className = "hz-profile-card";
  const cart = getCart();
  const cartTotal = cart.reduce((sum, item) => sum + item.preco * item.qty, 0);
  cartCard.innerHTML = `
    <h3 class="hz-card-title">Carrinho salvo neste navegador</h3>
    <p class="hz-profile-meta">
      O carrinho utiliza <strong>localStorage</strong> para manter os itens enquanto você navega na plataforma.
    </p>
    <div class="hz-cart-list" id="userCartList">
      ${
        cart.length === 0
          ? '<p class="hz-profile-meta">Nenhum item no carrinho no momento.</p>'
          : ""
      }
    </div>
    <p class="hz-profile-meta" style="margin-top:.9rem">
      Total estimado: <strong>${formatCurrency(cartTotal)}</strong>
    </p>
    <button type="button" class="hz-button-ghost" id="goToCartFromUser">
      Ver carrinho detalhado
      <span>→</span>
    </button>
  `;
  const list = cartCard.querySelector("#userCartList");
  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "hz-cart-item";
    row.innerHTML = `
      <div class="hz-cart-item-main">
        <span class="hz-cart-item-title">${item.nome}</span>
        <span class="hz-cart-qty">Qtd: ${item.qty}</span>
      </div>
      <div class="hz-cart-actions">
        <span class="hz-price-tag">${formatCurrency(item.preco * item.qty)}</span>
      </div>
    `;
    list.appendChild(row);
  });
  cartCard.querySelector("#goToCartFromUser").addEventListener("click", () => navigate("carrinho"));

  layout.appendChild(perfilCard);
  layout.appendChild(cartCard);
  page.appendChild(header);
  page.appendChild(layout);
  app.appendChild(page);
}

function renderCarrinho(app) {
  app.innerHTML = "";
  const cart = getCart();
  const page = document.createElement("div");
  page.className = "hz-page";
  const header = document.createElement("div");
  header.className = "hz-page-header";
  header.innerHTML = `
    <div>
      <h1 class="hz-page-title">Carrinho</h1>
      <p class="hz-page-subtitle">
        Simulação de fluxo de compra B2B, sem integração com meios de pagamento ou backend.
      </p>
    </div>
    <div class="hz-kpi-chip">${cart.length} item(s) no carrinho</div>
  `;
  const layout = document.createElement("div");
  layout.className = "hz-two-column";
  const listaCard = document.createElement("div");
  listaCard.className = "hz-profile-card";
  const list = document.createElement("div");
  list.className = "hz-cart-list";
  if (cart.length === 0) {
    list.innerHTML = `<p class="hz-profile-meta">Nenhum item no carrinho. Use a página de produtos para adicionar itens.</p>`;
  } else {
    cart.forEach((item) => {
      const row = document.createElement("div");
      row.className = "hz-cart-item";
      row.innerHTML = `
        <div class="hz-cart-item-main">
          <span class="hz-cart-item-title">${item.nome}</span>
          <span class="hz-cart-qty">Qtd: ${item.qty}</span>
        </div>
        <div class="hz-cart-actions">
          <span class="hz-price-tag">${formatCurrency(item.preco * item.qty)}</span>
          <button type="button" class="hz-link-inline" data-remove="${item.id}">
            Remover
          </button>
        </div>
      `;
      row.querySelector("button[data-remove]").addEventListener("click", () => {
        removeFromCart(item.id);
        renderCarrinho(app);
      });
      list.appendChild(row);
    });
  }
  listaCard.appendChild(list);

  const resumoCard = document.createElement("div");
  resumoCard.className = "hz-profile-card";
  const total = cart.reduce((sum, item) => sum + item.preco * item.qty, 0);
  resumoCard.innerHTML = `
    <h3 class="hz-card-title">Resumo do carrinho</h3>
    <p class="hz-profile-meta">
      Os valores são fictícios e servem apenas para ilustrar a composição de um projeto ou contrato.
    </p>
    <p class="hz-profile-meta" style="margin-top:.8rem">
      Total estimado: <strong>${formatCurrency(total)}</strong>
    </p>
    <div class="hz-alert hz-alert-warning" style="margin-top:.8rem">
      Nenhuma ação financeira é realizada neste ambiente. Trata-se apenas de um protótipo para apresentação.
    </div>
    <button type="button" class="hz-button-primary" id="simularCheckout">
      Simular envio de proposta
    </button>
    <div class="hz-form-success" id="checkoutFeedback" style="display:none;margin-top:.7rem">
      Proposta simulada gerada localmente. Use este momento para discutir próximos passos desejados na plataforma.
    </div>
  `;
  resumoCard.querySelector("#simularCheckout").addEventListener("click", () => {
    const fb = resumoCard.querySelector("#checkoutFeedback");
    fb.style.display = "block";
    setTimeout(() => {
      fb.style.display = "none";
    }, 2600);
  });

  layout.appendChild(listaCard);
  layout.appendChild(resumoCard);
  page.appendChild(header);
  page.appendChild(layout);
  app.appendChild(page);
}

function renderGuiaEducacional(app) {
  app.innerHTML = "";
  const page = document.createElement("div");
  page.className = "hz-page";
  const header = document.createElement("div");
  header.className = "hz-page-header";
  header.innerHTML = `
    <div>
      <h1 class="hz-page-title">Guia educacional HERZ</h1>
      <p class="hz-page-subtitle">
        Uma visão de trilhas para apoiar gestores em decisões estruturais de tecnologia e ambientes de aprendizagem.
      </p>
    </div>
    <div class="hz-kpi-chip">Protótipo de navegação por trilhas</div>
  `;
  const grid = document.createElement("div");
  grid.className = "hz-grid-3";
  const trilhas = [
    {
      titulo: "Maturidade digital inicial",
      publico: "Redes públicas em início de jornada digital",
      foco: "Diagnóstico, conectividade básica e priorização de investimentos.",
    },
    {
      titulo: "Escala de plataformas educacionais",
      publico: "Escolas e redes com LMS consolidado",
      foco: "Integração de dados, monitoramento e experiência do usuário.",
    },
    {
      titulo: "Ambientes inovadores e labs makers",
      publico: "Escolas inovadoras e hubs de tecnologia",
      foco: "Espaços criativos, cultura maker e projetos STEAM.",
    },
  ];
  trilhas.forEach((t) => {
    const card = document.createElement("article");
    card.className = "hz-card";
    card.innerHTML = `
      <div class="hz-card-header">
        <div>
          <h3 class="hz-card-title">${t.titulo}</h3>
          <p class="hz-card-meta">${t.publico}</p>
        </div>
        <span class="hz-badge-outline">Trilha</span>
      </div>
      <p class="hz-card-meta">${t.foco}</p>
      <div class="hz-card-footer">
        <span class="hz-card-footer-meta">Conecte artigos, produtos e serviços a cada jornada.</span>
        <button type="button" class="hz-button-ghost">
          Explorar (demo)
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
  page.appendChild(header);
  page.appendChild(grid);
  app.appendChild(page);
}

function renderContato(app) {
  app.innerHTML = "";
  const page = document.createElement("div");
  page.className = "hz-page";
  const header = document.createElement("div");
  header.className = "hz-page-header";
  header.innerHTML = `
    <div>
      <h1 class="hz-page-title">Contato corporativo</h1>
      <p class="hz-page-subtitle">
        Utilize este espaço para simular o fluxo de atendimento entre a HERZ e sua instituição.
      </p>
    </div>
    <div class="hz-kpi-chip">Atendimento B2B</div>
  `;
  const layout = document.createElement("div");
  layout.className = "hz-two-column";
  const formCard = document.createElement("div");
  formCard.className = "hz-profile-card";
  formCard.innerHTML = `
    <h2 class="hz-card-title">Formulário de contato</h2>
    <form class="hz-form" id="contatoForm">
      <div class="hz-form-row hz-form-row-2">
        <div class="hz-field">
          <label for="contatoNome">Nome</label>
          <input id="contatoNome" required />
        </div>
        <div class="hz-field">
          <label for="contatoEmail">E-mail</label>
          <input id="contatoEmail" type="email" required />
        </div>
      </div>
      <div class="hz-field">
        <label for="contatoInstituicao">Instituição</label>
        <input id="contatoInstituicao" required />
      </div>
      <div class="hz-field">
        <label for="contatoMensagem">Mensagem</label>
        <textarea id="contatoMensagem" required></textarea>
      </div>
      <button type="submit" class="hz-button-primary">Simular envio</button>
      <div class="hz-form-success" id="contatoFeedback" style="display:none">
        Mensagem registrada apenas localmente. Nenhum dado deixou este dispositivo.
      </div>
    </form>
  `;
  const infoCard = document.createElement("div");
  infoCard.className = "hz-profile-card";
  infoCard.innerHTML = `
    <h3 class="hz-card-title">Informações da empresa (demo)</h3>
    <p class="hz-profile-meta">
      Endereço corporativo, canais de atendimento e dados fiscais podem ser apresentados aqui na versão final.
    </p>
    <p class="hz-profile-meta" style="margin-top:.7rem">
      E-mail: contato@herz-educacao.com.br<br />
      Atendimento: Seg a Sex, 9h às 18h
    </p>
    <div class="hz-map-placeholder" style="margin-top:1rem">
      <strong>Mapa e localização</strong><br />
      Espaço reservado para um mapa interativo ou imagem institucional na versão definitiva.
    </div>
  `;
  const form = formCard.querySelector("#contatoForm");
  const feedback = formCard.querySelector("#contatoFeedback");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    feedback.style.display = "block";
    setTimeout(() => {
      feedback.style.display = "none";
    }, 2600);
  });
  layout.appendChild(formCard);
  layout.appendChild(infoCard);
  page.appendChild(header);
  page.appendChild(layout);
  app.appendChild(page);
}

function renderBusca(app, query) {
  app.innerHTML = "";
  const page = document.createElement("div");
  page.className = "hz-page";
  const header = document.createElement("div");
  header.className = "hz-page-header";
  header.innerHTML = `
    <div>
      <h1 class="hz-page-title">Resultados da busca</h1>
      <p class="hz-page-subtitle">
        Termo pesquisado: <strong>${query || "—"}</strong>. Resultados simulados em produtos, serviços e artigos.
      </p>
    </div>
    <div class="hz-kpi-chip">Busca demonstrativa</div>
  `;
  const all = [];
  const q = (query || "").toLowerCase();
  if (q) {
    mockData.produtos.forEach((p) => {
      if (p.nome.toLowerCase().includes(q) || p.categoria.toLowerCase().includes(q)) {
        all.push({ tipo: "Produto", ref: p });
      }
    });
    mockData.servicos.forEach((s) => {
      if (s.nome.toLowerCase().includes(q) || s.tipo.toLowerCase().includes(q)) {
        all.push({ tipo: "Serviço", ref: s });
      }
    });
    mockData.artigos.forEach((a) => {
      if (a.titulo.toLowerCase().includes(q) || a.categoria.toLowerCase().includes(q)) {
        all.push({ tipo: "Artigo", ref: a });
      }
    });
  }
  const grid = document.createElement("div");
  grid.className = "hz-grid-3";
  if (!q) {
    const card = document.createElement("article");
    card.className = "hz-card hz-card-muted";
    card.innerHTML = `
      <p class="hz-card-meta">
        Use o campo de busca no topo para procurar termos como “laboratório”, “segurança” ou “plataforma”.
      </p>
    `;
    grid.appendChild(card);
  } else if (all.length === 0) {
    const card = document.createElement("article");
    card.className = "hz-card hz-card-muted";
    card.innerHTML = `
      <p class="hz-card-meta">
        Nenhum resultado encontrado neste protótipo. Em produção, a busca seria conectada ao catálogo completo
        de dados da HERZ.
      </p>
    `;
    grid.appendChild(card);
  } else {
    all.forEach((item) => {
      const card = document.createElement("article");
      card.className = "hz-card";
      if (item.tipo === "Produto") {
        const p = item.ref;
        card.innerHTML = `
          <div class="hz-card-header">
            <div>
              <h3 class="hz-card-title">${p.nome}</h3>
              <p class="hz-card-meta">Produto · ${p.categoria}</p>
            </div>
          </div>
          <p class="hz-card-meta">${p.entrega}</p>
          <div class="hz-card-footer">
            <span class="hz-card-footer-meta">${formatCurrency(p.preco)}</span>
            <button type="button" class="hz-button-ghost" data-go="produto-${p.id}">
              Ver produto
            </button>
          </div>
        `;
        card.querySelector("button[data-go]").addEventListener("click", () => {
          navigate("produtos", { id: p.id });
        });
      } else if (item.tipo === "Serviço") {
        const s = item.ref;
        card.innerHTML = `
          <div class="hz-card-header">
            <div>
              <h3 class="hz-card-title">${s.nome}</h3>
              <p class="hz-card-meta">Serviço · ${s.tipo}</p>
            </div>
          </div>
          <p class="hz-card-meta">${s.resumo}</p>
          <div class="hz-card-footer">
            <span class="hz-card-footer-meta">${s.publico}</span>
            <button type="button" class="hz-button-ghost" data-go="servico-${s.id}">
              Ver serviço
            </button>
          </div>
        `;
        card.querySelector("button[data-go]").addEventListener("click", () => {
          navigate("servicos", { id: s.id });
        });
      } else {
        const a = item.ref;
        card.innerHTML = `
          <div class="hz-card-header">
            <div>
              <h3 class="hz-card-title">${a.titulo}</h3>
              <p class="hz-card-meta">Artigo · ${a.categoria}</p>
            </div>
          </div>
          <p class="hz-card-meta">${a.resumo}</p>
          <div class="hz-card-footer">
            <span class="hz-card-footer-meta">${a.leituraMin} min de leitura</span>
            <button type="button" class="hz-button-ghost" data-go="artigo-${a.id}">
              Ler artigo
            </button>
          </div>
        `;
        card.querySelector("button[data-go]").addEventListener("click", () => {
          navigate("artigos", { id: a.id });
        });
      }
      grid.appendChild(card);
    });
  }
  page.appendChild(header);
  page.appendChild(grid);
  app.appendChild(page);
}

function bootstrap() {
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());
  attachNavHandlers();
  updateCartBadge();
  updateUserButton();
  const hash = window.location.hash.replace("#", "");
  if (!hash || hash === "home") navigate("home");
  else if (hash.startsWith("produtos/")) {
    const id = hash.split("/")[1];
    navigate("produtos", { id });
  } else if (hash.startsWith("servicos/")) {
    const id = hash.split("/")[1];
    navigate("servicos", { id });
  } else if (hash.startsWith("artigos/")) {
    const id = hash.split("/")[1];
    navigate("artigos", { id });
  } else if (hash.startsWith("busca/")) {
    const query = decodeURIComponent(hash.split("/")[1] || "");
    navigate("busca", { query });
  } else {
    navigate(hash);
  }
}

window.addEventListener("hashchange", () => {
  const hash = window.location.hash.replace("#", "");
  if (!hash || hash === "home") navigate("home");
  else if (hash.startsWith("produtos/")) {
    const id = hash.split("/")[1];
    navigate("produtos", { id });
  } else if (hash.startsWith("servicos/")) {
    const id = hash.split("/")[1];
    navigate("servicos", { id });
  } else if (hash.startsWith("artigos/")) {
    const id = hash.split("/")[1];
    navigate("artigos", { id });
  } else if (hash.startsWith("busca/")) {
    const query = decodeURIComponent(hash.split("/")[1] || "");
    navigate("busca", { query });
  } else {
    navigate(hash);
  }
});

document.addEventListener("DOMContentLoaded", bootstrap);

