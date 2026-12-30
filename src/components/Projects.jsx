
import React from "react";
import "./Project.css";

function Projects() {
  const projects = [
    {
      title: "CRM Management System ",
      description:
        "A full-stack Customer Relationship Management application with modules for leads, companies, deals, tickets, activities and dashboard.",
      technologies: "React.js, Django, TypeScript, PostgreSQL",
      type: "Full Stack Web Application(In progress)",
    },
    {
      title: "STYLEHUB E-commerce Website",
      description:
        "An e-commerce website with product listings, user authentication, shopping cart and checkout functionality.",
      technologies: "React.js, Redux, Django, PostgreSQL",
      type: "E-commerce Application",
    },
   
  ];

  return (
    <section className="projects" id="projects">
      <h2 className="section-title">My Projects</h2>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-number">
              0{index + 1}
            </div>

            <h3>{project.title}</h3>

            <span className="project-type">
              {project.type}
            </span>

            <p>{project.description}</p>

            <h4>Technologies Used</h4>

            <div className="project-tech">
              {project.technologies}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
