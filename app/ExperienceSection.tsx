// 'use client';

// export default function ExperienceSection() {
//   const experiences = [
//     {
//       title: 'Cybersecurity Intern',
//       company: 'ByTech IT Solutions',
//       date: 'July 2024 – Sept 2024',
//       details:
//         'Strengthened cybersecurity for software and web projects by conducting vulnerability assessments, implementing security protocols, and collaborating on threat analysis to ensure data integrity.',
//     },
//     {
//       title: 'Project Manager (Remote Internship)',
//       company: 'Enliven AI Solutions LLC',
//       date: '3 Months Internship',
//       details:
//         'Managed project pipelines, coordinated remote teams, and ensured timely delivery of client requirements during a fully remote internship.',
//     },
//   ];

//   return (
//     <>
//       <style jsx>{`
//         .experience-section {
//           max-width: 1200px;
//           margin: 3rem auto;
//           padding: 1rem;
//         }

//         .experience-title {
//           font-size: 1.8rem;
//           font-weight: 700;
//           text-align: center;
//           margin-bottom: 2rem;
//           background: linear-gradient(90deg, #4f46e5, #06b6d4);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//         }

//         .experience-grid {
//           display: grid;
//           gap: 1.5rem;
//           grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//         }

//         .experience-card {
//           background: rgba(255, 255, 255, 0.15);
//           border: 1px solid rgba(255, 255, 255, 0.2);
//           border-radius: 16px;
//           backdrop-filter: blur(16px);
//           -webkit-backdrop-filter: blur(16px);
//           box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
//           padding: 1.5rem;
//           color: #1e293b;
//           transition: transform 0.3s ease;
//         }

//         .experience-card:hover {
//           transform: translateY(-5px);
//         }

//         .experience-card h3 {
//           font-size: 1.2rem;
//           font-weight: 600;
//           margin-bottom: 0.3rem;
//         }

//         .experience-card .company {
//           font-size: 1rem;
//           font-weight: 500;
//           color: #4f46e5;
//           margin-bottom: 0.3rem;
//         }

//         .experience-card .date {
//           font-size: 0.85rem;
//           color: #64748b;
//           margin-bottom: 0.75rem;
//         }

//         .experience-card p {
//           font-size: 0.95rem;
//           line-height: 1.6;
//           color: #334155;
//         }

//         @media (max-width: 768px) {
//           .experience-title {
//             font-size: 1.5rem;
//           }
//         }
//       `}</style>

//       <section className="experience-section" id="experience">
//         <h2 className="experience-title">Experience</h2>
//         <div className="experience-grid">
//           {experiences.map((exp, index) => (
//             <div className="experience-card" key={index}>
//               <h3>{exp.title}</h3>
//               <div className="company">{exp.company}</div>
//               <div className="date">{exp.date}</div>
//               <p>{exp.details}</p>
//             </div>
//           ))}
//         </div>
//       </section>
//     </>
//   );
// }
'use client';

export default function ExperienceSection() {
  const experiences = [
    {
      title: 'Cybersecurity Intern',
      company: 'ByTech IT Solutions',
      date: 'July 2024 – Sept 2024',
      details:
        'Strengthened cybersecurity for software and web projects by conducting vulnerability assessments, implementing robust security protocols, and collaborating on threat analysis to ensure data integrity.',
    },
    {
      title: 'Project Manager',
      company: 'EnlivenAI Solutions LLC',
      date: 'April 18, 2025 – July 18, 2025',
      details:
        'Led multiple internal web-based projects including project planning, team coordination, and ensuring timely delivery. Demonstrated strong leadership, effective communication, and strategic problem-solving. Commended for managing cross-functional teams and meeting deadlines.',
    },
  ];

  return (
    <>
      <style jsx>{`
        .experience-section {
          max-width: 1200px;
          margin: 3rem auto;
          padding: 1rem;
        }

        .experience-title {
          font-size: 1.8rem;
          font-weight: 700;
          text-align: center;
          margin-bottom: 2rem;
          background: linear-gradient(90deg, #4f46e5, #06b6d4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .experience-grid {
          display: grid;
          gap: 1.5rem;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        }

        .experience-card {
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 16px;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
          padding: 1.5rem;
          color: #1e293b;
          transition: transform 0.3s ease;
        }

        .experience-card:hover {
          transform: translateY(-5px);
        }

        .experience-card h3 {
          font-size: 1.2rem;
          font-weight: 600;
          margin-bottom: 0.3rem;
        }

        .experience-card .company {
          font-size: 1rem;
          font-weight: 500;
          color: #4f46e5;
          margin-bottom: 0.3rem;
        }

        .experience-card .date {
          font-size: 0.85rem;
          color: #64748b;
          margin-bottom: 0.75rem;
        }

        .experience-card p {
          font-size: 0.95rem;
          line-height: 1.6;
          color: #334155;
        }

        .letter-image {
          margin-top: 2rem;
          text-align: center;
        }

        .letter-image img {
          max-width: 100%;
          height: auto;
          border-radius: 12px;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
        }

        @media (max-width: 768px) {
          .experience-title {
            font-size: 1.5rem;
          }
        }
      `}</style>

      <section className="experience-section" id="experience">
        <h2 className="experience-title">Experience</h2>
        <div className="experience-grid">
          {experiences.map((exp, index) => (
            <div className="experience-card" key={index}>
              <h3>{exp.title}</h3>
              <div className="company">{exp.company}</div>
              <div className="date">{exp.date}</div>
              <p>{exp.details}</p>
            </div>
          ))}
        </div>

        
      </section>
    </>
  );
}
