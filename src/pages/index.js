// Módulo que centraliza a definição das páginas da SPA.
// Cada função recebe o elemento raiz onde o conteúdo da página será renderizado.

import { dadosMock, formatarMoedaBR } from "../data/mockDados.js";
import {
  adicionarProdutoAoCarrinho,
  obterCarrinho,
  removerProdutoDoCarrinho,
  calcularTotalCarrinho,
} from "../scripts/gerenciadorCarrinho.js";
import { obterUsuarioAtual, salvarUsuarioEmCookie, limparSessaoUsuario } from "../scripts/gerenciadorSessaoUsuario.js";
import { criarCartaoProduto } from "../components/ProductCard.js";
import { criarCartaoArtigo } from "../components/ArticleCard.js";
import { criarCartaoServico } from "../components/ServiceCard.js";

// Pequeno helper para cabeçalhos de seção reutilizáveis.
function criarCabecalhoSecao(titulo, subtitulo, textoAcao, callbackAcao) {
  const cabecalho = document.createElement("div");
  cabecalho.className = "hz-section-header";

  const esquerda = document.createElement("div");
  const tituloElemento = document.createElement("h2");
  tituloElemento.className = "hz-section-title";
  tituloElemento.textContent = titulo;
  esquerda.appendChild(tituloElemento);

  if (subtitulo) {
    const subtituloElemento = document.createElement("p");
    subtituloElemento.className = "hz-section-subtitle";
    subtituloElemento.textContent = subtitulo;
    esquerda.appendChild(subtituloElemento);
  }

  cabecalho.appendChild(esquerda);

  if (textoAcao && typeof callbackAcao === "function") {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "hz-section-link";
    botao.innerHTML = `${textoAcao} <span>→</span>`;
    botao.addEventListener("click", callbackAcao);
    cabecalho.appendChild(botao);
  }

  return cabecalho;
}

// HOME -----------------------------------------------------------------------

