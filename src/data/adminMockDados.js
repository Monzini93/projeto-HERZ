/**
 * Dados mock do painel administrativo HERZ.
 * Apenas ilustrativos para demonstração — sem backend ou banco de dados.
 * Persistência simulada via localStorage.
 */

export const chavesAdmin = {
  produtos: "herz_admin_produtos",
  pedidos: "herz_admin_pedidos",
  crmLeads: "herz_admin_crm_leads",
  crmClientes: "herz_admin_crm_clientes",
  artigos: "herz_admin_artigos",
  eventos: "herz_admin_eventos",
};

// ——— Dashboard (BI) ———
export const dashboardMock = {
  totais: {
    vendasTotal: 1247580,
    quantidadeClientes: 342,
    pedidosMes: 48,
    produtosMaisVistos: ["Kit Robótica", "Plataforma Avaliação", "Monitoring Hub"],
  },
  vendasPorMes: [
    { mes: "Jan", valor: 98000 },
    { mes: "Fev", valor: 112000 },
    { mes: "Mar", valor: 135000 },
    { mes: "Abr", valor: 118000 },
    { mes: "Mai", valor: 156000 },
    { mes: "Jun", valor: 142000 },
    { mes: "Jul", valor: 168000 },
    { mes: "Ago", valor: 185000 },
    { mes: "Set", valor: 172000 },
    { mes: "Out", valor: 198000 },
    { mes: "Nov", valor: 165000 },
    { mes: "Dez", valor: 176580 },
  ],
  distribuicaoCategorias: [
    { categoria: "Tecnologia Educacional", quantidade: 42 },
    { categoria: "Plataformas Digitais", quantidade: 28 },
    { categoria: "Infraestrutura", quantidade: 18 },
    { categoria: "Segurança & Monitoramento", quantidade: 22 },
    { categoria: "Outros", quantidade: 15 },
  ],
  topProdutos: [
    { nome: "Kit Laboratorial de Robótica", vendas: 124, receita: 2354760 },
    { nome: "Plataforma de Avaliação 360°", vendas: 89, receita: 1156110 },
    { nome: "Monitoring Hub", vendas: 67, receita: 1735300 },
    { nome: "Kit Maker STEAM", vendas: 54, receita: 863460 },
    { nome: "Infraestrutura Laboratório", vendas: 31, receita: 2476900 },
  ],
  atividadesRecentes: [
    { texto: "Novo pedido #1042 — Escola Municipal Centro", tempo: "Há 5 min" },
    { texto: "Lead atualizado: Colégio São Paulo → Proposta enviada", tempo: "Há 12 min" },
    { texto: "Cliente Rede Alpha fez login no portal", tempo: "Há 28 min" },
    { texto: "Pedido #1041 faturado — R$ 45.900", tempo: "Há 1 h" },
    { texto: "Novo lead: Instituto Beta — Tecnologia Educacional", tempo: "Há 2 h" },
  ],
};

// ——— Produtos (inicial, pode ser sobrescrito por localStorage) ———
export const produtosAdminInicial = [
  { id: "1", nome: "Kit Laboratorial de Robótica Educacional", categoria: "Tecnologia Educacional", preco: 18990, estoque: 24, status: "ativo" },
  { id: "2", nome: "Plataforma de Avaliação Diagnóstica 360°", categoria: "Plataformas Digitais", preco: 12990, estoque: 0, status: "ativo" },
  { id: "3", nome: "Infraestrutura Completa para Laboratório de Informática", categoria: "Infraestrutura", preco: 79900, estoque: 8, status: "ativo" },
  { id: "4", nome: "Monitoring Hub – Ambientes Educacionais Seguros", categoria: "Segurança & Monitoramento", preco: 25900, estoque: 15, status: "ativo" },
  { id: "5", nome: "Kit Maker STEAM para Espaços Criativos", categoria: "Tecnologia Educacional", preco: 15990, estoque: 32, status: "ativo" },
];

// ——— Pedidos mock ———
export const pedidosMockInicial = [
  { id: "1042", cliente: "Escola Municipal Centro", produtos: ["Kit Robótica", "Plataforma Avaliação"], total: 31890, status: "pendente", data: "2026-03-13" },
  { id: "1041", cliente: "Rede Alpha Educação", produtos: ["Monitoring Hub"], total: 25900, status: "faturado", data: "2026-03-12" },
  { id: "1040", cliente: "Colégio São Paulo", produtos: ["Kit Maker STEAM", "Kit Robótica"], total: 34980, status: "enviado", data: "2026-03-11" },
  { id: "1039", cliente: "Instituto Beta", produtos: ["Infraestrutura Laboratório"], total: 79900, status: "entregue", data: "2026-03-10" },
  { id: "1038", cliente: "Mantenedora Delta", produtos: ["Plataforma Avaliação", "Monitoring Hub"], total: 38890, status: "cancelado", data: "2026-03-09" },
];

