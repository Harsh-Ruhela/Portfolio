import { Container } from "./styles";
import Profile from "../../assets/Animaed-Image.png";
import netCore from "../../assets/NET_Core_Logo.png";
import postgreSql from "../../assets/PostgresqlLogo.png";
import sqlServer from "../../assets/sql-serverLogo.jpg";
import htmlIcon from "../../assets/html-icon.svg";
import cssIcon from "../../assets/css-icon.svg";
import jsIcon from "../../assets/js-icon.svg";
import reactIcon from "../../assets/react-icon.svg";
import typescriptIcon from "../../assets/typescript-icon.svg";
import cSharpIcon from "../../assets/Logo_C_sharp.png";
import boostrapIcon from "../../assets/bootstrap-icon.svg";
import redux from "../../assets/redux.svg";
import visualStudio from "../../assets/Visual_Studio_Icon.png";
import vsCode from "../../assets/visual-studio-code.svg";
import jQuery from "../../assets/jquery.jpg";
import git from "../../assets/git-logo.png";
import gitHub from "../../assets/github.svg";
import azure from "../../assets/azure-logo.webp";

import { Fade } from "react-awesome-reveal";


export function About() {
  return (
    <Container id="about">
      <div className="about-text">
        <Fade direction="left">
          <h2>About me</h2>
        </Fade>
        <Fade direction="left" delay={0.1 * 1000}>
          <p>
            Hi there! I'm Harsh, an enthusiastic Software Developer skilled in full stack web development, and scalable software solutions
          </p>
        </Fade>
        <Fade direction="left" delay={0.2 * 1000} style={{ marginTop: "2rem", marginBottom: "2rem" }}>
          <p>
            I build responsive web applications, and implement robust backend services.
          </p>
        </Fade>
        {/* <ScrollAnimation animateIn="fadeInLeft" delay={0.3 * 1000}>
          <p>
            I also work with CMS platforms like WordPress and Shopify to streamline content management.
          </p>
        </ScrollAnimation> */}
        
        <Fade direction="left" delay={400}>
          <div className="experience">
             <h3>Experience:</h3><h4>Software Developer</h4>
            <p>Pantagon Sign Securities Pvt Ltd | Noida, India</p>
            <p>November 2024 - Present</p>
          </div>
        </Fade>
        <br/>
        <Fade direction="left" delay={550}>
          <div className="experience">
             <h4>Assistant System Engineer</h4>
            <p>Mamsys Consultancy Pvt Ltd | Noida, India</p>
            <p>July 2023 - October 2024</p>
          </div>
        </Fade>

        <Fade direction="left" delay={650}>
          <div className="education">
            <h3>Education:</h3>
            <h4> Bachelor of Technology (B.Tech)</h4>
            <p>Moradabad Institute of Technology, Moradabad </p>
            <p>July 2019 - June 2023 | 8 CGPA</p>
          </div>
        </Fade>

        <Fade direction="left" delay={0.4 * 1000}>
          <h3>Skills:</h3>
        </Fade>
        <div className="hard-skills">
          <div className="hability">
            <Fade direction="up" delay={0.10 * 1000}>
              <img src={netCore} alt="python" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.10 * 1000}>
              <img src={cSharpIcon} alt="python" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.10 * 1000}>
              <img src={jQuery} alt="jQuery" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.10 * 1000}>
              <img src={sqlServer} alt="sqlServer" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.11 * 1000}>
              <img src={postgreSql} alt="java" />
            </Fade>
          </div>
          
          <div className="hability">
            <Fade direction="up" delay={0.13 * 1000}>
              <img src={reactIcon} alt="React" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.13 * 1000}>
              <img src={redux} alt="React" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.14 * 1000}>
              <img src={typescriptIcon} alt="Typescript" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.12 * 1000}>
              <img src={jsIcon} alt="JavaScript" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.18 * 1000}>
              <img src={htmlIcon} alt="Html" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.19 * 1000}>
              <img src={cssIcon} alt="Css" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.20 * 1000}>
              <img src={boostrapIcon} alt="bootstrap" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.20 * 1000}>
              <img src={azure} alt="bootstrap" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.20 * 1000}>
              <img src={git} alt="bootstrap" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.20 * 1000}>
              <img src={gitHub} alt="bootstrap" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.20 * 1000}>
              <img src={visualStudio} alt="bootstrap" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.20 * 1000}>
              <img src={vsCode} alt="bootstrap" />
            </Fade>
          </div>
        </div>
      </div>
      <div className="about-image">
        <Fade direction="right" delay={0.21 * 1000}>
          <img src={Profile} alt="Harsh Ruhela" />
        </Fade>
      </div>
    </Container>
  )
}