export function renderizarHome(elementoRaiz, navegar) {
  elementoRaiz.innerHTML = "";

  const pagina = document.createElement("div");
  pagina.className = "hz-page";

  const gradeHero = document.createElement("section");
  gradeHero.className = "hz-hero";

  const heroPrincipal = document.createElement("div");
  heroPrincipal.className = "hz-hero-card";
  heroPrincipal.innerHTML = `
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
      <button type="button" class="hz-button-primary" data-acao="consultoria">
        Explorar consultoria estratégica
        <span>→</span>
      </button>
      <button type="button" class="hz-button-secondary" data-acao="produtos">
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

  const botaoConsultoria = heroPrincipal.querySelector('button[data-acao="consultoria"]');
  const botaoProdutos = heroPrincipal.querySelector('button[data-acao="produtos"]');

  if (botaoConsultoria) botaoConsultoria.addEventListener("click", () => navegar("consultoria"));
  if (botaoProdutos) botaoProdutos.addEventListener("click", () => navegar("produtos"));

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

  gradeHero.appendChild(heroPrincipal);
  gradeHero.appendChild(heroOrbit);

  // Ofertas do dia
  const secaoOfertas = document.createElement("section");
  secaoOfertas.className = "hz-section";
  secaoOfertas.appendChild(
    criarCabecalhoSecao(
      "Ofertas do dia",
      "Soluções prontas para acelerar a transformação da sua instituição.",
      "Ver todos os produtos",
      () => navegar("produtos")
    )
  );

  const carrossel = document.createElement("div");
  carrossel.className = "hz-carousel";

  dadosMock.produtos
    .filter((produto) => produto.destaque)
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
            <span class="hz-price-tag">${formatarMoedaBR(produto.preco)}</span><br />
            <span>${produto.categoria}</span>
          </div>
          <div>
            <button type="button" class="hz-button-ghost" data-id="${produto.id}">
              Adicionar ao carrinho
            </button>
          </div>
        </div>
      `;

      const botao = item.querySelector("button");
      if (botao) {
        botao.addEventListener("click", () => {
          adicionarProdutoAoCarrinho(produto);
        });
      }

      carrossel.appendChild(item);
    });

  secaoOfertas.appendChild(carrossel);

  // Artigos em destaque
  const secaoArtigos = document.createElement("section");
  secaoArtigos.className = "hz-section";
  secaoArtigos.appendChild(
    criarCabecalhoSecao(
      "Artigos e insights",
      "Conteúdo curado para apoiar decisões de engenharia e gestão educacional.",
      "Ver todos os artigos",
      () => navegar("artigos")
    )
  );

  const gradeArtigos = document.createElement("div");
  gradeArtigos.className = "hz-grid-3";

  dadosMock.artigos
    .filter((artigo) => artigo.destaque)
    .forEach((artigo) => {
      const cartao = criarCartaoArtigo(artigo, {
        aoLerArtigo: (artigoSelecionado) => navegar("artigos", { id: artigoSelecionado.id }),
      });
      gradeArtigos.appendChild(cartao);
    });

  secaoArtigos.appendChild(gradeArtigos);

  // Eventos
  const secaoEventos = document.createElement("section");
  secaoEventos.className = "hz-section";
  secaoEventos.appendChild(
    criarCabecalhoSecao(
      "Expo & eventos",
      "Conecte-se a executivos e especialistas em engenharia e educação.",
      "Ver detalhes do evento",
      () => navegar("eventos")
    )
  );

  const evento = dadosMock.eventos[0];
  const cartaoEvento = document.createElement("article");
  cartaoEvento.className = "hz-card hz-card-muted";
  cartaoEvento.innerHTML = `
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

  secaoEventos.appendChild(cartaoEvento);

  // Serviços
  const secaoServicos = document.createElement("section");
  secaoServicos.className = "hz-section";
  secaoServicos.appendChild(
    criarCabecalhoSecao(
      "Serviços especializados",
      "Portfólio integrado para TI, infraestrutura e tecnologia educacional.",
      "Explorar serviços",
      () => navegar("servicos")
    )
  );

  const gradeServicos = document.createElement("div");
  gradeServicos.className = "hz-grid-4";

  dadosMock.servicos.forEach((servico) => {
    const cartao = criarCartaoServico(servico, {
      aoVerDetalhes: (servicoSelecionado) => navegar("servicos", { id: servicoSelecionado.id }),
    });
    gradeServicos.appendChild(cartao);
  });

  secaoServicos.appendChild(gradeServicos);

  // Sobre / depoimentos
  const secaoSobre = document.createElement("section");
  secaoSobre.className = "hz-section";
  secaoSobre.appendChild(
    criarCabecalhoSecao(
      "Sobre a HERZ",
      "Engenharia, dados e experiência acadêmica em um mesmo portfólio.",
      "Ver visão institucional",
      () => navegar("institucional")
    )
  );

  const gradeSobre = document.createElement("div");
  gradeSobre.className = "hz-testimonials";

  const cartaoSobre = document.createElement("article");
  cartaoSobre.className = "hz-card";
  cartaoSobre.innerHTML = `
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

  const cartaoDepoimentos = document.createElement("article");
  cartaoDepoimentos.className = "hz-card hz-card-muted";
  cartaoDepoimentos.innerHTML = `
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

  gradeSobre.appendChild(cartaoSobre);
  gradeSobre.appendChild(cartaoDepoimentos);
  secaoSobre.appendChild(gradeSobre);

  // Consultoria CTA
  const secaoConsultoria = document.createElement("section");
  secaoConsultoria.className = "hz-section";
  secaoConsultoria.appendChild(
    criarCabecalhoSecao(
      "Consultoria executiva HERZ",
      "Um blueprint sob medida para a realidade da sua instituição.",
      "Ver jornada de consultoria",
      () => navegar("consultoria")
    )
  );

  const cartaoConsultoria = document.createElement("article");
  cartaoConsultoria.className = "hz-card hz-card-muted";
  cartaoConsultoria.innerHTML = `
    <p class="hz-card-meta">
      Estruturamos jornadas de consultoria que conectam diagnóstico técnico, análise de risco, projeções de 
      investimento e impactos acadêmicos. Nosso objetivo é apoiar decisões estratégicas com clareza, dados
      e cenários comparativos.
    </p>
    <div class="hz-card-footer">
      <span class="hz-card-footer-meta">
        Roteiros específicos para redes públicas, grupos privados, universidades e hubs de inovação.
      </span>
      <button type="button" class="hz-button-primary" data-acao="abrir-consultoria">
        Agendar conversa executiva
        <span>→</span>
      </button>
    </div>
  `;

  const botaoConsultoriaHome = cartaoConsultoria.querySelector('button[data-acao="abrir-consultoria"]');
  if (botaoConsultoriaHome) {
    botaoConsultoriaHome.addEventListener("click", () => navegar("consultoria"));
  }

  secaoConsultoria.appendChild(cartaoConsultoria);

  pagina.appendChild(gradeHero);
  pagina.appendChild(secaoOfertas);
  pagina.appendChild(secaoArtigos);
  pagina.appendChild(secaoEventos);
  pagina.appendChild(secaoServicos);
  pagina.appendChild(secaoSobre);
  pagina.appendChild(secaoConsultoria);

  elementoRaiz.appendChild(pagina);
}

// INSTITUCIONAL --------------------------------------------------------------

export function renderizarInstitucional(elementoRaiz, navegar) {
  elementoRaiz.innerHTML = "";

  const pagina = document.createElement("div");
  pagina.className = "hz-page";

  const cabecalho = document.createElement("div");
  cabecalho.className = "hz-page-header";
  cabecalho.innerHTML = `
    <div>
      <h1 class="hz-page-title">HERZ Engenharia e Soluções Educacionais</h1>
      <p class="hz-page-subtitle">
        Uma visão de plataforma única para integrar engenharia, TI e ambientes de aprendizagem ao planejamento
        estratégico da instituição.
      </p>
    </div>
    <div class="hz-kpi-chip">Plataforma corporativa · B2B · Educação</div>
  `;

  const layout = document.createElement("div");
  layout.className = "hz-detail-layout";

  const corpo = document.createElement("div");
  corpo.className = "hz-detail-main";
  corpo.innerHTML = `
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

  const barraLateral = document.createElement("div");
  barraLateral.className = "hz-detail-sidebar";

  const cartaoEixos = document.createElement("article");
  cartaoEixos.className = "hz-card";
  cartaoEixos.innerHTML = `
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

  const cartaoGuia = document.createElement("article");
  cartaoGuia.className = "hz-card hz-card-muted";
  cartaoGuia.innerHTML = `
    <h3 class="hz-card-title">Guia educacional HERZ</h3>
    <p class="hz-card-meta">
      Um playbook para apoiar gestores na priorização de iniciativas de infraestrutura e tecnologia.
    </p>
    <div class="hz-card-footer">
      <span class="hz-card-footer-meta">Conteúdos organizados por tipo de instituição e maturidade digital.</span>
      <button type="button" class="hz-button-ghost" data-acao="abrir-guia">
        Acessar guia
        <span>→</span>
      </button>
    </div>
  `;

  const botaoGuia = cartaoGuia.querySelector('button[data-acao="abrir-guia"]');
  if (botaoGuia) botaoGuia.addEventListener("click", () => navegar("guia"));

  barraLateral.appendChild(cartaoEixos);
  barraLateral.appendChild(cartaoGuia);

  layout.appendChild(corpo);
  layout.appendChild(barraLateral);

  pagina.appendChild(cabecalho);
  pagina.appendChild(layout);
  elementoRaiz.appendChild(pagina);
}

// PRODUTOS -------------------------------------------------------------------

export function renderizarProdutos(elementoRaiz, navegar) {
  elementoRaiz.innerHTML = "";

  const pagina = document.createElement("div");
  pagina.className = "hz-page";

  const cabecalho = document.createElement("div");
  cabecalho.className = "hz-page-header";
  cabecalho.innerHTML = `
    <div>
      <h1 class="hz-page-title">Portfólio de produtos</h1>
      <p class="hz-page-subtitle">
        Kits tecnológicos, plataformas digitais e soluções de infraestrutura para ambientes educacionais.
      </p>
    </div>
    <div class="hz-kpi-chip">Carrinho simulado · Sem backend</div>
  `;

  const barraFerramentas = document.createElement("div");
  barraFerramentas.className = "hz-toolbar";

  const containerChips = document.createElement("div");
  containerChips.className = "hz-chips";

  const categorias = ["Todos", ...Array.from(new Set(dadosMock.produtos.map((p) => p.categoria)))];
  let filtroAtual = "Todos";

  categorias.forEach((categoria) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `hz-chip ${categoria === filtroAtual ? "hz-chip-active" : ""}`;
    chip.textContent = categoria;
    chip.addEventListener("click", () => {
      filtroAtual = categoria;
      atualizarLista();
    });
    containerChips.appendChild(chip);
  });

  barraFerramentas.appendChild(containerChips);

  const containerFiltros = document.createElement("div");
  containerFiltros.className = "hz-toolbar-filters";
  containerFiltros.innerHTML = `
    <select class="hz-select-sm" id="ordenacaoProdutos">
      <option value="relevancia">Ordenar por relevância</option>
      <option value="preco-asc">Menor investimento</option>
      <option value="preco-desc">Maior investimento</option>
    </select>
  `;

  barraFerramentas.appendChild(containerFiltros);

  const gradeProdutos = document.createElement("div");
  gradeProdutos.className = "hz-grid-3";

  function atualizarLista() {
    gradeProdutos.innerHTML = "";

    const seletorOrdenacao = document.getElementById("ordenacaoProdutos");
    const ordenacao = seletorOrdenacao ? seletorOrdenacao.value : "relevancia";

    containerChips.querySelectorAll(".hz-chip").forEach((chip) => {
      chip.classList.toggle("hz-chip-active", chip.textContent === filtroAtual);
    });

    let produtos = [...dadosMock.produtos];

    if (filtroAtual !== "Todos") {
      produtos = produtos.filter((p) => p.categoria === filtroAtual);
    }

    if (ordenacao === "preco-asc") {
      produtos.sort((a, b) => a.preco - b.preco);
    } else if (ordenacao === "preco-desc") {
      produtos.sort((a, b) => b.preco - a.preco);
    } else {
      produtos.sort((a, b) => Number(b.destaque) - Number(a.destaque));
    }

    produtos.forEach((produto) => {
      const cartao = criarCartaoProduto(produto, {
        aoVerDetalhes: (produtoSelecionado) => navegar("produtos", { id: produtoSelecionado.id }),
        aoAdicionarAoCarrinho: (produtoSelecionado) => adicionarProdutoAoCarrinho(produtoSelecionado),
      });

      gradeProdutos.appendChild(cartao);
    });
  }

  const seletorOrdenacao = containerFiltros.querySelector("#ordenacaoProdutos");
  if (seletorOrdenacao) {
    seletorOrdenacao.addEventListener("change", atualizarLista);
  }

  atualizarLista();

  pagina.appendChild(cabecalho);
  pagina.appendChild(barraFerramentas);
  pagina.appendChild(gradeProdutos);

  elementoRaiz.appendChild(pagina);
}

export function renderizarDetalheProduto(elementoRaiz, navegar, idProduto) {
  const produto = dadosMock.produtos.find((p) => p.id === idProduto);
  if (!produto) {
    renderizarProdutos(elementoRaiz, navegar);
    return;
  }

  elementoRaiz.innerHTML = "";

  const pagina = document.createElement("div");
  pagina.className = "hz-page";

  const cabecalho = document.createElement("div");
  cabecalho.className = "hz-page-header";
  cabecalho.innerHTML = `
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

  const corpo = document.createElement("div");
  corpo.className = "hz-detail-main";
  corpo.innerHTML = `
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

  const barraLateral = document.createElement("div");
  barraLateral.className = "hz-detail-sidebar";

  const cartaoInvestimento = document.createElement("article");
  cartaoInvestimento.className = "hz-card";
  cartaoInvestimento.innerHTML = `
    <h3 class="hz-card-title">Investimento estimado</h3>
    <p class="hz-card-meta">
      Valores fictícios apenas para fins de demonstração.
    </p>
    <p class="hz-card-meta" style="margin-top:.7rem">
      <span class="hz-price-tag">${formatarMoedaBR(produto.preco)}</span> · modelo de assinatura anual
    </p>
    <div class="hz-card-footer">
      <span class="hz-card-footer-meta">Carrinho simulado, sem integração com meios de pagamento.</span>
      <button type="button" class="hz-button-primary" data-acao="adicionar">
        Adicionar ao carrinho
      </button>
    </div>
  `;

  const botaoAdicionar = cartaoInvestimento.querySelector('button[data-acao="adicionar"]');
  if (botaoAdicionar) {
    botaoAdicionar.addEventListener("click", () => adicionarProdutoAoCarrinho(produto));
  }

  const cartaoRelacionados = document.createElement("article");
  cartaoRelacionados.className = "hz-card hz-card-muted";
  cartaoRelacionados.innerHTML = `
    <h3 class="hz-card-title">Soluções relacionadas</h3>
    <p class="hz-card-meta">
      Produtos que normalmente compõem o mesmo projeto em instituições parceiras.
    </p>
    <div class="hz-card-footer">
      <span class="hz-card-footer-meta">Explore o catálogo completo.</span>
      <button type="button" class="hz-button-ghost" data-acao="voltar">
        Voltar para produtos
        <span>→</span>
      </button>
    </div>
  `;

  const botaoVoltar = cartaoRelacionados.querySelector('button[data-acao="voltar"]');
  if (botaoVoltar) botaoVoltar.addEventListener("click", () => navegar("produtos"));

  barraLateral.appendChild(cartaoInvestimento);
  barraLateral.appendChild(cartaoRelacionados);

  layout.appendChild(corpo);
  layout.appendChild(barraLateral);

  pagina.appendChild(cabecalho);
  pagina.appendChild(layout);

  elementoRaiz.appendChild(pagina);
}

// SERVIÇOS -------------------------------------------------------------------

export function renderizarServicos(elementoRaiz, navegar) {
  elementoRaiz.innerHTML = "";

  const pagina = document.createElement("div");
  pagina.className = "hz-page";

  const cabecalho = document.createElement("div");
  cabecalho.className = "hz-page-header";
  cabecalho.innerHTML = `
    <div>
      <h1 class="hz-page-title">Serviços HERZ</h1>
      <p class="hz-page-subtitle">
        Serviços gerenciados que ligam engenharia, TI e operação acadêmica do dia a dia.
      </p>
    </div>
    <div class="hz-kpi-chip">Modelo B2B · Contratos corporativos</div>
  `;

  const gradeServicos = document.createElement("div");
  gradeServicos.className = "hz-grid-3";

  dadosMock.servicos.forEach((servico) => {
    const cartao = criarCartaoServico(servico, {
      aoVerDetalhes: (servicoSelecionado) => navegar("servicos", { id: servicoSelecionado.id }),
    });
    gradeServicos.appendChild(cartao);
  });

  pagina.appendChild(cabecalho);
  pagina.appendChild(gradeServicos);
  elementoRaiz.appendChild(pagina);
}

export function renderizarDetalheServico(elementoRaiz, navegar, idServico) {
  const servico = dadosMock.servicos.find((s) => s.id === idServico);
  if (!servico) {
    renderizarServicos(elementoRaiz, navegar);
    return;
  }

  elementoRaiz.innerHTML = "";

  const pagina = document.createElement("div");
  pagina.className = "hz-page";

  const cabecalho = document.createElement("div");
  cabecalho.className = "hz-page-header";
  cabecalho.innerHTML = `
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

  const corpo = document.createElement("div");
  corpo.className = "hz-detail-main";
  corpo.innerHTML = `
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
        ${servico.pilares.map((pilar) => `<li>${pilar}</li>`).join("")}
      </ul>
    </div>
  `;

  const barraLateral = document.createElement("div");
  barraLateral.className = "hz-detail-sidebar";

  const cartaoInteresse = document.createElement("article");
  cartaoInteresse.className = "hz-card";
  cartaoInteresse.innerHTML = `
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

  const formularioInteresse = cartaoInteresse.querySelector("#formInteresseServico");
  const feedbackInteresse = cartaoInteresse.querySelector("#feedbackServico");

  if (formularioInteresse && feedbackInteresse) {
    formularioInteresse.addEventListener("submit", (evento) => {
      evento.preventDefault();
      feedbackInteresse.style.display = "block";
      setTimeout(() => {
        feedbackInteresse.style.display = "none";
      }, 2600);
    });
  }

  const cartaoVoltar = document.createElement("article");
  cartaoVoltar.className = "hz-card hz-card-muted";
  cartaoVoltar.innerHTML = `
    <h3 class="hz-card-title">Explorar outros serviços</h3>
    <p class="hz-card-meta">Você pode alternar entre serviços sem perder o contexto da reunião.</p>
    <div class="hz-card-footer">
      <span class="hz-card-footer-meta">Demonstração 100% local, sem integração externa.</span>
      <button type="button" class="hz-button-ghost" data-acao="voltar">
        Voltar para lista
        <span>→</span>
      </button>
    </div>
  `;

  const botaoVoltar = cartaoVoltar.querySelector('button[data-acao="voltar"]');
  if (botaoVoltar) botaoVoltar.addEventListener("click", () => navegar("servicos"));

  barraLateral.appendChild(cartaoInteresse);
  barraLateral.appendChild(cartaoVoltar);

  layout.appendChild(corpo);
  layout.appendChild(barraLateral);

  pagina.appendChild(cabecalho);
  pagina.appendChild(layout);

  elementoRaiz.appendChild(pagina);
}

// ARTIGOS --------------------------------------------------------------------

export function renderizarArtigos(elementoRaiz, navegar) {
  elementoRaiz.innerHTML = "";

  const pagina = document.createElement("div");
  pagina.className = "hz-page";

  const cabecalho = document.createElement("div");
  cabecalho.className = "hz-page-header";
  cabecalho.innerHTML = `
    <div>
      <h1 class="hz-page-title">Artigos e publicações</h1>
      <p class="hz-page-subtitle">
        Conteúdo de referência para apoiar conselhos, mantenedoras e equipes técnicas em decisões estruturais.
      </p>
    </div>
    <div class="hz-kpi-chip">Blog curado · Conteúdos demonstrativos</div>
  `;

  const gradeArtigos = document.createElement("div");
  gradeArtigos.className = "hz-grid-3";

  dadosMock.artigos.forEach((artigo) => {
    const cartao = criarCartaoArtigo(artigo, {
      aoLerArtigo: (artigoSelecionado) => navegar("artigos", { id: artigoSelecionado.id }),
    });
    gradeArtigos.appendChild(cartao);
  });

  pagina.appendChild(cabecalho);
  pagina.appendChild(gradeArtigos);

  elementoRaiz.appendChild(pagina);
}

export function renderizarDetalheArtigo(elementoRaiz, navegar, idArtigo) {
  const artigo = dadosMock.artigos.find((a) => a.id === idArtigo);
  if (!artigo) {
    renderizarArtigos(elementoRaiz, navegar);
    return;
  }

  elementoRaiz.innerHTML = "";

  const pagina = document.createElement("div");
  pagina.className = "hz-page";

  const cabecalho = document.createElement("div");
  cabecalho.className = "hz-page-header";
  cabecalho.innerHTML = `
    <div>
      <h1 class="hz-page-title">${artigo.titulo}</h1>
      <p class="hz-page-subtitle">${artigo.resumo}</p>
    </div>
    <div class="hz-kpi-chip">${artigo.categoria}</div>
  `;

  const layout = document.createElement("div");
  layout.className = "hz-detail-layout";

  const corpo = document.createElement("div");
  corpo.className = "hz-detail-main";
  corpo.innerHTML = `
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

  const barraLateral = document.createElement("div");
  barraLateral.className = "hz-detail-sidebar";

  const cartaoGuia = document.createElement("article");
  cartaoGuia.className = "hz-card";
  cartaoGuia.innerHTML = `
    <h3 class="hz-card-title">Conectar com o guia educacional</h3>
    <p class="hz-card-meta">
      Este artigo poderia integrar trilhas de conteúdo por persona (TI, mantenedor, coordenação pedagógica, etc.).
    </p>
    <div class="hz-card-footer">
      <span class="hz-card-footer-meta">Demonstração de curadoria de conteúdo.</span>
      <button type="button" class="hz-button-ghost" data-acao="abrir-guia">
        Ver guia educacional
        <span>→</span>
      </button>
    </div>
  `;

  const botaoGuia = cartaoGuia.querySelector('button[data-acao="abrir-guia"]');
  if (botaoGuia) botaoGuia.addEventListener("click", () => navegar("guia"));

  const cartaoVoltar = document.createElement("article");
  cartaoVoltar.className = "hz-card hz-card-muted";
  cartaoVoltar.innerHTML = `
    <h3 class="hz-card-title">Voltar para listagem</h3>
    <p class="hz-card-meta">Retorne à lista de artigos para escolher outro conteúdo de apoio.</p>
    <div class="hz-card-footer">
      <span class="hz-card-footer-meta">Ambiente totalmente local, sem envio de dados.</span>
      <button type="button" class="hz-button-ghost" data-acao="voltar">
        Ver todos os artigos
        <span>→</span>
      </button>
    </div>
  `;

  const botaoVoltar = cartaoVoltar.querySelector('button[data-acao="voltar"]');
  if (botaoVoltar) botaoVoltar.addEventListener("click", () => navegar("artigos"));

  barraLateral.appendChild(cartaoGuia);
  barraLateral.appendChild(cartaoVoltar);

  layout.appendChild(corpo);
  layout.appendChild(barraLateral);

  pagina.appendChild(cabecalho);
  pagina.appendChild(layout);

  elementoRaiz.appendChild(pagina);
}

