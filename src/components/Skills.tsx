import React from "react";

interface SkillGroup {
  title: string;
  items: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Linguagens",
    items: ["TypeScript", "JavaScript", "Python", "Java", "Kotlin", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Frameworks & Back-end",
    items: ["Node.js", "Express", "React", "Next.js", "FastAPI", "Flask", "JavaFX"],
  },
  {
    title: "Dados, IA & Infraestrutura",
    items: ["PostgreSQL", "pgvector", "MySQL", "SQLite", "Docker", "Ollama (LLMs / RAG)", "Git / GitHub"],
  },
];

const Skills: React.FC = () => {
  return (
    <section className="skills mb-4" id="skills">
      <h1 className="title neon-glow">
        <i className="bi bi-tools"></i> Habilidades
      </h1>
      <div className="skills-grid">
        {SKILL_GROUPS.map((group) => (
          <div key={group.title} className="skills-item p-4">
            <h5 className="title mb-3">{group.title}</h5>
            <div className="tech-pills">
              {group.items.map((item) => (
                <span key={item} className="tech-pill tech-pill-lg">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
