import React from "react";

interface ApiProject {
  id: string;
  semester: string;
  title: string;
  company: string;
  companyDetail: string;
  description: string;
  contribution: string;
  stack: string[];
  repoUrl: string;
  highlight?: boolean;
}

interface PersonalProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  repoUrl: string;
}

const API_PROJECTS: ApiProject[] = [
  {
    id: "api-4",
    semester: "2026-2 · 4º Semestre",
    title: "Sinapse — Base Inteligente de Requisitos e Conhecimento",
    company: "PRO4TECH",
    companyDetail: "Fábrica de software (Scrum, squads e DevOps)",
    description:
      "Plataforma web para padronização de backlogs, validação de qualidade de requisitos e consulta ao acervo técnico com chat baseado em IA executada localmente e citação de fontes.",
    contribution:
      "Implementação completa do módulo de chat (rotas, repositório, serviços, OpenAPI e front-end com testes), serviço de chat com RAG e busca semântica, scripts de seed/migração no Docker Compose, automação do Ollama e validação de RNFs.",
    stack: ["TypeScript", "Node.js", "Express", "React", "PostgreSQL", "pgvector", "Ollama", "Docker"],
    repoUrl: "https://github.com/Galaticos-API/API-4",
    highlight: true,
  },
  {
    id: "api-3",
    semester: "2026-1 · 3º Semestre",
    title: "Mapa de Oportunidade para Crédito Inclusivo",
    company: "DM",
    companyDetail: "Instituição financeira",
    description:
      "Plataforma de inteligência de crédito baseada em dados públicos do Banco Central do Brasil, com mapa interativo, simulação de risco por Monte Carlo e assistente de IA em linguagem natural.",
    contribution:
      "Camada de serviço da API, rotas do dashboard, gráficos de contexto macroeconômico, estado e crédito SFN, página de simulação Monte Carlo, integração com LLM, ajustes visuais no mapa e responsividade.",
    stack: ["Python", "FastAPI", "Pandas", "React", "TypeScript", "Tailwind CSS", "Groq API", "Docker"],
    repoUrl: "https://github.com/Galaticos-API/API-3",
  },
  {
    id: "api-2",
    semester: "2025-2 · 2º Semestre",
    title: "Sistema de Gestão de PDI",
    company: "Youtan",
    companyDetail: "Recursos Humanos",
    description:
      "Aplicação desktop para centralizar Planos de Desenvolvimento Individual antes gerenciados em planilhas, permitindo acompanhar metas, avaliações, evidências e indicadores de colaboradores.",
    contribution:
      "Desenvolvimento da tela da equipe do gestor de área, exportação de usuários, PDIs e objetivos para planilhas Excel, correções de integração no dashboard e revisão final de código.",
    stack: ["Java 21", "JavaFX", "FXML", "MySQL", "JDBC", "Maven"],
    repoUrl: "https://github.com/Galaticos-API/API-2",
  },
  {
    id: "api-1",
    semester: "2025-1 · 1º Semestre",
    title: "AVATAR — Gestão de Atestados e Avaliação Scrum",
    company: "Fatec SJC · CADI",
    companyDetail: "Departamento de Extensão",
    description:
      "Aplicação web para digitalizar o envio e validação de atestados médicos de alunos, além do cadastro e avaliação 360 de equipes Scrum com exportação de resultados.",
    contribution:
      "Responsividade completa da interface, estruturação de formulários, filtros por RA e tipo de atestado, painel de desempenho, validação de atestados e adaptação de telas para o perfil administrador.",
    stack: ["Python", "Flask", "Jinja2", "HTML5", "CSS3", "JavaScript"],
    repoUrl: "https://github.com/Galaticos-API/API-1",
  },
];

const PERSONAL_PROJECTS: PersonalProject[] = [
  {
    id: "gw4-ios-bridge",
    title: "GW4 iOS Bridge",
    subtitle: "Wear OS · BLE · Apple ANCS",
    description:
      "Ponte nativa em Kotlin para conectar o Samsung Galaxy Watch 4 ao iPhone, com suporte a notificações Apple ANCS, controle de chamadas, frequência cardíaca BLE (0x180D) e sincronização com Apple Health.",
    stack: ["Kotlin", "Wear OS", "Bluetooth LE", "Apple ANCS"],
    repoUrl: "https://github.com/RafaMatesco/gw4-ios-bridge",
  },
  {
    id: "zchess",
    title: "Zchess",
    subtitle: "Aplicação Web",
    description:
      "Implementação de xadrez em TypeScript com foco em regras do jogo, validação de movimentos e interface limpa.",
    stack: ["TypeScript", "React"],
    repoUrl: "https://github.com/RafaMatesco/Zchess",
  },
  {
    id: "quadro-avisos",
    title: "Quadro de Avisos",
    subtitle: "TCC UNIVAP",
    description:
      "Sistema para comunicação entre professores e alunos com login por perfil, desenvolvido como Trabalho de Conclusão de Curso técnico.",
    stack: ["React", "Node.js", "TypeScript"],
    repoUrl: "https://github.com/RafaMatesco/TCC-UNIVAP-2023",
  },
];

const Projects: React.FC = () => {
  return (
    <section className="projects-section mb-5" id="projects">
      <div className="section-header">
        <h1 className="title neon-glow">
          <i className="bi bi-folder"></i> Projetos
        </h1>
        <p className="section-subtitle">
          Projetos Integradores (API) desenvolvidos em equipe para <strong>empresas parceiras reais</strong> com metodologia Scrum, além de projetos pessoais selecionados.
        </p>
      </div>

      <h2 className="subsection-title">
        <i className="bi bi-building"></i> Projetos Integradores (API) — Empresas Externas
      </h2>

      <div className="api-grid">
        {API_PROJECTS.map((project) => (
          <article key={project.id} className={`api-card${project.highlight ? " api-card-highlight" : ""}`}>
            <div className="api-card-top">
              <span className="semester-tag">{project.semester}</span>
              <span className="company-badge">
                <i className="bi bi-briefcase-fill"></i> {project.company}
              </span>
            </div>

            <h3 className="api-card-title">{project.title}</h3>
            <p className="api-company-detail">{project.companyDetail}</p>
            <p className="api-card-desc">{project.description}</p>

            <div className="contribution-box">
              <span className="contribution-label">Minha contribuição</span>
              <p className="contribution-text">{project.contribution}</p>
            </div>

            <div className="api-card-footer">
              <div className="tech-pills">
                {project.stack.map((tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="repo-link"
              >
                <i className="bi bi-github"></i> Repositório
              </a>
            </div>
          </article>
        ))}
      </div>

      <h2 className="subsection-title mt-5">
        <i className="bi bi-code-slash"></i> Projetos Pessoais Selecionados
      </h2>

      <div className="personal-grid">
        {PERSONAL_PROJECTS.map((project) => (
          <article key={project.id} className="personal-card">
            <div className="personal-card-top">
              <h3 className="personal-card-title">{project.title}</h3>
              <span className="personal-subtitle">{project.subtitle}</span>
            </div>
            <p className="personal-card-desc">{project.description}</p>
            <div className="api-card-footer">
              <div className="tech-pills">
                {project.stack.map((tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="repo-link"
              >
                <i className="bi bi-github"></i> Código
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