// EVENTOS / EXPO -------------------------------------------------------------

export function renderizarEventos(elementoRaiz) {
  const evento = dadosMock.eventos[0];

  elementoRaiz.innerHTML = "";

  const pagina = document.createElement("div");
  pagina.className = "hz-page";

  const cabecalho = document.createElement("div");
  cabecalho.className = "hz-page-header";
  cabecalho.innerHTML = `
    <div>
      <h1 class="hz-page-title">${evento.nome}</h1>
      <p class="hz-page-subtitle">${evento.resumo}</p>
    </div>
    <div class="hz-kpi-chip">Expo · Evento demonstrativo</div>
  `;

  const layout = document.createElement("div");
  layout.className = "hz-two-column";

  const corpo = document.createElement("div");
  corpo.className = "hz-profile-card";
  corpo.innerHTML = `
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

  const barraLateral = document.createElement("div");
  barraLateral.className = "hz-profile-card";
  barraLateral.innerHTML = `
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

  const formularioEvento = barraLateral.querySelector("#eventoForm");
  const feedbackEvento = barraLateral.querySelector("#eventoFeedback");

  if (formularioEvento && feedbackEvento) {
    formularioEvento.addEventListener("submit", (eventoSubmit) => {
      eventoSubmit.preventDefault();
      feedbackEvento.style.display = "block";
      setTimeout(() => {
        feedbackEvento.style.display = "none";
      }, 2600);
    });
  }

  layout.appendChild(corpo);
  layout.appendChild(barraLateral);

  pagina.appendChild(cabecalho);
  pagina.appendChild(layout);

  elementoRaiz.appendChild(pagina);
}

