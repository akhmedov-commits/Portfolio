import "./skills.scss";

export default function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "SCSS",
    "JavaScript",
    "React",
    "Vite",
    "Git",
    "Figma",
  ];

  return (
    <>
      <section className="skills" id="skills">
        <div className="skills__content">
          <h1>Мои навыки</h1>

          <div className="skills__badges">
            {skills.map((skill, index) => (
              <div className="badge" key={index}>
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}