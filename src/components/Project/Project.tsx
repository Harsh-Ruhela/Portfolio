import { Container } from "./styles";
import githubIcon from "../../assets/github.svg"
// import DownloadApp from '../../assets/download.webp'
import externalLink from "../../assets/external-link.svg"
import { Flip } from "react-awesome-reveal";



export function Project() {
  return (
    <Container id="project">
      <h2>Professional Projects</h2>
      <div className="projects">

        <Flip direction="horizontal" duration={1200} triggerOnce>
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                {/* <a href="https://github.com/CodeVinayak/MultilingualVQA" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="GitHub" />
                </a> */}
                <a href="https://ekycapp.pantasign.com/" target="_blank" rel="noreferrer">
                  <img src={externalLink} alt="Visit site" /></a>
              </div>
            </header>
            <div className="body">
              <h3>Ekyc Application</h3>
              <p>
                A Web based application having full process to apply DSC (Digital Signature Certificate)
                using PAN or AADHAAR kyc including live video uploading, recieve payment from users and e-Sign the documents.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>Asp .Net Core</li>
                <li>Entit Framework</li>
                <li>React js</li>
                <li>Typescript</li>
                <li>PostgreSQL</li>
              </ul>
            </footer>
          </div>
        </Flip>

        <Flip direction="horizontal" duration={1200} triggerOnce>
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"> <title>Folder</title> <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path> </svg>
              <div className="project-links">
                {/* <a href="https://github.com/CodeVinayak/Serverless-Voting-Application" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="Visit site" /></a> */}
                <a href="https://dscapp.pantasign.com/" target="_blank" rel="noreferrer">
                  <img src={externalLink} alt="Visit site" />
                </a> 
                </div>
            </header>
            <div className="body">
              <h3>DSC Application</h3>
              <p> A web based application to mange the approvals of DSCs applied through Ekyc application and provide support to users who faces any issues while applying DSC. </p>
            </div>
            <footer> 
              <ul className="tech-list">
                <li>Asp .Net Core</li>
                <li>Entit Framework</li>
                <li>React js</li>
                <li>Typescript</li>
                <li>PostgreSQL</li>
              </ul>
              </footer>
          </div>
        </Flip>

        <Flip direction="horizontal" duration={1200} triggerOnce>
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b " strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><title>Folder</title> <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path> </svg>
              <div className="project-links">
                {/* <a href="https://github.com/CodeVinayak/AI-Chatbot-Assistant" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="Visit site" /> </a> */}
                <a href="https://crm.pantasign.com/" target="_blank" rel="noreferrer">
                  <img src={externalLink} alt="Visit site" /></a>
              </div>
            </header>
            <div className="body">
              <h3>CRM Application</h3>
              <p>
                A web based application to manage the leads and enquiry coming from different sources to establish a complete customer realationsip management process.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>Asp .Net Core</li>
                <li>MVC</li>
                <li>PostgreSQL</li>
              </ul>
            </footer>
          </div>
        </Flip>


        <Flip direction="horizontal" duration={1200} triggerOnce>
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b " stroke-width="1" stroke-linecap="round" stroke-linejoin="round" ><title>Folder</title><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
              <div className="project-links">
                {/* <a href="https://github.com/CodeVinayak/MediBook-Medical-Appointment-Scheduler-with-Health-History" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="Visit site" />
                </a> */}
                <a href="https://psspl.org" target="_blank" rel="noreferrer">
                  <img src={externalLink} alt="Visit site" />
                </a>
              </div>
            </header>
            <div className="body">
              <h3>RA Commission Application</h3>
              <p>A web based application to manage the commission of users, providing them a platform to analyze and claim their commission and get paid on time.</p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>Asp .Net Core</li>
                <li>Entit Framework</li>
                <li>React js</li>
                <li>Typescript</li>
                <li>PostgreSQL</li>
              </ul>
            </footer>
          </div>
        </Flip>

        <Flip direction="horizontal" duration={1200} triggerOnce>
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <title>Code</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                {/* <a href="https://github.com/CodeVinayak/Real-Time-Hand-Gesture-Driven-3D-Object-Manipulation" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="Visit site" />
                </a> */}
                <a href="" target="_blank" rel="noreferrer">
                  <img src={externalLink} alt="Visit site" />
                </a>
              </div>
            </header>
            <div className="body">
              <h3>Coating Application</h3>
              <p>A web based application to maintain and manage the process of coating of some highly precious metals on different elements.</p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>Asp .Net Core</li>
                <li>Entit Framework</li>
                <li>React js</li>
                <li>Typescript</li>
                <li>SQL Server</li>
              </ul>
            </footer>
          </div>
        </Flip>


      </div>


      <h2 className="mt-4">Personal Projects</h2>
      <div className="projects">

        <Flip direction="horizontal" duration={1200} triggerOnce>
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a href="https://github.com/Harsh-Ruhela/CricketClub" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="GitHub" />
                </a>
                {/* <a href="https://ekycapp.pantasign.com/" target="_blank" rel="noreferrer">
                  <img src={externalLink} alt="Visit site" /></a> */}
              </div>
            </header>
            <div className="body">
              <h3>Cricket Club</h3>
              <p>
                Cricket Club is an e-commerce platform to buy cricket equipments which is developed to attract cricket lovers and give them some tips to improve their game.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>Php</li>
                <li>Html</li>
                <li>CSS</li>
                <li>MySQL</li>
              </ul>
            </footer>
          </div>
        </Flip>

        <Flip direction="horizontal" duration={1200} triggerOnce>
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"> <title>Folder</title> <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path> </svg>
              <div className="project-links">
                <a href="" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="Visit site" /></a>
                {/* <a href="https://psspl.org/" target="_blank" rel="noreferrer">
                  <img src={externalLink} alt="Visit site" />
                </a>  */}
                </div>
            </header>
            <div className="body">
              <h3>Leafix</h3>
              <p> Developed a mobile based android application to identify the disease in plants through an easy to scan method and recommend remedies to cure them.</p>
            </div>
            <footer> 
              <ul className="tech-list">
                <li>Machine Learning</li>
                <li>Flutter</li>
                <li>Python</li>
              </ul>
              </footer>
          </div>
        </Flip>

        <Flip direction="horizontal" duration={1200} triggerOnce>
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b " strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><title>Folder</title> <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path> </svg>
              <div className="project-links">
                <a href="" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="Visit site" /> </a>
                {/* <a href="https://crm.pantasign.com/" target="_blank" rel="noreferrer">
                  <img src={externalLink} alt="Visit site" /></a> */}
              </div>
            </header>
            <div className="body">
              <h3>Adore Wear</h3>
              <p>
                Developed an interactive e-commerce web application to attract shoe buyers enabling the process user friendly.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>React js</li>
                <li>Html</li>
                <li>CSS</li>
                <li>Bootstrap</li>
              </ul>
            </footer>
          </div>
        </Flip>

        
      </div>
    </Container>
  );
}