// CONSULTORIA ----------------------------------------------------------------

export function renderizarConsultoria(elementoRaiz) {
  elementoRaiz.innerHTML = "";

  const pagina = document.createElement("div");
  pagina.className = "hz-page";

  const cabecalho = document.createElement("div");
  cabecalho.className = "hz-page-header";
  cabecalho.innerHTML = `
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

  const corpo = document.createElement("div");
  corpo.className = "hz-profile-card";
  corpo.innerHTML = `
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

  const barraLateral = document.createElement("div");
  barraLateral.className = "hz-profile-card";
  barraLateral.innerHTML = `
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

  const formularioConsultoria = barraLateral.querySelector("#consultForm");
  const feedbackConsultoria = barraLateral.querySelector("#consultFeedback");

  if (formularioConsultoria && feedbackConsultoria) {
    formularioConsultoria.addEventListener("submit", (evento) => {
      evento.preventDefault();
      feedbackConsultoria.style.display = "block";
      setTimeout(() => {
        feedbackConsultoria.style.display = "none";
      }, 2600);
    });
  }

  layout.appendChild(corpo);
  layout.appendChild(barraLateral);

  pagina.appendChild(cabecalho);
  pagina.appendChild(layout);

  elementoRaiz.appendChild(pagina);
}

// ÁREA DO USUÁRIO ------------------------------------------------------------

export function renderizarAreaUsuario(elementoRaiz, navegar) {
  elementoRaiz.innerHTML = "";

  const usuario = obterUsuarioAtual();
  const carrinho = obterCarrinho();
  const totalCarrinho = calcularTotalCarrinho();

  const pagina = document.createElement("div");
  pagina.className = "hz-page";

  const cabecalho = document.createElement("div");
  cabecalho.className = "hz-page-header";
  cabecalho.innerHTML = `
    <div>
      <h1 class="hz-page-title">Área do usuário</h1>
      <p class="hz-page-subtitle">
        Simulação de autenticação simples, com sessão armazenada em cookies do navegador.
      </p>
    </div>
    <div class="hz-kpi-chip">${usuario ? "Sessão ativa" : "Sessão não iniciada"}</div>
  `;

  const layout = document.createElement("div");
  layout.className = "hz-two-column";

  const cartaoPerfil = document.createElement("div");
  cartaoPerfil.className = "hz-profile-card";

  if (usuario) {
    const iniciais = usuario.nome
      .split(" ")
      .filter(Boolean)
      .map((parte) => parte[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    cartaoPerfil.innerHTML = `
      <div class="hz-profile-header">
        <div class="hz-avatar-lg">${iniciais}</div>
        <div>
          <div class="hz-profile-name">${usuario.nome}</div>
          <div class="hz-profile-meta">${usuario.cargo || "Perfil demonstrativo"}</div>
        </div>
      </div>
      <p class="hz-profile-meta">
        Esta sessão está armazenada em um cookie local do navegador e será mantida enquanto não for encerrada.
      </p>
      <button type="button" class="hz-button-ghost" data-acao="logout">
        Encerrar sessão simulada
      </button>
    `;

    const botaoLogout = cartaoPerfil.querySelector('button[data-acao="logout"]');
    if (botaoLogout) {
      botaoLogout.addEventListener("click", () => {
        limparSessaoUsuario();
        renderizarAreaUsuario(elementoRaiz, navegar);
      });
    }
  } else {
    cartaoPerfil.innerHTML = `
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

    const formularioLogin = cartaoPerfil.querySelector("#loginForm");
    const feedbackLogin = cartaoPerfil.querySelector("#loginFeedback");

    if (formularioLogin && feedbackLogin) {
      formularioLogin.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const nome = document.getElementById("loginNome").value;
        const instituicao = document.getElementById("loginInstituicao").value;

        salvarUsuarioEmCookie({
          nome,
          instituicao,
          cargo: "Gestor educacional (demo)",
        });

        feedbackLogin.style.display = "block";
        setTimeout(() => {
          renderizarAreaUsuario(elementoRaiz, navegar);
        }, 800);
      });
    }
  }

  const cartaoCarrinho = document.createElement("div");
  cartaoCarrinho.className = "hz-profile-card";
  cartaoCarrinho.innerHTML = `
    <h3 class="hz-card-title">Carrinho salvo neste navegador</h3>
    <p class="hz-profile-meta">
      O carrinho utiliza <strong>localStorage</strong> para manter os itens enquanto você navega na plataforma.
    </p>
    <div class="hz-cart-list" id="listaCarrinhoUsuario">
      ${
        carrinho.length === 0
          ? '<p class="hz-profile-meta">Nenhum item no carrinho no momento.</p>'
          : ""
      }
    </div>
    <p class="hz-profile-meta" style="margin-top:.9rem">
      Total estimado: <strong>${formatarMoedaBR(totalCarrinho)}</strong>
    </p>
    <button type="button" class="hz-button-ghost" data-acao="ver-carrinho">
      Ver carrinho detalhado
      <span>→</span>
    </button>
  `;

  const listaCarrinho = cartaoCarrinho.querySelector("#listaCarrinhoUsuario");
  if (listaCarrinho) {
    carrinho.forEach((item) => {
      const linha = document.createElement("div");
      linha.className = "hz-cart-item";
      linha.innerHTML = `
        <div class="hz-cart-item-main">
          <span class="hz-cart-item-title">${item.nome}</span>
          <span class="hz-cart-qty">Qtd: ${item.quantidade}</span>
        </div>
        <div class="hz-cart-actions">
          <span class="hz-price-tag">${formatarMoedaBR(item.preco * item.quantidade)}</span>
        </div>
      `;
      listaCarrinho.appendChild(linha);
    });
  }

  const botaoVerCarrinho = cartaoCarrinho.querySelector('button[data-acao="ver-carrinho"]');
  if (botaoVerCarrinho) botaoVerCarrinho.addEventListener("click", () => navegar("carrinho"));

  layout.appendChild(cartaoPerfil);
  layout.appendChild(cartaoCarrinho);

  pagina.appendChild(cabecalho);
  pagina.appendChild(layout);

  elementoRaiz.appendChild(pagina);
}

