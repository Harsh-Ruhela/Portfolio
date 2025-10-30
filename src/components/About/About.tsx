import { Container } from "./styles";
import Profile from "../../assets/Animaed-Image.png";
import python from "../../assets/Dot Net.png";
import java from "../../assets/PostgreSQL.svg";
import sqlServer from "../../assets/SQLServer.png";
import htmlIcon from "../../assets/html-icon.svg";
import cssIcon from "../../assets/css-icon.svg";
import jsIcon from "../../assets/js-icon.svg";
// import nodeIcon from "../../assets/node-icon.svg";
import reactIcon from "../../assets/react-icon.svg";
import typescriptIcon from "../../assets/typescript-icon.svg";
import vueIcon from "../../assets/vue-icon.svg";
import boostrapIcon from "../../assets/bootstrap-icon.svg";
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
          <div className="education">
            <h3>Education:</h3>
            <h4> Bachelor of Technology (B.Tech)</h4>
            <p>Moradabad Institute of Technology, Moradabad </p>
            <p>July 2019 - June 2023 | 8 CGPA</p>
          </div>
        </Fade>
        <Fade direction="left" delay={550}>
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

        <Fade direction="left" delay={0.4 * 1000}>
          <h3>Skills:</h3>
        </Fade>
        <div className="hard-skills">
          <div className="hability">
            <Fade direction="up" delay={0.10 * 1000}>
              <img src={python} alt="python" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.10 * 1000}>
              <img src={sqlServer} alt="sqlServer" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.11 * 1000}>
              <img src={java} alt="java" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.12 * 1000}>
              <img src={jsIcon} alt="JavaScript" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.13 * 1000}>
              <img src={reactIcon} alt="React" />
            </Fade>
          </div>
          <div className="hability">
            <Fade direction="up" delay={0.14 * 1000}>
              <img src={typescriptIcon} alt="Typescript" />
            </Fade>
          </div>
          {/* <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={0.15 * 1000}>
              <img src={vueIcon} alt="Vue" />
            </ScrollAnimation>
          </div>
          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={0.16 * 1000}>
              <img src={wordpress} alt="Wordpress" />
            </ScrollAnimation>
          </div>
          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={0.17 * 1000}>
              <img src={shopify} alt="shopify" />
            </ScrollAnimation>
          </div> */}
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
