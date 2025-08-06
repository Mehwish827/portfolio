

// 'use client';

// export default function ProjectsCarousel() {
//   const projects = [
//     {
//       title: 'E-commerce DB using SQL',
//       desc: 'Optimized SQL DB with normalized tables and complex queries.',
//       year: '2022',
//     },
//     {
//       title: 'Data Recovery via Forensic Tools',
//       desc: 'Recovered deleted files using Autopsy, EnCase & FTK Imager.',
//       year: '2023',
//     },
//     {
//       title: 'Website Security with OWASP ZAP',
//       desc: 'Identified XSS, SQLi, CSRF and recommended remediations.',
//       year: '2024',
//     },
//     {
//       title: 'Android Reverse Shell Exploit',
//       desc: 'Created Android app demonstrating reverse shell via Metasploit.',
//       year: '2024',
//     },
//     {
//       title: 'Blockchain-based Evidence Preservation',
//       desc: 'Built a blockchain-based system using Hardhat, Solidity & IPFS.',
//       year: 'Final Year Project | 2025',
//     },
//     {
//       title: 'Website Security Assessment with OWASP ZAP',
//       desc: 'Full-scale testing and secure patch recommendation.',
//       year: 'Semester Project | 2024',
//     },
//   ];

//   return (
//     <>
//       <style jsx>{`
//         .projects-section {
//           max-width: 1200px;
//           margin: 3rem auto;
//           padding: 1rem;
//           overflow: hidden;
//         }

//         .projects-title {
//           font-size: 1.8rem;
//           font-weight: 700;
//           text-align: center;
//           margin-bottom: 1.5rem;
//           background: linear-gradient(90deg, #4f46e5, #06b6d4);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//         }

//         .carousel-wrapper {
//           overflow: hidden;
//           position: relative;
//         }

//         .carousel-track {
//           display: flex;
//           animation: scroll-left 9s linear infinite;
//           width: fit-content;
//           cursor: grab;
//         }

//         .carousel-track:active {
//           cursor: grabbing;
//         }

//         @keyframes scroll-left {
//           0% {
//             transform: translateX(0%);
//           }
//           100% {
//             transform: translateX(-50%);
//           }
//         }

//         .project-card {
//           min-width: 280px;
//           max-width: 320px;
//           margin-right: 1rem;
//           flex-shrink: 0;
//           background: rgba(255, 255, 255, 0.15);
//           border: 1px solid rgba(255, 255, 255, 0.2);
//           border-radius: 16px;
//           backdrop-filter: blur(16px);
//           -webkit-backdrop-filter: blur(16px);
//           box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
//           padding: 1.25rem;
//           color: #1e293b;
//           transition: transform 0.3s ease;
//         }

//         .project-card:hover {
//           transform: translateY(-5px);
//         }

//         .project-title {
//           font-weight: 600;
//           font-size: 1.1rem;
//           margin-bottom: 0.5rem;
//         }

//         .project-year {
//           font-size: 0.85rem;
//           color: #64748b;
//           margin-bottom: 0.75rem;
//         }

//         .project-desc {
//           font-size: 0.95rem;
//           color: #334155;
//           line-height: 1.6;
//         }

//         @media (max-width: 768px) {
//           .projects-title {
//             font-size: 1.5rem;
//           }

//           .carousel-track {
//             animation-duration: 10s;
//           }

//           .project-card {
//             min-width: 85vw;
//             max-width: 85vw;
//             margin-right: 0.75rem;
//           }
//         }
//       `}</style>

//       <section className="projects-section" id="projects">
//         <h2 className="projects-title">Projects</h2>
//         <div className="carousel-wrapper">
//           <div className="carousel-track">
//             {[...projects, ...projects].map((project, idx) => (
//               <div className="project-card" key={idx}>
//                 <h3 className="project-title">{project.title}</h3>
//                 <div className="project-year">{project.year}</div>
//                 <p className="project-desc">{project.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

'use client';

