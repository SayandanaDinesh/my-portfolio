
import React from "react";
import "./Skills.css";

function Skills() {
  const skills = [
    "Python",
    "Django",
    "Django REST Framework",
    "JavaScript",
    "React.js",
    "Next.js",
    "Redux",
    "HTML",
    "CSS",
    "Bootstrap",
    "MySQL",
    "PostgreSQL",
    "Flask",
    "REST APIs",
  ];

  return (
    <section className="skills" id="skills">
      <h2 className="section-title">My Skills</h2>

      <p className="skills-description">
        Technologies and tools I have learned and used
        while developing web applications.
      </p>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
