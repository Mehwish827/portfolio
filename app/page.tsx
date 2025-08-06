
'use client';
import ProjectsCarousel from './ProjectsCarousel';
import { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Linkedin } from 'lucide-react';
import ExperienceSection from './ExperienceSection';


export default function HomePage() {
  const [navVisible, setNavVisible] = useState(false);

  useEffect(() => {
    document.body.style.background = 'linear-gradient(135deg, #dbeafe, #fef9c3)';
  }, []);

  return (
    <>
      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: 'Segoe UI', Tahoma, sans-serif;
          color: #1e293b;
        }

        header {
          width: 100%;
          background: rgba(30, 41, 59, 0.85);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.2);
          position: sticky;
          top: 0;
          z-index: 50;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        }

        .container {
          max-width: 1200px;
          margin: auto;
          padding: 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo {
          font-weight: 700;
          font-size: 1.5rem;
          background: linear-gradient(90deg, #4f46e5, #06b6d4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        nav {
          display: flex;
          gap: 0.75rem;
        }

        nav a {
          padding: 0.5rem 1rem;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s ease;
          backdrop-filter: blur(6px);
        }

        nav a.cv {
          background: linear-gradient(135deg, #4f46e5, #06b6d4);
          color: white;
          box-shadow: 0 4px 10px rgba(79, 70, 229, 0.3);
        }

        nav a.projects,
        nav a.certificates {
          background: rgba(255, 255, 255, 0.15);
          color: #fff;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        nav a:hover {
          opacity: 0.85;
        }

        .menu-toggle {
          display: none;
          flex-direction: column;
          gap: 4px;
          cursor: pointer;
        }

        .menu-toggle span {
          width: 24px;
          height: 2px;
          background: #fff;
        }

        @media (max-width: 768px) {
          nav {
            display: none;
            flex-direction: column;
            gap: 0.5rem;
            background: rgba(255, 255, 255, 0.15);
            backdrop-filter: blur(16px);
            padding: 1rem;
            position: absolute;
            right: 1rem;
            top: 64px;
            border-radius: 8px;
          }

          nav.show {
            display: flex;
          }

          .menu-toggle {
            display: flex;
          }

          .intro {
            flex-direction: column;
            text-align: center;
          }
        }

        .intro,
        .about-section {
          max-width: 1200px;
          margin: 2rem auto;
          padding: 2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 2rem;
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          backdrop-filter: blur(20px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
          flex-wrap: wrap;
        }

        .intro img {
          width: 180px;
          height: 180px;
          object-fit: cover;
          border-radius: 50%;
          border: 4px solid rgba(255, 255, 255, 0.3);
        }

        .intro-text,
        .about-text {
          max-width: 600px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .cards-section {
          max-width: 1200px;
          margin: 2rem auto;
          padding: 1rem;
        }

        .card-grid {
          display: grid;
          gap: 1.5rem;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.15);
          border-radius: 16px;
          padding: 1.5rem;
          border: 1px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(14px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
          color: #1e293b;
        }

        .glass-card h2 {
          margin-bottom: 1rem;
          font-size: 1.25rem;
          background: linear-gradient(90deg, #4f46e5, #06b6d4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .glass-card ul {
          list-style-type: disc;
          margin-left: 1.25rem;
        }

        .contact-form {
          max-width: 800px;
          margin: 3rem auto;
          background: rgba(255, 255, 255, 0.1);
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
        }

        .contact-form h2 {
          margin-bottom: 1rem;
          font-size: 1.5rem;
          text-align: center;
        }

        .contact-form input,
        .contact-form textarea {
          width: 100%;
          padding: 0.75rem;
          margin-bottom: 1rem;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 8px;
        }

        .contact-form button {
          width: 100%;
          background: linear-gradient(135deg, #4f46e5, #06b6d4);
          color: white;
          padding: 0.75rem;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }

        .contact-form button:hover {
          background: linear-gradient(135deg, #4338ca, #0891b2);
        }
      `}</style>

      <header>
        <div className="container">
          <div className="logo">Hamza Qasim</div>
          <div className="menu-toggle" onClick={() => setNavVisible((prev) => !prev)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <nav className={navVisible ? 'show' : ''}>
            <a href="/cv.pdf" className="cv" download>
              CV
            </a>
            <a href="#projects" className="projects">
              Projects
            </a>
            <a href="/certificates" className="certificates">
              Certificates
            </a>
          </nav>
        </div>
      </header>

      <section className="intro">
        <img src="/hamza.jpg" alt="Hamza Profile Picture" />
        <div className="intro-text">
          <h1>Cybersecurity & Digital Forensics Graduate</h1>
          <p>
            Cybersecurity & Digital Forensics graduate with expertise in threat detection, forensic analysis,
            and ethical hacking. Proficient in tools like Autopsy, EnCase, and FTK Imager. Driven by a passion
            for securing digital infrastructures and preserving evidence with cutting-edge techniques.
          </p>
        </div>
      </section>

      <section className="about-section">
        <div className="about-text">
          <h1>About</h1>
          <p>
            Graduate in Cybersecurity and Digital Forensics with a solid foundation in cryptography, network
            security, malware analysis, and incident response. Proficient in forensic tools like Autopsy, FTK
            Imager, and EnCase, with hands-on experience in memory forensics, disk imaging, and penetration
            testing.
          </p>
        </div>
      </section>
  

      <section className="cards-section">
        <div className="card-grid">
          <div className="glass-card">
            <h2>Reach Out</h2>
            <p><Phone size={16} /> +92 301 6080712</p>
            <p><Mail size={16} /> hamzaworkes@gmail.com</p>
            <p>
              <Linkedin size={16} />{' '}
              <a href="https://www.linkedin.com/in/hamza-qasim-886801321" target="_blank">
                LinkedIn Profile
              </a>
            </p>
            <p><MapPin size={16} /> Bahawalpur, Punjab, Pakistan</p>
          </div>
           

          <div className="glass-card">
            <h2>Skills</h2>
            <ul>
              <li>FTK Imager</li>
              <li>Autopsy</li>
              <li>EnCase</li>
              <li>Sleuth Kit</li>
              <li>Wireshark</li>
              <li>Nmap</li>
              <li>Kali Linux</li>
              <li>Windows</li>
              <li>C++</li>
              <li>Basic Python</li>
              <li>Firewall Management</li>
              <li>Network Protocols</li>
              <li>Basics of Forensic Tools</li>
            </ul>
          </div>

          {/* <div className="glass-card" id="projects">
            <h2>Projects</h2>
            <ul>
              <li>
                <strong>E-commerce DB using SQL</strong><br />
                Optimized SQL DB with normalized tables and complex queries. (2022)
              </li>
              <li>
                <strong>Data Recovery via Forensic Tools</strong><br />
                Recovered deleted files using Autopsy, EnCase & FTK Imager. (2023)
              </li>
              <li>
                <strong>Website Security with OWASP ZAP</strong><br />
                Identified XSS, SQLi, CSRF and recommended remediations. (2024)
              </li>
              <li>
                <strong>Android Reverse Shell Exploit</strong><br />
                Created an Android app demonstrating reverse shell via Metasploit. (2024)
              </li>
            </ul>
          </div> */}
        </div>
         <ProjectsCarousel />
         <ExperienceSection />
      </section>

      <section className="contact-form">
        <h2>Contact Me</h2>
        <form action={`https://wa.me/923056865933`} target="_blank">
          <input type="text" name="name" placeholder="Your Name" required />
          <textarea name="message" placeholder="Your Message" rows={5} required />
          <button type="submit">Message on WhatsApp</button>
        </form>
      </section>
      
    </>
  );
}
