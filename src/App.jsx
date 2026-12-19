import { useState } from "react";
import heroImg from './assets/hero.png'
import './App.css'

function App() { const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="portfolio">

      
{/* Navigation */}
<nav className="navbar">

  <button
    type="button"
    className="menu-toggle"
    onClick={() => setMenuOpen(!menuOpen)}
    aria-label="Toggle navigation menu"
    aria-expanded={menuOpen}
    aria-controls="mobile-navigation"
  >
    {menuOpen ? "×" : "☰"}
  </button>

  <div
    id="mobile-navigation"
    className={`nav-links ${menuOpen ? "active" : ""}`}
  >
    <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
    <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
    <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
    <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
    <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
    <a href="#certifications" onClick={() => setMenuOpen(false)}>Certifications</a>
    <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
  </div>

</nav>


      {/* Hero Section */}
<section id="home" className="hero-section">

  <div className="hero-content">
    <p className="welcome">HELLO, I'M</p>

    <h1>Jeevitha Kumar</h1>

    <h2>Aspiring AI & ML Engineer</h2>

    <p className="hero-description">
      Computer Science Engineering graduate passionate
      about Python, Artificial Intelligence and Machine
      Learning. I love learning new technologies and
      building intelligent solutions.
    </p>
    </div>

    
<div className="hero-buttons">
  <a href="#projects" className="btn">
    Explore My Work
  </a>

  <a href="#contact" className="btn-outline">
    Contact Me
  </a>

  <a
  href="/Jeevitha_Kumar_Resume.pdf"
  download
  className="btn"
>
  Download Resume
</a>
</div>


</section>

{/* About Section */}

<section id="about" className="about-section">
  <h2>About Me</h2>

  <div className="about-container">
    <div className="about-text">
      <h3>Hello! I'm Jeevitha Kumar</h3>

      <p>
        I am a Computer Science Engineering graduate
        passionate about Artificial Intelligence,
        Machine Learning and Data Science.
      </p>

      <p>
        I have completed 6 months of internship
        experience at devMinds and Rooman Technologies,
        gaining practical exposure to Python, SQL,
        data preprocessing and data validation.
      </p>

      <p>
        I enjoy solving real-world problems, learning
        emerging technologies and developing
        intelligent solutions.
      </p>
    </div>

    <div className="about-details">
      <div className="project-card">
        <h3>Education</h3>
        <p>B.E. Computer Science Engineering</p>
        <p>ACS College of Engineering</p>
        <p>2021 – 2025</p>
      </div>

      <div className="project-card">
        <h3>Experience</h3>
        <p>6 Months of Internship</p>
        <p>devMinds – 1 Month</p>
        <p>Rooman Technologies – 5 Months</p>
      </div>

      <div className="project-card">
        <h3>Career Interest</h3>
        <p>Artificial Intelligence & Machine Learning</p>
        <p>Python | SQL | Data Science</p>
      </div>
    </div>
  </div>
</section>


      {/* Skills */}
      
{/* Technical Skills */}
<section id="skills" className="skills-section">
  <h2>Technical Skills</h2>

  <div className="skills-grid">

    <div className="skill-card">
      <h3>Programming</h3>
      <p>Python</p>
      <p>C</p>
      <p>SQL</p>
    </div>

    <div className="skill-card">
      <h3>Web Development</h3>
      <p>HTML</p>
      <p>CSS</p>
      <p>ReactJS</p>
    </div>

    <div className="skill-card">
      <h3>Data Analysis</h3>
      <p>Pandas</p>
      <p>NumPy</p>
      <p>Excel</p>
      <p>Power BI</p>
    </div>

    <div className="skill-card">
      <h3>AI & Machine Learning</h3>
      <p>Machine Learning</p>
      <p>Scikit-learn</p>
      <p>Data Preprocessing</p>
    </div>

    <div className="skill-card">
      <h3>Tools & Platforms</h3>
      <p>Git & GitHub</p>
      <p>MySQL</p>
      <p>Jupyter Notebook</p>
      <p>VS Code</p>
    </div>

  </div>
</section>


      
{/* Internship Experience */}
<section id="experience" className="experience-section">
  <h2>Internship Experience</h2>

  <div className="experience-grid">

    <div className="experience-card">
      <h3>Machine Learning Intern</h3>
      <h4>devMinds | Bengaluru</h4>
      <p className="duration">1 Month | On-site</p>

      <p>
        Gained practical exposure to machine learning concepts,
        Python programming and developing ML-based solutions.
      </p>

      <strong>Key Responsibilities</strong>
      <ul>
        <li>Explored machine learning algorithms and concepts.</li>
        <li>Worked with Python for data processing.</li>
        <li>Practised model development and analysis.</li>
      </ul>

      <p className="tech-stack">
        Python | Machine Learning | Scikit-learn
      </p>
    </div>

    <div className="experience-card">
      <h3>AI Data Quality Analyst Intern</h3>
      <h4>Rooman Technologies</h4>
      <p className="duration">5 Months | On-site</p>

      <p>
        Gained hands-on exposure to AI data quality,
        data validation and preprocessing workflows.
      </p>

      <strong>Key Responsibilities</strong>
      <ul>
        <li>Worked on data validation and quality checks.</li>
        <li>Performed data cleaning and preprocessing.</li>
        <li>Learned data standardisation techniques.</li>
        <li>Worked with AI and data quality workflows.</li>
      </ul>

      <p className="tech-stack">
        Python | SQL | Data Quality | Data Preprocessing
      </p>
    </div>

  </div>
</section>

{/* Projects Section */}
<section id="projects" className="projects-section">
  <h2>My Projects</h2>

  <div className="projects-grid">

    {/* Project 1 */}
    <div className="project-card">
      <h3>Predicting Cyber Attacks Using IDS</h3>

      <p>
        Developed a machine learning-based Intrusion
        Detection System to identify potential cyber
        attacks and classify suspicious network activity.
      </p>

      <h4>Key Features</h4>
      <ul>
        <li>Data preprocessing and analysis</li>
        <li>Machine learning-based attack detection</li>
        <li>Classification of network traffic</li>
      </ul>

      <div className="tech-stack">
        Python | Scikit-learn | Machine Learning
      </div>

      <a href="https://github.com/jeevitha-kumar2"
         target="_blank"
         rel="noreferrer"
         className="project-btn">
        View on GitHub
      </a>
    </div>

    {/* Project 2 */}
    <div className="project-card">
      <h3>Cervical Cancer Risk Analysis</h3>

      <p>
        Analysed healthcare data to explore cervical
        cancer risk factors using data processing,
        machine learning and visualisation techniques.
      </p>

      <h4>Key Features</h4>
      <ul>
        <li>Healthcare dataset analysis</li>
        <li>Data cleaning and preprocessing</li>
        <li>Data visualisation and insights</li>
      </ul>

      <div className="tech-stack">
        Python | Pandas | NumPy | Scikit-learn
      </div>

      <a href="https://github.com/jeevitha-kumar2"
         target="_blank"
         rel="noreferrer"
         className="project-btn">
        View on GitHub
      </a>
    </div>

    {/* Project 3 */}
    <div className="project-card">
      <h3>AI-Powered Data Validation</h3>

      <p>
        Worked on an IBM supply chain project focused
        on improving data quality through data
        validation and standardisation.
      </p>

      <h4>Key Features</h4>
      <ul>
        <li>Data quality validation</li>
        <li>Data standardisation</li>
        <li>Improved data consistency</li>
      </ul>

      <div className="tech-stack">
        AI | Data Quality | IBM
      </div>

      <a href="https://github.com/jeevitha-kumar2"
         target="_blank"
         rel="noreferrer"
         className="project-btn">
        View on GitHub
      </a>
    </div>

  </div>
</section>


{/* Certifications Section */}
<section id="certifications" className="certifications-section">
  <h2>Certifications</h2>

  <div className="certificates-grid">

    {/* Certificate 1 */}
    <div className="certificate-card">
      <h3>AI Data Quality Analyst</h3>
      <p>NCVET – Skill Competency Certificate</p>
      <a
        href="/certificates/ai-data-quality.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="btn"
      >
        View Certificate ↗
      </a>
    </div>

    {/* Certificate 2 */}
    <div className="certificate-card">
      <h3>Capgemini CRM</h3>
      <p>Capgemini Certification</p>
      <a
        href="/certificates/capgemini-crm.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="btn"
      >
        View Certificate ↗
      </a>
    </div>

    {/* Certificate 3 */}
    <div className="certificate-card">
      <h3>IIOT Internship</h3>
      <p>Industrial Internet of Things Internship</p>
      <a
        href="/certificates/iiot-internship.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="btn"
      >
        View Certificate ↗
      </a>
    </div>

    {/* Certificate 4 */}
    <div className="certificate-card">
      <h3>Machine Learning Internship</h3>
      <p>Machine Learning Internship Certificate</p>
      <a
        href="/certificates/ml-internship.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="btn"
      >
        View Certificate ↗
      </a>
    </div>

  </div>
</section>



{/* Contact Section */}
<section id="contact" className="contact-section">

  <h2>Let's Connect</h2>

  <p className="contact-description">
    I'm open to AI & ML opportunities, entry-level roles,
    learning opportunities and professional connections.
    Feel free to reach out!
  </p>

  <div className="contact-grid">

    <a
      href="mailto:jeevithakumar2025@gmail.com"
      className="contact-card"
    >
      <h3>📧 Email</h3>
      <p>jeevithakumar2025@gmail.com</p>
      <span>Send an Email ↗</span>
    </a>

    <a
      href="https://www.linkedin.com/in/jeevitha-kumar20251963/"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-card"
    >
      <h3>💼 LinkedIn</h3>
      <p>Connect with me professionally</p>
      <span>Visit LinkedIn ↗</span>
    </a>

    <a
      href="https://github.com/jeevitha-kumar2"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-card"
    >
      <h3>💻 GitHub</h3>
      <p>Explore my projects and repositories</p>
      <span>Visit GitHub ↗</span>
    </a>

  </div>

  <p className="contact-location">
    📍 Bengaluru, Karnataka, India
  </p>

</section>


      <footer>
        <p>© 2026 Jeevitha Kumar. Built with React.</p>
      </footer>

    </div>
  )
}

export default App

