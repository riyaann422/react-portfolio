import "./App.css";

function App() {
  const projects = [
    {
      title: "Image Gallery",
      description:
        "Interactive image gallery built using JavaScript, DOM manipulation, and event handling.",
    },
    {
      title: "Silly Story Generator",
      description:
        "Fun random story generator using variables, functions, arrays, and conditionals.",
    },
    {
      title: "Sequence Animation",
      description:
        "Creative animation sequencing using Promises and asynchronous JavaScript.",
    },
    {
      title: "Bouncing Balls",
      description:
        "Canvas-based animation project featuring physics and object-oriented JavaScript.",
    },
    {
      title: "Web Forms",
      description:
        "User registration form with HTML5 validation and modern styling.",
    },
  ];

  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React.js",
    "Bootstrap",
    "Git & GitHub",
    "C Programming",
    "Java",
  ];

  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Portfolio</h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#resume">Resume</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Riya Ann Mathew</h1>

          <h3>Frontend Developer | React Enthusiast</h3>

          <p>
            Passionate Computer Science student building responsive,
            user-friendly and creative web applications.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">
              View Projects
            </a>

            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <p className="about-text">
          I am a passionate developer with an interest in web development,
          UI design, JavaScript, and React.js. I enjoy learning new
          technologies and building modern, responsive websites and
          applications.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section dark-section">
        <h2>Skills</h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <button className="project-btn">
                View Project
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Resume */}
      <section id="resume" className="section dark-section">
        <h2>Resume</h2>

        <p>Download my latest resume below.</p>

        <a href="/resume.pdf" download className="btn">
          Download Resume
        </a>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2>Contact</h2>

        <div className="contact-box">
          <p>📧 Email: riyaannmathew2006@gmail.com</p>
          <p>💻 GitHub: github.com/riyaann422</p>
          <p>🔗 LinkedIn: www.linkedin.com/in/riya-ann-mathew-972aa5326</p>
          <p>📍 Kerala, India</p>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Riya Ann Mathew | Portfolio Website</p>
      </footer>
    </div>
  );
}

export default App;


