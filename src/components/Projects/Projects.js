import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import nirbhaya from "../../Assets/Projects/nirbhaya.png";
import aiInterview from "../../Assets/Projects/ai-interview.png";
import portfolio from "../../Assets/Projects/portfolio.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works</strong>
        </h1>

        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>

          {/* Nirbhaya */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={nirbhaya}
              isBlog={false}
              title="Nirbhaya"
              description="Nirbhaya is a women's safety platform designed to provide emergency assistance, location sharing, and quick access to help during emergencies. The project focuses on enhancing personal safety through a simple and user-friendly interface."
              ghLink="https://github.com/cutepieaditi123-wq/Nirbhaya"
              demoLink="https://cutepieaditi123-wq.github.io/Nirbhaya/"
            />
          </Col>

          {/* AI Interview Assistant */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={aiInterview}
              isBlog={false}
              title="AI Interview Assistant"
              description="An AI-powered Interview Assistant built using React.js, Flask, and Google Gemini API. It generates interview questions, evaluates responses, and provides real-time feedback to help users prepare for technical interviews."
              ghLink="https://github.com/cutepieaditi123-wq/AI-Interview-Assistant"
              demoLink="https://ai-interview-assistant-1-bz0h.onrender.com/"
            />
          </Col>

          {/* Portfolio */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={portfolio}
              isBlog={false}
              title="Personal Portfolio"
              description="A responsive personal portfolio website built using React.js to showcase my projects, skills, education, and achievements with a modern and attractive user interface."
              ghLink="https://github.com/cutepieaditi123-wq/aditi-portfolio.git"
              demoLink="https://aditi-portfolio01.onrender.com"
            />
          </Col>

        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