// CARRINHO -------------------------------------------------------------------

export function renderizarCarrinho(elementoRaiz) {
  elementoRaiz.innerHTML = "";

  const carrinho = obterCarrinho();
  const total = calcularTotalCarrinho();

  const pagina = document.createElement("div");
  pagina.className = "hz-page";

  const cabecalho = document.createElement("div");
  cabecalho.className = "hz-page-header";
  cabecalho.innerHTML = `
    <div>
      <h1 class="hz-page-title">Carrinho</h1>
      <p class="hz-page-subtitle">
        Simulação de fluxo de compra B2B, sem integração com meios de pagamento ou backend.
      </p>
    </div>
    <div class="hz-kpi-chip">${carrinho.length} item(s) no carrinho</div>
  `;

  const layout = document.createElement("div");
  layout.className = "hz-two-column";

  const cartaoLista = document.createElement("div");
  cartaoLista.className = "hz-profile-card";

  const lista = document.createElement("div");
  lista.className = "hz-cart-list";

  if (carrinho.length === 0) {
    lista.innerHTML = `<p class="hz-profile-meta">Nenhum item no carrinho. Use a página de produtos para adicionar itens.</p>`;
  } else {
    carrinho.forEach((item) => {
      const linha = document.createElement("div");
      linha.className = "hz-cart-item";
      linha.innerHTML = `
        <div class="hz-cart-item-main">
          <span class="hz-cart-item-title">${item.nome}</span>
          <span class="hz-cart-qty">Qtd: ${item.quantidade}</span>
        </div>
        <div class="hz-cart-actions">
          <span class="hz-price-tag">${formatarMoedaBR(item.preco * item.quantidade)}</span>
          <button type="button" class="hz-link-inline" data-id="${item.id}">
            Remover
          </button>
        </div>
      `;

      const botaoRemover = linha.querySelector("button");
      if (botaoRemover) {
        botaoRemover.addEventListener("click", () => {
          removerProdutoDoCarrinho(item.id);
          renderizarCarrinho(elementoRaiz);
        });
      }

      lista.appendChild(linha);
    });
  }

  cartaoLista.appendChild(lista);

  const cartaoResumo = document.createElement("div");
  cartaoResumo.className = "hz-profile-card";
  cartaoResumo.innerHTML = `
    <h3 class="hz-card-title">Resumo do carrinho</h3>
    <p class="hz-profile-meta">
      Os valores são fictícios e servem apenas para ilustrar a composição de um projeto ou contrato.
    </p>
    <p class="hz-profile-meta" style="margin-top:.8rem">
      Total estimado: <strong>${formatarMoedaBR(total)}</strong>
    </p>
    <div class="hz-alert hz-alert-warning" style="margin-top:.8rem">
      Nenhuma ação financeira é realizada neste ambiente. Trata-se apenas de um protótipo para apresentação.
    </div>
    <button type="button" class="hz-button-primary" data-acao="simular-checkout">
      Simular envio de proposta
    </button>
    <div class="hz-form-success" id="checkoutFeedback" style="display:none;margin-top:.7rem">
      Proposta simulada gerada localmente. Use este momento para discutir próximos passos desejados na plataforma.
    </div>
  `;

  const botaoCheckout = cartaoResumo.querySelector('button[data-acao="simular-checkout"]');
  const feedbackCheckout = cartaoResumo.querySelector("#checkoutFeedback");

  if (botaoCheckout && feedbackCheckout) {
    botaoCheckout.addEventListener("click", () => {
      feedbackCheckout.style.display = "block";
      setTimeout(() => {
        feedbackCheckout.style.display = "none";
      }, 2600);
    });
  }

  layout.appendChild(cartaoLista);
  layout.appendChild(cartaoResumo);

  pagina.appendChild(cabecalho);
  pagina.appendChild(layout);

  elementoRaiz.appendChild(pagina);
}

