import React, { Suspense, lazy } from "react";

// Lazy Components
const About = lazy(() =>
  Promise.resolve({
    default: () => (
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          Hello! I'm a Frontend Developer passionate about building modern,
          responsive, and user-friendly web applications using React.js.
        </p>
      </section>
    ),
  })
);

const Projects = lazy(() =>
  Promise.resolve({
    default: () => (
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="card">
          <h3>Portfolio Website</h3>
          <p>Responsive React portfolio with smooth UI and routing.</p>
        </div>

        <div className="card">
          <h3>Weather App</h3>
          <p>Weather forecasting application using API integration.</p>
        </div>

        <div className="card">
          <h3>Currency Converter</h3>
          <p>Real-time currency conversion using JavaScript.</p>
        </div>
      </section>
    ),
  })
);

const Skills = lazy(() =>
  Promise.resolve({
    default: () => (
      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React.js</span>
          <span>Bootstrap</span>
          <span>GitHub</span>
        </div>
      </section>
    ),
  })
);

const Resume = lazy(() =>
  Promise.resolve({
    default: () => (
      <section id="resume" className="section">
        <h2>Resume</h2>

        <a
          href="https://drive.google.com/file/d/1Q3zFO55KR0TW2VfUXUYWzMfkqVItDVGA/view?usp=sharing"
          target="_blank"
          rel="noreferrer"
          className="btn"
        >
          Download Resume
        </a>  
      </section>
    ),
  })
);

const Contact = lazy(() =>
  Promise.resolve({
    default: () => (
      <section id="contact" className="section">
        <h2>Contact</h2>

        <p>Email: nausheensk@gmail.com</p>
        <p>Phone: +91 9876543210</p>
        <p>Location: Mumbai, India</p>
      </section>
    ),
  })
);

function App() {
  return (
    <>
      {/* CSS */}
      <style>
        {`
          *{
            margin:0;
            padding:0;
            box-sizing:border-box;
            scroll-behavior:smooth;
            font-family:Arial, sans-serif;
          }

          body{
            background:#f4f7fb;
            color:#333;
          }

          nav{
            background:#0f172a;
            padding:15px;
            position:sticky;
            top:0;
            z-index:1000;
          }

          nav ul{
            display:flex;
            justify-content:center;
            gap:25px;
            list-style:none;
            flex-wrap:wrap;
          }

          nav a{
            color:white;
            text-decoration:none;
            font-weight:bold;
          }

          nav a:hover{
            color:#38bdf8;
          }

          .hero{
            min-height:90vh;
            display:flex;
            flex-direction:column;
            justify-content:center;
            align-items:center;
            text-align:center;
            padding:20px;
            background:linear-gradient(to right,#0f172a,#1e293b);
            color:white;
          }

          .hero h1{
            font-size:3rem;
            margin-bottom:15px;
          }

          .hero p{
            font-size:1.2rem;
            max-width:700px;
          }

          .section{
            padding:60px 20px;
            max-width:1100px;
            margin:auto;
          }

          .section h2{
            text-align:center;
            margin-bottom:30px;
            color:#0f172a;
            font-size:2rem;
          }

          .card{
            background:white;
            padding:20px;
            margin:15px 0;
            border-radius:10px;
            box-shadow:0 4px 10px rgba(0,0,0,0.1);
          }

          .skills{
            display:flex;
            flex-wrap:wrap;
            justify-content:center;
            gap:15px;
          }

          .skills span{
            background:#0f172a;
            color:white;
            padding:10px 20px;
            border-radius:20px;
          }

          .btn{
            display:inline-block;
            padding:12px 25px;
            background:#0f172a;
            color:white;
            text-decoration:none;
            border-radius:5px;
            margin-top:10px;
          }

          .btn:hover{
            background:#1e40af;
          }

          footer{
            background:#0f172a;
            color:white;
            text-align:center;
            padding:20px;
          }

          img{
            width:220px;
            border-radius:50%;
            margin-bottom:20px;
            loading:lazy;
          }

          @media(max-width:768px){
            .hero h1{
              font-size:2rem;
            }

            nav ul{
              gap:12px;
            }

            .section{
              padding:40px 15px;
            }
          }
        `}
      </style>

      {/* Navbar */}
      <nav>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#resume">Resume</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <header className="hero">
       

        <h1>My Portfolio</h1>
        

        <p>
          Frontend Developer specializing in React.js, responsive websites,
          and modern UI/UX design.
        </p>
      </header>

      {/* Lazy Loaded Sections */}
      <Suspense fallback={<h1 style={{ textAlign: "center" }}>Loading...</h1>}>
        <About />
        <Projects />
        <Skills />
        <Resume />
        <Contact />
      </Suspense>

      {/* Footer */}
      <footer>
        <p>© 2026 My Portfolio | Built with React.js</p>
      </footer>
    </>
  );
}

export default App;