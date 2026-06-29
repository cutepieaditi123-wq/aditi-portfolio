import React from "react";
import { Col, Row } from "react-bootstrap";

import {
  DiJava,
  DiPython,
  DiJavascript1,
  DiHtml5,
  DiCss3,
} from "react-icons/di";

import { SiMysql } from "react-icons/si";

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {/* Java */}
      <Col xs={4} md={2} className="tech-icons">
        <DiJava />
      </Col>

      {/* HTML */}
      <Col xs={4} md={2} className="tech-icons">
        <DiHtml5 />
      </Col>

      {/* CSS */}
      <Col xs={4} md={2} className="tech-icons">
        <DiCss3 />
      </Col>

      {/* JavaScript */}
      <Col xs={4} md={2} className="tech-icons">
        <DiJavascript1 />
      </Col>

      {/* Python */}
      <Col xs={4} md={2} className="tech-icons">
        <DiPython />
      </Col>

      {/* SQL */}
      <Col xs={4} md={2} className="tech-icons">
        <SiMysql />
      </Col>
    </Row>
  );
}

export default Techstack;