// CONTATO --------------------------------------------------------------------

export function renderizarContato(elementoRaiz) {
  elementoRaiz.innerHTML = "";

  const pagina = document.createElement("div");
  pagina.className = "hz-page";

  const cabecalho = document.createElement("div");
  cabecalho.className = "hz-page-header";
  cabecalho.innerHTML = `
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

  const cartaoFormulario = document.createElement("div");
  cartaoFormulario.className = "hz-profile-card";
  cartaoFormulario.innerHTML = `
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

  const cartaoInfo = document.createElement("div");
  cartaoInfo.className = "hz-profile-card";
  cartaoInfo.innerHTML = `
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

  const formularioContato = cartaoFormulario.querySelector("#contatoForm");
  const feedbackContato = cartaoFormulario.querySelector("#contatoFeedback");

  if (formularioContato && feedbackContato) {
    formularioContato.addEventListener("submit", (evento) => {
      evento.preventDefault();
      feedbackContato.style.display = "block";
      setTimeout(() => {
        feedbackContato.style.display = "none";
      }, 2600);
    });
  }

  layout.appendChild(cartaoFormulario);
  layout.appendChild(cartaoInfo);

  pagina.appendChild(cabecalho);
  pagina.appendChild(layout);

  elementoRaiz.appendChild(pagina);
}

