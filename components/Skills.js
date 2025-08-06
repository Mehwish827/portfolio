// import { useEffect, useRef, useState } from "react";

// /**
//  * skillsData: array of { name, percent }.
//  * You can edit percents to reflect real proficiency.
//  */
// const skillsData = [
//   { name: "FTK Imager", percent: 85 },
//   { name: "Autopsy", percent: 88 },
//   { name: "EnCase", percent: 80 },
//   { name: "Sleuth Kit", percent: 75 },
//   { name: "Wireshark", percent: 82 },
//   { name: "Nmap", percent: 84 },
//   { name: "Kali Linux", percent: 86 },
//   { name: "Windows", percent: 90 },
//   { name: "C++", percent: 60 },
//   { name: "Basics Python", percent: 68 },
//   { name: "Networking", percent: 78 },
//   { name: "Network Protocols", percent: 72 },
//   { name: "Firewall Management", percent: 66 },
//   { name: "Blockchain Evidence Preservation", percent: 70 }
// ];

// // A small palette so each bar can have a different color (cycles)
// const fillColors = [
//   "bg-orange-500",
//   "bg-sky-400",
//   "bg-yellow-300",
//   "bg-lime-400",
//   "bg-cyan-400",
//   "bg-fuchsia-500",
//   "bg-emerald-400",
// ];

// export default function Skills() {
//   const containerRef = useRef(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const el = containerRef.current;
//     if (!el) return;

//     const obs = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setVisible(true);
//             obs.disconnect(); // animate once
//           }
//         });
//       },
//       { threshold: 0.25 }
//     );

//     obs.observe(el);
//     return () => obs.disconnect();
//   }, []);

//   return (
//     <section ref={containerRef} className="py-12">
//       <div className="max-w-4xl mx-auto px-4">
//         <h2 className="text-3xl md:text-4xl font-semibold text-center text-green-300 glow mb-6">
//           Skills
//         </h2>

//         <div className="flex flex-col md:flex-row gap-8 items-start">
//           {/* left decorative image / placeholder - you can replace with svg */}
//           <div className="hidden md:flex md:w-1/3 justify-center">
//             {/* Example placeholder - replace with real SVG/illustration */}
//             <div className="w-40 h-72 bg-white rounded-2xl shadow-lg flex items-center justify-center">
//               <div className="text-gray-700 text-sm">Illustration</div>
//             </div>
//           </div>

//           {/* skill bars column */}
//           <div className="w-full md:w-2/3 space-y-5">
//             {skillsData.map((skill, idx) => {
//               const colorClass = fillColors[idx % fillColors.length];
//               const delay = idx * 120; // stagger in ms
//               const width = visible ? `${skill.percent}%` : "0%";

//               return (
//                 <div key={skill.name} className="flex flex-col">
//                   <div className="flex justify-between mb-2 items-center">
//                     <div className="skill-label text-gray-200">{skill.name}</div>
//                     <div className="text-sm text-gray-400">{skill.percent}%</div>
//                   </div>

//                   <div className="skill-bar-track">
//                     <div
//                       className={`skill-bar-fill ${colorClass}`}
//                       style={{
//                         width,
//                         transitionDuration: "900ms",
//                         transitionDelay: `${delay}ms`
//                       }}
//                     />
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import { useEffect, useRef, useState } from "react";

// Skills data
const skillsData = [
  { name: "FTK Imager", percent: 85 },
  { name: "Autopsy", percent: 88 },
  { name: "EnCase", percent: 80 },
  { name: "Sleuth Kit", percent: 75 },
  { name: "Wireshark", percent: 82 },
  { name: "Nmap", percent: 84 },
  { name: "Kali Linux", percent: 86 },
  { name: "Windows", percent: 90 },
  { name: "C++", percent: 60 },
  { name: "Basics Python", percent: 68 },
  { name: "Networking", percent: 78 },
  { name: "Network Protocols", percent: 72 },
  { name: "Firewall Management", percent: 66 },
  { name: "Blockchain Evidence Preservation", percent: 70 }
];

// Hacker-style neon palette
const fillColors = [
  "bg-green-500 shadow-[0_0_10px_#00ff9d]",
  "bg-cyan-400 shadow-[0_0_10px_#00fff2]",
  "bg-purple-500 shadow-[0_0_10px_#c800ff]",
  "bg-yellow-300 shadow-[0_0_10px_#fff15c]",
  "bg-pink-500 shadow-[0_0_10px_#ff4cf5]",
  "bg-orange-500 shadow-[0_0_10px_#ffad33]",
  "bg-lime-400 shadow-[0_0_10px_#9dff00]",
];

export default function Skills() {
  const containerRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={containerRef} className="py-14 bg-black/90">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-green-400 mb-10 tracking-widest glow">
          SKILLS MATRIX
        </h2>

        <div className="flex flex-col md:flex-row gap-10 items-start">
          {/* Left illustration */}
          <div className="hidden md:flex md:w-1/3 justify-center">
            <div className="w-48 h-80 border-2 border-green-400 rounded-xl shadow-[0_0_20px_#00ff9d] flex items-center justify-center text-green-300 font-mono">
              <span>&lt;/&gt;</span>
            </div>
          </div>

          {/* Skills */}
          <div className="w-full md:w-2/3 space-y-7">
            {skillsData.map((skill, idx) => {
              const colorClass = fillColors[idx % fillColors.length];
              const delay = idx * 150;
              const width = visible ? `${skill.percent}%` : "0%";

              return (
                <div key={skill.name} className="flex flex-col">
                  <div className="flex justify-between mb-1 items-center">
                    <div className="text-green-300 font-mono">{skill.name}</div>
                    <div className="text-xs text-green-500 font-mono">{skill.percent}%</div>
                  </div>

                  <div className="w-full h-5 bg-green-950/40 rounded-lg overflow-hidden border border-green-800 shadow-inner">
                    <div
                      className={`${colorClass} h-full rounded-lg`}
                      style={{
                        width,
                        transition: "width 2.2s ease-out",
                        transitionDelay: `${delay}ms`
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
