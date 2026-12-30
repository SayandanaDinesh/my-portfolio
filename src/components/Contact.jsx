
import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2 className="section-title">Contact Me</h2>

      <div className="contact-content">
        <p>
          I am always interested in learning new
          technologies and exploring opportunities
          in web development.
        </p>

        

        <div className="contact-details">
          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:YOUR_EMAIL@gmail.com">
              sayandanadinesh677@gmail.com
            </a>
          </p>

          <p>
            <strong>Phone:</strong> 9526839163
          </p>

          <p>
            <strong>Location:</strong> Thalassery, Kannur
          </p>

          <p>
            <strong>LinkedIn:</strong>{" "}
            <a href="YOUR_LINKEDIN_URL">
             https://www.linkedin.com/in/sayandana-dinesh/
            </a>
          </p>
          <p>
            <strong>GitHub:</strong>{" "}
            <a href="YOUR_GITHUB_URL">
             https://github.com/SayandanaDinesh
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
