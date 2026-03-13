// Dados de demonstração utilizados em toda a aplicação.
// Esta camada substitui qualquer acesso a backend / banco de dados.

export const chavesAplicacao = {
  carrinho: "herz_carrinho",
  usuario: "herz_usuario",
};

export const dadosMock = {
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
};

// Utilitário simples de formatação monetária em BRL.
export function formatarMoedaBR(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

