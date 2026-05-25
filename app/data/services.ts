export type Service = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  details: string[];
  gradient: string;
  icon: "chart" | "users" | "headset" | "mic" | "brain";
};

export const services: Service[] = [
  {
    id: "comercial-vendas",
    eyebrow: "Consultoria estratégica",
    title: "Comercial & Vendas",
    description:
      "Desenvolvemos estratégias comerciais que geram resultados consistentes e escaláveis.",
    gradient: "linear-gradient(135deg, #ec2f86, #ff7a3d)",
    icon: "chart",
    details: [
      "Planejamento Comercial 360°",
      "Otimização de performance e processos",
      "Técnicas de fechamento e negociação",
      "Alavancagem de resultados",
      "Gestão de equipe comercial",
    ],
  },
  {
    id: "recrutamento-selecao",
    eyebrow: "Talentos alinhados",
    title: "Recrutamento & Seleção",
    description:
      "Atraímos e selecionamos talentos que fazem a diferença no seu negócio.",
    gradient: "linear-gradient(135deg, #ff5f5f, #ff8a2a)",
    icon: "users",
    details: [
      "Mapeamento de perfil ideal",
      "Processos seletivos personalizados",
      "Entrevistas por competências",
      "Alinhamento com cultura da empresa",
      "Apoio na integração de novos talentos",
    ],
  },
  {
    id: "atendimento-excelencia",
    eyebrow: "Experiências memoráveis",
    title: "Atendimento & Excelência",
    description:
      "Criamos experiências que fidelizam clientes e fortalecem sua marca.",
    gradient: "linear-gradient(135deg, #ff8a2a, #ffb000)",
    icon: "headset",
    details: [
      "Treinamento de atendimento ao cliente",
      "Jornada e experiência do consumidor",
      "Padronização de processos",
      "Encantamento e fidelização",
      "Cultura de excelência no atendimento",
    ],
  },
  {
    id: "palestras-eventos",
    eyebrow: "Inspiração & engajamento",
    title: "Palestras & Eventos",
    description:
      "Palestras motivacionais que energizam equipes e transformam mindsets.",
    gradient: "linear-gradient(135deg, #8b3ff2, #ec2f86)",
    icon: "mic",
    details: [
      "Palestras para times comerciais",
      "Eventos corporativos",
      "Conteúdos sob medida",
      "Engajamento de equipes",
      "Temas sobre liderança e performance",
    ],
  },
  {
    id: "mentorias-desenvolvimento",
    eyebrow: "Crescimento contínuo",
    title: "Mentorias & Desenvolvimento",
    description:
      "Programas estruturados para desenvolvimento de líderes e equipes.",
    gradient: "linear-gradient(135deg, #5b6cff, #8b3ff2)",
    icon: "brain",
    details: [
      "Mentorias individuais e em grupo",
      "Desenvolvimento de lideranças",
      "Planos de evolução profissional",
      "Acompanhamento de metas",
      "Performance e posicionamento estratégico",
    ],
  },
];