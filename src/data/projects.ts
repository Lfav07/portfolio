import type { Language } from "../locales/types";

export type Project = {
  name: string;
  description: string;
  stack: string[];
  links: {
    label: string;
    href: string;
  }[];
};

type ProjectData = {
  name: string;
  description: {
    "pt-BR": string;
    "en-US": string;
  };
  stack: string[];
  links: {
    label: string;
    href: string;
  }[];
};

export const projectsData: ProjectData[] = [
  {
    name: "AgentScaffold",
    description: {
      "pt-BR":
        "Plataforma full-stack que gera estruturas de projetos para workflows baseados em agentes de IA, combinando backend em Java com uma interface React moderna.",
      "en-US":
        "Full-stack platform that generates project structures for AI agent-based workflows, combining a Java backend with a modern React interface.",
    },
    stack: ["Java 25", "Spring", "React", "TypeScript"],
    links: [
      { label: "Vercel", href: "https://agent-scaffold.vercel.app/" },
      { label: "GitHub", href: "https://github.com/Lfav07/AgentScaffold" },
    ],
  },
  {
    name: "Amerbank",
    description: {
      "pt-BR":
        "Sistema bancário baseado em microsserviços que simula operações financeiras reais, com foco em escalabilidade, segurança e comunicação entre serviços.",
      "en-US":
        "Microservices-based banking system that simulates real financial operations, focusing on scalability, security, and inter-service communication.",
    },
    stack: [
      "Java 21",
      "Spring",
      "PostgreSQL",
      "Kafka",
      "Redis",
      "Microservices",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/Lfav07/amerbank-micro" },
    ],
  },
  {
    name: "Sprizza",
    description: {
      "pt-BR":
        "Plataforma de pedidos de pizza, desenvolvido com foco em Clean Architecture, boas práticas de engenharia de software e APIs REST bem estruturadas.",
      "en-US":
        "Pizza ordering platform, developed with a focus on Clean Architecture, software engineering best practices, and well-structured REST APIs.",
    },
    stack: [
      "Java 25",
      "Spring",
      "PostgreSQL",
      "Clean Architecture",
      "Modular Monolith",
    ],
    links: [{ label: "GitHub", href: "https://github.com/Lfav07/sprizza" }],
  },
  {
    name: "Carnode",
    description: {
      "pt-BR":
        "Plataforma de aluguel de veículos, desenvolvida com foco em Clean Architecture, autenticação via Keycloak, testes automatizados e infraestrutura com Docker Compose.",
      "en-US":
        "Car rental platform, developed with a focus on Clean Architecture, Keycloak-based authentication, automated testing, and Docker Compose infrastructure.",
    },
    stack: [
      "Node.js 22",
      "Express 5",
      "React 19",
      "TypeScript",
      "MongoDB",
      "Keycloak",
    ],
    links: [{ label: "GitHub", href: "https://github.com/Lfav07/carnode" }],
  },
  {
    name: "investIQ",
    description: {
      "pt-BR":
        "Assistente educacional de investimentos, com IA local, busca em fontes financeiras, simulações e indicadores atualizados, desenvolvido com LangChain, React e Docker Compose.",
      "en-US":
        "Educational investment assistant featuring local AI, financial source retrieval, simulations, and up-to-date indicators, built with LangChain, React, and Docker Compose.",
    },
    stack: [
      "Python 3.13",
      "FastAPI",
      "LangChain",
      "LangGraph",
      "Ollama",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "pgvector"
    ],
     links: [{ label: "GitHub", href: "https://github.com/Lfav07/investIQ" }],
  },
];

export function getProjects(language: Language): {
  name: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
}[] {
  return projectsData.map((project) => ({
    name: project.name,
    description: project.description[language],
    stack: project.stack,
    links: project.links,
  }));
}