// ——— CRM: leads e clientes ———
export const crmLeadsInicial = [
  { id: "L1", nome: "Maria Silva", empresa: "Colégio São Paulo", email: "maria@colegiosaopaulo.edu.br", telefone: "(11) 98765-4321", status: "proposta_enviada", ultimoContato: "2026-03-12", notas: "Aguardando retorno da diretoria." },
  { id: "L2", nome: "João Santos", empresa: "Instituto Beta", email: "joao@institutobeta.com.br", telefone: "(21) 99876-5432", status: "qualificado", ultimoContato: "2026-03-11", notas: "Interesse em Kit Maker e Robótica." },
  { id: "L3", nome: "Ana Costa", empresa: "Rede Educacional Gamma", email: "ana@redegamma.edu.br", telefone: "(31) 97654-3210", status: "novo", ultimoContato: "2026-03-13", notas: "Primeiro contato via site." },
  { id: "L4", nome: "Pedro Oliveira", empresa: "Escola Municipal Sul", email: "pedro@em-sul.gov.br", telefone: "(41) 96543-2109", status: "negociacao", ultimoContato: "2026-03-10", notas: "Orçamento aprovado, aguardando assinatura." },
];

export const crmClientesInicial = [
  { id: "C1", nome: "Rede Alpha Educação", cnpj: "12.345.678/0001-90", email: "contato@redealpha.edu.br", telefone: "(11) 3456-7890", desde: "2024-01" },
  { id: "C2", nome: "Mantenedora Delta", cnpj: "98.765.432/0001-10", email: "compras@mantenedoradelta.com.br", telefone: "(21) 2345-6789", desde: "2023-06" },
  { id: "C3", nome: "Colégio São Paulo", cnpj: "11.222.333/0001-44", email: "ti@colegiosaopaulo.edu.br", telefone: "(11) 4567-8901", desde: "2025-03" },
];

// ——— Artigos admin (lista para edição simulada) ———
export const artigosAdminInicial = [
  { id: "a1", titulo: "Infraestrutura Inteligente para Escolas de Alta Performance", categoria: "Engenharia & Educação", publicado: true },
  { id: "a2", titulo: "Roteiro de Transformação Digital para Redes de Ensino", categoria: "Gestão Educacional", publicado: true },
  { id: "a3", titulo: "Segurança de Dados em Ambientes Educacionais", categoria: "Segurança da Informação", publicado: false },
  { id: "a4", titulo: "Como Estruturar Espaços Makers Alinhados à BNCC", categoria: "Tecnologia Educacional", publicado: true },
];

// ——— Eventos admin (com contagem de inscrições simulada) ———
export const eventosAdminInicial = [
  { id: "e1", nome: "HERZ Expo Educação & Engenharia 2026", data: "24–26 de agosto, 2026", local: "São Paulo · Centro de Convenções", inscricoes: 428, capacidade: 500 },
  { id: "e2", nome: "Webinar: Infraestrutura para Educação Híbrida", data: "15 de abril, 2026", local: "Online", inscricoes: 156, capacidade: 200 },
  { id: "e3", nome: "Workshop: Robótica na Sala de Aula", data: "22 de maio, 2026", local: "São Paulo · Espaço HERZ", inscricoes: 32, capacidade: 40 },
];

// ——— Relatórios BI (dados para gráficos) ———
export const relatoriosBIMock = {
  vendasMensais: dashboardMock.vendasPorMes,
  crescimentoClientes: [
    { mes: "Jan", quantidade: 280 },
    { mes: "Fev", quantidade: 292 },
    { mes: "Mar", quantidade: 305 },
    { mes: "Abr", quantidade: 312 },
    { mes: "Mai", quantidade: 318 },
    { mes: "Jun", quantidade: 325 },
    { mes: "Jul", quantidade: 330 },
    { mes: "Ago", quantidade: 332 },
    { mes: "Set", quantidade: 336 },
    { mes: "Out", quantidade: 340 },
    { mes: "Nov", quantidade: 342 },
    { mes: "Dez", quantidade: 342 },
  ],
  desempenhoProdutos: dashboardMock.topProdutos,
};

// ——— Utilitários localStorage ———
function obterDoStorage(chave, fallback) {
  try {
    const item = window.localStorage.getItem(chave);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function salvarNoStorage(chave, dados) {
  try {
    window.localStorage.setItem(chave, JSON.stringify(dados));
  } catch (e) {
    console.warn("Erro ao salvar no localStorage:", e);
  }
}

export function obterProdutosAdmin() {
  return obterDoStorage(chavesAdmin.produtos, [...produtosAdminInicial]);
}

export function salvarProdutosAdmin(produtos) {
  salvarNoStorage(chavesAdmin.produtos, produtos);
}

export function obterPedidosAdmin() {
  return obterDoStorage(chavesAdmin.pedidos, [...pedidosMockInicial]);
}

export function salvarPedidosAdmin(pedidos) {
  salvarNoStorage(chavesAdmin.pedidos, pedidos);
}

export function obterLeadsCRM() {
  return obterDoStorage(chavesAdmin.crmLeads, [...crmLeadsInicial]);
}

export function salvarLeadsCRM(leads) {
  salvarNoStorage(chavesAdmin.crmLeads, leads);
}

export function obterClientesCRM() {
  return obterDoStorage(chavesAdmin.crmClientes, [...crmClientesInicial]);
}

export function salvarClientesCRM(clientes) {
  salvarNoStorage(chavesAdmin.crmClientes, clientes);
}

export function obterArtigosAdmin() {
  return obterDoStorage(chavesAdmin.artigos, [...artigosAdminInicial]);
}

export function salvarArtigosAdmin(artigos) {
  salvarNoStorage(chavesAdmin.artigos, artigos);
}

export function obterEventosAdmin() {
  return obterDoStorage(chavesAdmin.eventos, [...eventosAdminInicial]);
}

export function salvarEventosAdmin(eventos) {
  salvarNoStorage(chavesAdmin.eventos, eventos);
}

export function formatarMoedaBR(valor) {
  return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}
