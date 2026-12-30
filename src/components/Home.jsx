
import React from "react";
import "./Home.css";

function Home() {
  return (
    <section className="home" id="home">
      <div className="home-container">

        <div className="home-image">
          <img
            src="/images/photo.jpeg"
            alt="Sayandana Dinesh"
          />
        </div>

        <div className="home-content">
          <h1>Sayandana Dinesh</h1>

          <h2>Full Stack Developer</h2>

          <p>
            I am a BCA graduate and aspiring Full Stack Developer
            from Mangalore, India. I am currently developing my
            skills in Python, Django, React.js and JavaScript.
            I enjoy building web applications and solving
            real-world problems through technology.
          </p>

          <div className="home-buttons">
            <a href="#projects" className="home-btn">
              View My Work
            </a>

            <a href="#contact" className="home-btn contact-btn">
              Contact Me
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Home;
