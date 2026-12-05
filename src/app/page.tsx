"use client";
import React, { useState } from "react";

type TabId = "formacao" | "experiencia" | "projetos" | "competencias" | "cursos" | "links";

const TABS: { id: TabId; num: string; label: string }[] = [
  { id: "formacao", num: "01", label: "Formação" },
  { id: "experiencia", num: "02", label: "Experiência" },
  { id: "projetos", num: "03", label: "Projetos" },
  { id: "competencias", num: "04", label: "Competências" },
  { id: "cursos", num: "05", label: "Cursos" },
  { id: "links", num: "06", label: "Links" },
];

const FORMACAO = [
  {
    tipo: "Tecnólogo",
    nome: "Análise e Desenvolvimento de Sistemas",
    instituicao: "FATEC São José dos Campos – Prof. Jessen Vidal",
    periodo: "2025 – 2027",
    detalhe: "Formação orientada pela Aprendizagem por Projetos Integradores (API) com empresas parceiras reais.",
  },
  {
    tipo: "Ensino Médio Técnico",
    nome: "Técnico em Informática",
    instituicao: "UNIVAP Colégios",
    periodo: "2021 – 2023",
    detalhe: "Base sólida em lógica de programação, bancos de dados e desenvolvimento web, com TCC em React e Node.js.",
  },
];

const EXPERIENCIAS = [
  {
    cargo: "Acelera Jovem DBA SQL",
    empresa: "Dataside",
    tipo: "Meio período",
    periodo: "Mar 2026 – o momento",
    local: "São José dos Campos, SP · Híbrida",
    descricao: "Programa de aceleração focado em administração, modelagem e análise de banco de dados SQL.",
    techs: ["SQL", "Banco de Dados"],
    atual: true,
  },
  {
    cargo: "Desenvolvedor Web",
    empresa: "Appstorm",
    tipo: "Estágio",
    periodo: "Ago 2023 – Set 2024 · 1 ano e 2 meses",
    local: "São José dos Campos, SP · Presencial",
    descricao:
      "Desenvolvimento de sistemas web full-stack utilizando PHP (back-end) e JavaScript (front-end), criação e manutenção de bancos de dados, reuniões de planejamento e revisões de código.",
    techs: ["PHP", "JavaScript", "Git", "Banco de Dados"],
    atual: false,
  },
];

const API_PROJECTS = [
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
      "Aplicação desktop para centralizar Planos de Desenvolvimento Individual antes gerenciados em planilhas, permitindo acompanhar metas, avaliações, evidências e indicadores.",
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

const PERSONAL_PROJECTS = [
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
      "Jogo de xadrez desenvolvido em TypeScript para desafiar a lógica de programação com validação de movimentos e regras completas.",
    stack: ["TypeScript", "React", "Tailwind CSS"],
    repoUrl: "https://github.com/RafaMatesco/Zchess",
  },
  {
    id: "tcc-univap",
    title: "Quadro de Avisos (TCC UNIVAP)",
    subtitle: "Aplicação Web",
    description:
      "Aplicação para postagem de atividades e visualização de agenda de avisos e eventos do colégio técnico UNIVAP, com login por perfil.",
    stack: ["React", "Node.js", "TypeScript"],
    repoUrl: "https://github.com/RafaMatesco/TCC-UNIVAP-2023",
  },
];

const CURSOS = [
  { nome: "SQLite Online: Conhecendo Instruções SQL", plataforma: "Alura", carga: "8h", ano: 2026 },
  { nome: "Python: Aplicando a Orientação a Objetos", plataforma: "Alura", carga: "6h", ano: 2026 },
  { nome: "Python para Dados: Funções, Estruturas de Dados e Exceções", plataforma: "Alura", carga: "8h", ano: 2026 },
  { nome: "Python para Dados: Primeiros Passos", plataforma: "Alura", carga: "10h", ano: 2025 },
  { nome: "Modelagem de Dados", plataforma: "Fundação Bradesco", carga: "8h", ano: 2025 },
  { nome: "Git Básico", plataforma: "Cursa / RB Tech", carga: "8h", ano: 2025 },
  { nome: "Java: Consumindo API, Gravando Arquivos e Lidando com Erros", plataforma: "Alura", carga: "10h", ano: 2025 },
  { nome: "Java: Aplicando a Orientação a Objetos", plataforma: "Alura", carga: "10h", ano: 2025 },
  { nome: "Java: Trabalhando com Listas e Coleções de Dados", plataforma: "Alura", carga: "8h", ano: 2025 },
  { nome: "Java: Criando a sua Primeira Aplicação", plataforma: "Alura", carga: "8h", ano: 2025 },
  { nome: "Proficiência em Inglês (General English)", plataforma: "Kaplan International", carga: "-", ano: 2023 },
  { nome: "Introdução à Análise de Dados com Excel", plataforma: "UNIVAP / FVE", carga: "12h", ano: 2023 },
];

