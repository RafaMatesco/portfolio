const formacao = [
  {
    tipo: "Tecnólogo",
    nome: "Análise e desenvolvimento de sistemas",
    instituicao: "FATEC - Prof. Jessen Vidal",
    periodo: "2025 – 2027",
    icon: "🎓",
  },
  {
    tipo: "Ensino Médio técnico",
    nome: "Ensino Médio técnico Completo",
    instituicao: "UNIVAP Colégios",
    periodo: "2021 – 2023",
    icon: "🏫",
  },
];

const cursos = [
  { nome: "Introdução à Análise de Dados com Excel", plataforma: "UNIVAP / FVE", carga: "12h", ano: 2023 },
  { nome: "Proficiência em Inglês (General English)", plataforma: "Kaplan International", carga: "-", ano: 2023 },
  { nome: "Java: Criando a sua Primeira Aplicação", plataforma: "Alura", carga: "8h", ano: 2025 },
  { nome: "Java: Trabalhando com Listas e Coleções de Dados", plataforma: "Alura", carga: "8h", ano: 2025 },
  { nome: "Java: Aplicando a Orientação a Objetos", plataforma: "Alura", carga: "10h", ano: 2025 },
  { nome: "Java: Consumindo API, Gravando Arquivos e Lidando com Erros", plataforma: "Alura", carga: "10h", ano: 2025 },
  { nome: "Modelagem de Dados", plataforma: "Fundação Bradesco", carga: "8h", ano: 2025 },
  { nome: "Git Básico", plataforma: "Cursa / RB Tech", carga: "8h", ano: 2025 },
  { nome: "Python para Dados: Primeiros Passos", plataforma: "Alura", carga: "10h", ano: 2025 },
  { nome: "Python para Dados: Funções, Estruturas de Dados e Exceções", plataforma: "Alura", carga: "8h", ano: 2026 },
  { nome: "Python: Aplicando a Orientação a Objetos", plataforma: "Alura", carga: "6h", ano: 2026 },
  { nome: "SQLite Online: Conhecendo Instruções SQL", plataforma: "Alura", carga: "8h", ano: 2026 },
];

const projetos = [
  {
    nome: "Sistema de Plano de Desenvolvimento Individual (PDI)",
    desc: "O objetivo deste projeto foi desenvolver uma aplicação Java Desktop com Banco de Dados para centralizar e otimizar a gestão de PDIs, resolvendo os problemas atuais e apoiando o desenvolvimento dos colaboradores de forma estratégica.",
    techs: ["Java", "Java FX", "CSS"],
    categoria: "Desktop",
    link: "https://github.com/Galaticos-API/API-2",
    emoji: "🗂️",
  },
  {
    nome: "Sistema de gerenciamento de atestados e avaliação de equipes ágeis",
    desc: "Gerenciamento (CRUD) completo de atestados para uma organização, e gerenciamento de criação e avaliação de soft skills de equipes usando metodologias ágeis",
    techs: ["HTML", "CSS", "Javascript", "JSON", "Python", "Flask"],
    categoria: "Web",
    link: "https://github.com/Galaticos-API/API-1",
    emoji: "🗂️",
  },
  {
    nome: "TCC - UNIVAP",
    desc: "Desenvolver uma aplicação que possibilite a postagem de atividades e visualização da agenda sobre avisos e eventos relacionados ao colégio técnico UNIVAP.",
    techs: ["HTML", "CSS", "Typescript", "Javascript", "Node.js", "React.js"],
    categoria: "Web",
    link: "https://github.com/RafaMatesco/TCC-UNIVAP-2023",
    emoji: "🗂️",
  },
  {
    nome: "Zchess",
    desc: "Resolvi desenvolver um jogo de xadrez usando tecnologias WEB para desafiar minha lógica, usando o menos possível de código e lógica gerados por I.A",
    techs: ["React.js", "Typescript", "CSS", "Tailwind"],
    categoria: "Web",
    link: "https://github.com/RafaMatesco/Zchess",
    emoji: "🗂️",
  },
  {
    nome: "Portfólio - Primeiro semestre FATEC",
    desc: "Portfólio desenvolvido para uma matéria do primeiro período do meu curso de ADS",
    techs: ["React.js", "Typescript", "CSS", "Tailwind"],
    categoria: "Web",
    link: "https://github.com/RafaMatesco/portfolio",
    emoji: "🗂️",
  },
];

const experiencias = [
  {
    cargo: "Acelera Jovem DBA SQL",
    empresa: "Dataside",
    tipo: "Meio período",
    periodo: "Mar 2026 – o momento",
    duracao: "1 mês",
    local: "São José dos Campos, SP · Híbrida",
    descricao: "Programa de aceleração focado em administração e análise de banco de dados SQL.",
    techs: ["SQL", "Banco de dados"],
    atual: true,
  },
  {
    cargo: "Desenvolvedor Web",
    empresa: "Appstorm",
    tipo: "Estágio",
    periodo: "Ago 2023 – Set 2024",
    duracao: "1 ano e 2 meses",
    local: "São José dos Campos, SP · Presencial",
    descricao:
      "Atuei no desenvolvimento de sistemas WEB full-stack utilizando PHP (back-end) e JavaScript (front-end). Também realizava a criação e manutenção de banco de dados, reuniões de planejamento e revisões de código.",
    techs: ["PHP", "JavaScript", "Git", "Banco de dados"],
    atual: false,
  },
];

