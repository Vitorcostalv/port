/**
 * Fonte única de conteúdo do portfólio.
 * Todo o texto aqui é real e veio da versão anterior — não inventar dados.
 */

export const person = {
  name: "Vitor Costa",
  roles: ["Fullstack Developer", "Software Engineer", "Programming Enthusiast"],
  availability: "Aberto a novas vagas",
  headline: "Desenvolvo aplicações web.",
  standfirst:
    "React, TypeScript, APIs e IA.",
  email: "VitorCostalv@proton.me",
  github: "https://github.com/Vitorcostalv",
  linkedin: "https://www.linkedin.com/in/vitorcostalv/",
  cv: "/assets/Vitor_Costa_Developer.pdf",
} as const;

export const navItems = [
  { label: "Sobre", href: "#sobre" },
  { label: "Stack", href: "#stack" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
] as const;

export const about = {
  title: "Web e integrações com IA.",
  body: "Trabalho com React, TypeScript e APIs. Também desenvolvo integrações com IA usando RAG e MCP.",
} as const;

export type StackCategory =
  | "frontend"
  | "backend"
  | "database"
  | "devops"
  | "linux"
  | "quality"
  | "ai";

export type Tech = {
  name: string;
  category: StackCategory;
  icon: string;
};

export const techStack: Tech[] = [
  { name: "React", category: "frontend", icon: "/icons/react.svg" },
  { name: "Next.js", category: "frontend", icon: "/icons/nextdotjs.svg" },
  { name: "Tailwind CSS", category: "frontend", icon: "/icons/tailwindcss.svg" },
  { name: "TypeScript", category: "frontend", icon: "/icons/typescript.svg" },
  { name: "Vue.js", category: "frontend", icon: "/icons/vuedotjs.svg" },
  { name: "Laravel", category: "backend", icon: "/icons/laravel.svg" },
  { name: "Django", category: "backend", icon: "/icons/django.svg" },
  { name: "Java", category: "backend", icon: "/icons/openjdk.svg" },
  { name: "Go", category: "backend", icon: "/icons/go.svg" },
  { name: "Node.js", category: "backend", icon: "/icons/nodedotjs.svg" },
  { name: "NestJS", category: "backend", icon: "/icons/nestjs.svg" },
  { name: "PostgreSQL", category: "database", icon: "/icons/postgresql.svg" },
  { name: "MySQL", category: "database", icon: "/icons/mysql.svg" },
  { name: "Firebase", category: "database", icon: "/icons/firebase.svg" },
  { name: "Supabase", category: "database", icon: "/icons/supabase.svg" },
  { name: "Docker", category: "devops", icon: "/icons/docker.svg" },
  { name: "Ubuntu", category: "linux", icon: "/icons/ubuntu.svg" },
  { name: "Debian", category: "linux", icon: "/icons/debian.svg" },
  { name: "Cypress", category: "quality", icon: "/icons/cypress.svg" },
  { name: "Jasmine", category: "quality", icon: "/icons/jasmine.svg" },
  { name: "MCP", category: "ai", icon: "/icons/modelcontextprotocol.svg" },
  { name: "RAG", category: "ai", icon: "/icons/rag.svg" },
];

export const stackCategories: { value: StackCategory; label: string }[] = [
  { value: "frontend", label: "Front-end" },
  { value: "backend", label: "Back-end" },
  { value: "database", label: "Banco" },
  { value: "devops", label: "DevOps" },
  { value: "linux", label: "Linux" },
  { value: "quality", label: "Testes" },
  { value: "ai", label: "IA e integrações" },
];

export const experience = [
  {
    period: "2025 — outubro de 2026",
    company: "VTT",
    role: "Desenvolvedor Junior de Software",
    stack: ["React", "TypeScript", "Cypress"],
    duties: [
      "Desenvolvi a Luna, assistente de IA do portal VTT para cadastros e dúvidas dos usuários.",
      "Fiz a manutenção e a refatoração do sistema de analytics da empresa.",
      "Criei testes automatizados com Cypress e Jasmine para os principais fluxos do portal.",
    ],
  },
  {
    period: "Último semestre",
    company: "Universidade Cruzeiro do Sul",
    role: "Bacharelado em Ciência da Computação",
    stack: ["Formação acadêmica"],
    duties: [
      "Atualmente cursando o último semestre da graduação em Ciência da Computação.",
    ],
  },
] as const;

export type Project = {
  title: string;
  summary: string;
  description: string;
  stack: string[];
  github?: string;
  demo: string;
  preview: string;
  previewAlt: string;
};

export const projects: Project[] = [
  {
    title: "Real-Time",
    summary: "Edite documentos em equipe, com cursores ao vivo e sincronização offline.",
    description: "Editor colaborativo com React e TipTap no frontend e Java 21 com Spring Boot no backend. O Yjs concilia edições simultâneas, o PostgreSQL mantém o histórico e o Redis distribui eventos entre instâncias. Inclui comentários ancorados, permissões por workspace e restauração de versões sem apagar o histórico.",
    stack: ["Java 21", "Spring Boot", "React", "TypeScript", "Yjs", "PostgreSQL", "Redis", "WebSocket"],
    github: "https://github.com/Vitorcostalv/Real-Time",
    demo: "https://real-time-collab-vc.vercel.app/",
    preview: "/projects/real-time.webp",
    previewAlt: "Editor do Real-Time com cursor remoto, comentário ancorado e confirmação de salvamento.",
  },
  {
    title: "CLT vs PJ",
    summary: "Compare o valor líquido de propostas CLT e PJ.",
    description: "Calcula descontos, impostos e o ponto de equilíbrio entre CLT e PJ. Permite compartilhar a comparação pela URL.",
    stack: ["Next.js", "TypeScript", "React", "Vitest"],
    github: "https://github.com/Vitorcostalv/clt-vs-pj",
    demo: "https://clt-vs-pj-alpha.vercel.app/",
    preview: "/projects/clt-vs-pj.png",
    previewAlt: "Calculadora CLT vs PJ com comparação de propostas, holerite e guia do Simples Nacional.",
  },
  {
    title: "Sara Core",
    summary: "Explore ecossistemas 3D gerados a partir de descrições em português.",
    description: "Simulador ecológico desenvolvido como TCC. A IA interpreta a descrição; regras determinísticas validam clima, recursos, fauna e rede trófica. O visualizador permite explorar o ambiente e observar cenários de bioinvasão. A proposta é educacional, sem previsão ecológica.",
    stack: ["React", "TypeScript", "Three.js", "Node.js", "PostgreSQL"],
    github: "https://github.com/Vitorcostalv/Sara_core",
    demo: "https://sara-core-one.vercel.app/ecology",
    preview: "/projects/sara-core.webp",
    previewAlt: "Observatório ecológico do Sara Core com configuração do bioma e visualizador 3D.",
  },
  {
    title: "Lógica Lab",
    summary: "Aprenda programação com exercícios em que dá pra ver o código em ação.",
    description: "Plataforma de ensino com trilhas progressivas, dicas e seis áreas de prática. No estúdio de automação, por exemplo, o código move um robô em um armazém isométrico. Inclui execução isolada, duelos e atividades que funcionam offline no app instalável.",
    stack: ["JavaScript", "TypeScript", "Supabase", "WebAssembly", "PWA"],
    demo: "https://logica-lab-vc.vercel.app/",
    preview: "/projects/logica-lab.webp",
    previewAlt: "Estúdio do Lógica Lab com editor de JavaScript e robô entregando uma caixa em um armazém isométrico.",
  },
];

export const contactChannels = [
  { label: "Email direto", value: person.email, href: `mailto:${person.email}` },
  { label: "LinkedIn", value: "vitorcostalv", href: person.linkedin },
  { label: "GitHub", value: "Vitorcostalv", href: person.github },
] as const;