const COMPETENCIAS = [
  {
    grupo: "Linguagens",
    items: ["TypeScript", "JavaScript", "Python", "Java", "Kotlin", "SQL", "PHP", "HTML5", "CSS3"],
  },
  {
    grupo: "Frameworks & Back-end",
    items: ["Node.js", "Express", "React", "Next.js", "FastAPI", "Flask", "JavaFX"],
  },
  {
    grupo: "Dados, IA & Infraestrutura",
    items: ["PostgreSQL", "pgvector", "MySQL", "SQLite", "Docker", "Ollama (LLMs / RAG)", "Git / GitHub"],
  },
  {
    grupo: "Competências Interpessoais",
    items: ["Comunicação", "Trabalho em equipe", "Proatividade", "Organização", "Aprendizado contínuo", "Resolução de problemas"],
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>("projetos");

  return (
    <div className="page-shell">
      <header className="header">
        <div className="header-bg-text" aria-hidden="true">
          RM
        </div>
        <div className="header-content">
          <div className="header-photo-wrap">
            <img src="/pfp.jpg" alt="Rafael Giordano Matesco" className="header-photo" />
            <div className="header-contacts">
              <a href="mailto:matescorapha@gmail.com" className="contact-chip">
                matescorapha@gmail.com
              </a>
              <a href="https://wa.me/5512997554294" target="_blank" rel="noopener noreferrer" className="contact-chip">
                (12) 99755-4294
              </a>
            </div>
          </div>

          <div className="header-text">
            <span className="header-label">Portfólio Acadêmico &amp; Profissional</span>
            <h1 className="header-name">
              Rafael
              <br />
              <em>Matesco</em>
            </h1>
            <p className="header-bio">
              Estudante de Análise e Desenvolvimento de Sistemas na FATEC-SJC e técnico em informática formado pela UNIVAP. Atuo com desenvolvimento full-stack, bancos de dados SQL e soluções com Inteligência Artificial, com foco em projetos reais para empresas parceiras.
            </p>
          </div>
        </div>
      </header>

      <main className="main-container">
        <nav className="tabs-nav" aria-label="Seções do portfólio">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab-btn${activeTab === tab.id ? " active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-num">{tab.num}</span>
              <span className="tab-label">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="tabs-content">
          {activeTab === "formacao" && (
            <section className="tab-panel">
              <div className="section-header">
                <span className="section-tag">01 — Formação</span>
                <h2>
                  Trajetória
                  <br />
                  <em>Acadêmica</em>
                </h2>
              </div>
              <div className="cards-grid">
                {FORMACAO.map((item) => (
                  <article key={item.nome} className="editorial-card">
                    <span className="card-tag">{item.tipo}</span>
                    <h3>{item.nome}</h3>
                    <p className="card-institution">{item.instituicao}</p>
                    <p className="card-period">{item.periodo}</p>
                    <p className="card-detail">{item.detalhe}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {activeTab === "experiencia" && (
            <section className="tab-panel">
              <div className="section-header">
                <span className="section-tag">02 — Experiência</span>
                <h2>
                  Atuação
                  <br />
                  <em>Profissional</em>
                </h2>
              </div>
              <div className="timeline-list">
                {EXPERIENCIAS.map((exp) => (
                  <article key={exp.cargo} className="editorial-card">
                    <div className="exp-top">
                      <div>
                        <h3>{exp.cargo}</h3>
                        <p className="card-institution">
                          {exp.empresa} · <span>{exp.tipo}</span>
                        </p>
                      </div>
                      {exp.atual && <span className="status-badge">Atual</span>}
                    </div>
                    <p className="card-period">
                      {exp.periodo} · {exp.local}
                    </p>
                    <p className="card-detail">{exp.descricao}</p>
                    <div className="tech-pills">
                      {exp.techs.map((t) => (
                        <span key={t} className="tech-pill">
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {activeTab === "projetos" && (
            <section className="tab-panel">
              <div className="section-header">
                <span className="section-tag">03 — Projetos</span>
                <h2>
                  Projetos Integradores (API)
                  <br />
                  <em>&amp; Pessoais</em>
                </h2>
                <p className="section-intro">
                  Soluções desenvolvidas em equipe para <strong>empresas externas parceiras</strong> com metodologia Scrum, além de projetos pessoais selecionados.
                </p>
              </div>

              <h3 className="subsection-heading">Projetos Integradores (API) — Empresas Externas</h3>
              <div className="api-grid">
                {API_PROJECTS.map((project) => (
                  <article key={project.id} className={`editorial-card api-card${project.highlight ? " api-card-highlight" : ""}`}>
                    <div className="api-card-top">
                      <span className="semester-tag">{project.semester}</span>
                      <span className="company-badge">{project.company}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p className="card-institution">{project.companyDetail}</p>
                    <p className="card-detail">{project.description}</p>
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
                      <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="repo-link">
                        Ver repositório →
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              <h3 className="subsection-heading mt-section">Projetos Pessoais Selecionados</h3>
              <div className="cards-grid">
                {PERSONAL_PROJECTS.map((project) => (
                  <article key={project.id} className="editorial-card">
                    <span className="card-tag">{project.subtitle}</span>
                    <h3>{project.title}</h3>
                    <p className="card-detail">{project.description}</p>
                    <div className="api-card-footer">
                      <div className="tech-pills">
                        {project.stack.map((tech) => (
                          <span key={tech} className="tech-pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="repo-link">
                        Ver código →
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {activeTab === "competencias" && (
            <section className="tab-panel">
              <div className="section-header">
                <span className="section-tag">04 — Competências</span>
                <h2>
                  Stack &amp;
                  <br />
                  <em>Habilidades</em>
                </h2>
              </div>
              <div className="cards-grid">
                {COMPETENCIAS.map((group) => (
                  <article key={group.grupo} className="editorial-card">
                    <h3>{group.grupo}</h3>
                    <div className="tech-pills">
                      {group.items.map((item) => (
                        <span key={item} className="tech-pill">
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {activeTab === "cursos" && (
            <section className="tab-panel">
              <div className="section-header">
                <span className="section-tag">05 — Cursos</span>
                <h2>
                  Certificações
                  <br />
                  <em>&amp; Cursos</em>
                </h2>
              </div>
              <div className="cursos-list">
                {CURSOS.map((curso) => (
                  <div key={`${curso.nome}-${curso.ano}`} className="curso-row">
                    <div>
                      <p className="curso-name">{curso.nome}</p>
                      <p className="curso-meta">{curso.plataforma}</p>
                    </div>
                    <div className="curso-right">
                      <span className="tech-pill">{curso.carga}</span>
                      <span className="curso-year">{curso.ano}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeTab === "links" && (
            <section className="tab-panel">
              <div className="section-header">
                <span className="section-tag">06 — Links</span>
                <h2>
                  Contato &amp;
                  <br />
                  <em>Redes</em>
                </h2>
              </div>
              <div className="cards-grid">
                <a href="https://www.linkedin.com/in/rafael-giordano-matesco/" target="_blank" rel="noopener noreferrer" className="editorial-card link-card">
                  <span className="card-tag">Rede Profissional</span>
                  <h3>LinkedIn</h3>
                  <p className="card-institution">linkedin.com/in/rafael-giordano-matesco</p>
                </a>
                <a href="https://github.com/RafaMatesco" target="_blank" rel="noopener noreferrer" className="editorial-card link-card">
                  <span className="card-tag">Repositórios</span>
                  <h3>GitHub</h3>
                  <p className="card-institution">github.com/RafaMatesco</p>
                </a>
                <a href="mailto:matescorapha@gmail.com" className="editorial-card link-card">
                  <span className="card-tag">E-mail</span>
                  <h3>matescorapha@gmail.com</h3>
                  <p className="card-institution">Contato direto</p>
                </a>
                <a href="https://wa.me/5512997554294" target="_blank" rel="noopener noreferrer" className="editorial-card link-card">
                  <span className="card-tag">WhatsApp</span>
                  <h3>(12) 99755-4294</h3>
                  <p className="card-institution">Mensagem direta</p>
                </a>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