function renderExperiencia() {
  const timeline = document.getElementById("experienciaTimeline");
  for (const [i, exp] of experiencias.entries()) {
    const item = document.createElement("div");
    item.className = "timeline-item";
    item.style.animationDelay = `${i * 80}ms`;
    const techPills = exp.techs.map((t) => `<span class="tech-pill">${t}</span>`).join("");
    item.innerHTML = `
      <div class="timeline-dot ${exp.atual ? "atual" : ""}"></div>
      <div class="timeline-body">
        <div class="timeline-header">
          <div>
            <h3 class="timeline-cargo">${exp.cargo}</h3>
            <p class="timeline-empresa">${exp.empresa} · <span class="timeline-tipo">${exp.tipo}</span></p>
          </div>
          ${exp.atual ? '<span class="timeline-badge">Atual</span>' : ""}
        </div>
        <p class="timeline-periodo">${exp.periodo} · ${exp.duracao}</p>
        <p class="timeline-local">${exp.local}</p>
        <p class="timeline-desc">${exp.descricao}</p>
        <div class="project-techs" style="margin-top:12px">${techPills}</div>
      </div>
    `;
    timeline.appendChild(item);
  }
}

const competenciasTecnicas = ["Java", "Python", "PHP", "JavaScript", "C#", "C/C++", "HTML5", "CSS3", "Git", "GitHub", "MySQL", "VS Code"];

const competenciasInterpessoais = ["Comunicação", "Trabalho em equipe", "Proatividade", "Organização", "Aprendizado contínuo", "Resolução de problemas"];

const links = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/rafael-giordano-matesco/", icon: "💼", sub: "linkedin.com/in/rafael-giordano-matesco" },
  { label: "GitHub", url: "https://github.com/RafaMatesco", icon: "🐙", sub: "github.com/RafaMatesco" },
];

function renderFormacao() {
  const grid = document.getElementById("formacaoGrid");
  for (const item of formacao) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-icon">${item.icon}</div>
      <div class="card-tag">${item.tipo}</div>
      <h3>${item.nome}</h3>
      <p class="card-institution">${item.instituicao}</p>
      <p class="card-period">${item.periodo}</p>
    `;
    grid.appendChild(card);
  }
}

function renderCursos() {
  const list = document.getElementById("cursosList");
  for (const [i, curso] of cursos.entries()) {
    const item = document.createElement("div");
    item.className = "curso-item";
    item.style.animationDelay = `${i * 50}ms`;
    item.innerHTML = `
      <div>
        <p class="curso-name">${curso.nome}</p>
        <p class="curso-platform">${curso.plataforma}</p>
      </div>
      <span class="curso-badge">${curso.carga}</span>
      <span class="curso-year">${curso.ano}</span>
    `;
    list.appendChild(item);
  }
}

function renderProjetos(filtro = "Todos") {
  const grid = document.getElementById("projectsGrid");
  grid.innerHTML = "";

  const filtered = filtro === "Todos" ? projetos : projetos.filter((p) => p.categoria === filtro);

  for (const projeto of filtered) {
    const card = document.createElement("div");
    card.className = "project-card";
    const techPills = projeto.techs.map((t) => `<span class="tech-pill">${t}</span>`).join("");
    card.innerHTML = `
      <div class="project-thumb">${projeto.emoji}</div>
      <div class="project-body">
        <p class="project-category">${projeto.categoria}</p>
        <h3 class="project-title">${projeto.nome}</h3>
        <p class="project-desc">${projeto.desc}</p>
        <div class="project-techs">${techPills}</div>
        <a href="${projeto.link}" target="_blank" class="project-link">
          Ver projeto →
        </a>
      </div>
    `;
    grid.appendChild(card);
  }
}

function renderFiltros() {
  const bar = document.getElementById("filterBar");
  const categorias = ["Todos", ...new Set(projetos.map((p) => p.categoria))];

  for (const cat of categorias) {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (cat === "Todos" ? " active" : "");
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjetos(cat);
    });
    bar.appendChild(btn);
  }
}

function renderSkills() {
  const techEl = document.getElementById("techSkills");
  const softEl = document.getElementById("softSkills");

  for (const skill of competenciasTecnicas) {
    const tag = document.createElement("span");
    tag.className = "skill-tag";
    tag.textContent = skill;
    techEl.appendChild(tag);
  }

  for (const skill of competenciasInterpessoais) {
    const tag = document.createElement("span");
    tag.className = "skill-tag";
    tag.textContent = skill;
    softEl.appendChild(tag);
  }
}

function renderLinks() {
  const grid = document.getElementById("linksGrid");
  for (const item of links) {
    const a = document.createElement("a");
    a.href = item.url;
    a.target = "_blank";
    a.className = "link-card";
    a.innerHTML = `
      <div class="link-icon">${item.icon}</div>
      <div class="link-info">
        <span>${item.label}</span>
        <small>${item.sub}</small>
      </div>
    `;
    grid.appendChild(a);
  }
}

/* ==========================================================
   TABS
   ========================================================== */

function initTabs() {
  const btns = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;

      btns.forEach((b) => b.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));

      btn.classList.add("active");
      document.getElementById(`tab-${target}`).classList.add("active");
    });
  });
}

/* ==========================================================
   SAUDAÇÃO DINÂMICA (estrutura de decisão)
   ========================================================== */

function renderGreeting() {
  const hora = new Date().getHours();
  let saudacao;

  if (hora >= 5 && hora < 12) {
    saudacao = "☀️ Bom dia! Obrigado pela visita.";
  } else if (hora >= 12 && hora < 18) {
    saudacao = "🌤️ Boa tarde! Obrigado pela visita.";
  } else {
    saudacao = "🌙 Boa noite! Obrigado pela visita.";
  }

  document.getElementById("greeting").textContent = saudacao;
}

/* ==========================================================
   INIT
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  renderFormacao();
  renderCursos();
  renderFiltros();
  renderProjetos();
  renderSkills();
  renderExperiencia();
  renderLinks();
  initTabs();
  renderGreeting();
});