import { useRef, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProjectsCarousel() {
  const projects = [
    {
      title: 'E-commerce DB using SQL',
      desc: 'Optimized SQL DB with normalized tables and complex queries.',
      year: '2022',
    },
    {
      title: 'Data Recovery via Forensic Tools',
      desc: 'Recovered deleted files using Autopsy, EnCase & FTK Imager.',
      year: '2023',
    },
    {
      title: 'Website Security with OWASP ZAP',
      desc: 'Identified XSS, SQLi, CSRF and recommended remediations.',
      year: '2024',
    },
    {
      title: 'Android Reverse Shell Exploit',
      desc: 'Created Android app demonstrating reverse shell via Metasploit.',
      year: '2024',
    },
    {
      title: 'Blockchain-based Evidence Preservation',
      desc: 'Built a blockchain-based system using Hardhat, Solidity & IPFS.',
      year: 'Final Year Project | 2025',
    },
    {
      title: 'Website Security Assessment with OWASP ZAP',
      desc: 'Full-scale testing and secure patch recommendation.',
      year: 'Semester Project | 2024',
    },
  ];

  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let animationId: NodeJS.Timeout;
    let scrollAmount = 1;

    const autoScroll = () => {
      if (!paused) {
        track.scrollLeft += scrollAmount;
        if (track.scrollLeft >= track.scrollWidth / 2) {
          track.scrollLeft = 0;
        }
      }
      animationId = setTimeout(autoScroll, 15);
    };

    autoScroll();

    return () => clearTimeout(animationId);
  }, [paused]);

  const scrollByAmount = (amount: number) => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  return (
    <>
      <style jsx>{`
        .projects-section {
          max-width: 1200px;
          margin: 3rem auto;
          padding: 1rem;
          overflow: hidden;
        }

        .projects-title {
          font-size: 1.8rem;
          font-weight: 700;
          text-align: center;
          margin-bottom: 1.5rem;
          background: linear-gradient(90deg, #4f46e5, #06b6d4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .carousel-wrapper {
          position: relative;
        }

        .carousel-track {
          display: flex;
          overflow-x: auto;
          scroll-behavior: smooth;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .carousel-track::-webkit-scrollbar {
          display: none;
        }

        .project-card {
          min-width: 280px;
          max-width: 320px;
          margin-right: 1rem;
          flex-shrink: 0;
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 16px;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
          padding: 1.25rem;
          color: #1e293b;
          transition: transform 0.3s ease;
        }

        .project-card:hover {
          transform: translateY(-5px);
        }

        .project-title {
          font-weight: 600;
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
        }

        .project-year {
          font-size: 0.85rem;
          color: #64748b;
          margin-bottom: 0.75rem;
        }

        .project-desc {
          font-size: 0.95rem;
          color: #334155;
          line-height: 1.6;
        }

        .nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          cursor: pointer;
          padding: 0.5rem;
          z-index: 10;
        }

        .left-btn {
          left: -0.5rem;
        }

        .right-btn {
          right: -0.5rem;
        }

        @media (max-width: 768px) {
          .projects-title {
            font-size: 1.5rem;
          }

          .project-card {
            min-width: 85vw;
            max-width: 85vw;
            margin-right: 0.75rem;
          }

          .nav-btn {
            padding: 0.3rem;
          }
        }
      `}</style>

      <section
        className="projects-section"
        id="projects"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <h2 className="projects-title">Projects</h2>

        <div className="carousel-wrapper">
          <button
            className="nav-btn left-btn"
            onClick={() => scrollByAmount(-300)}
            aria-label="Scroll Left"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="carousel-track" ref={trackRef}>
            {[...projects, ...projects].map((project, idx) => (
              <div className="project-card" key={idx}>
                <h3 className="project-title">{project.title}</h3>
                <div className="project-year">{project.year}</div>
                <p className="project-desc">{project.desc}</p>
              </div>
            ))}
          </div>

          <button
            className="nav-btn right-btn"
            onClick={() => scrollByAmount(300)}
            aria-label="Scroll Right"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </section>
    </>
  );
}
