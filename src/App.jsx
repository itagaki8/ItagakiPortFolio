import React from 'react';
import profilImg from "./assets/images/tery.jpeg"
// Composants SVG autonomes (aucune dépendance à installer)
const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const ExternalIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

export default function App() {
  const projects = [
    {
      title: "Smurb.io",
      description: "Web application for submitting academic topics in order to attribute automatcically directors and reviewers to students at the faculty of computer science of UPL.",
      tags: ["Express node.js", "ejs", "tailwind", "MongoDB"],
      github: "https://github.com/votre-username/projet-1"
    },
    {
      title: "Youconnect official web site",
      description: "The official web site of Youconnect, a new numerical services deliver in Lubumbashi.",
      tags: ["Html", "Bootsapp css"],
      github: "https://github.com/votre-username/projet-2"
    },
    {
      title: "Smurb.io-IA",
      description: "An academic topics similarities detector for UPL.",
      tags: ["Flask", "Sentence-transformer", "paraphrase-multilingual-mpnet-base-v2"],
      github: "https://github.com/votre-username/projet-3"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-500 selection:text-slate-900">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
            Terence Kasongo
          </span>
          <div className="flex gap-6 text-sm text-slate-400 font-medium">
            <a href="#about" className="hover:text-teal-400 transition">About</a>
            <a href="#skills" className="hover:text-teal-400 transition">Skills</a>
            <a href="#projects" className="hover:text-teal-400 transition">Projects</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-32 pb-20 px-6 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Photo de Profil */}
        <div className="relative group flex-shrink-0">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-500 to-blue-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
          <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-slate-800 bg-slate-900 flex items-center justify-center">
            <img 
              src={profilImg} 
              alt="Terence Kasongo Nsenga" 
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="hidden flex-col items-center justify-center text-slate-500 text-xs text-center p-4">
              <span>Photo de profil</span>
              <span className="text-[10px] mt-1">(Place ta photo dans /public/profile.png)</span>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-3">
            Terence Kasongo Nsenga
          </h1>
          <h2 className="text-xl font-semibold text-teal-400 mb-4">
           Analyst, Backend & Mobile Developer
          </h2>
          <p className="text-slate-400 text-base leading-relaxed mb-6 max-w-2xl">
            Hi there, I'm a backend and mobile developer passionate on implementing logical system by using M.E.R.N stack skills, building clear and pretty mobile interfaces.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a 
              href="https://github.com/itagaki8" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 rounded-lg font-medium transition border border-slate-700"
            >
              <GithubIcon className="w-5 h-5" /> GitHub
            </a>
            <a 
              href="https://www.linkedin.com/in/terence-kasongo-nsenga-b1614b362/?isSelfProfile=true" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white px-4 py-2.5 rounded-lg font-medium transition"
            >
              <LinkedinIcon className="w-5 h-5" /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Compétences */}
      <section id="skills" className="py-16 bg-slate-900/50 border-y border-slate-800/80">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-2xl font-bold text-white mb-8 text-center md:text-left">Compétences</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
              <h4 className="font-semibold text-lg text-white mb-2">Backend Development</h4>
              <p className="text-slate-400 text-sm">REST-FULL APIs architecture,logical implementations and DB ser.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="text-xs bg-slate-800 text-teal-300 px-2.5 py-1 rounded">Node.js</span>
                <span className="text-xs bg-slate-800 text-teal-300 px-2.5 py-1 rounded">Express</span>
                <span className="text-xs bg-slate-800 text-teal-300 px-2.5 py-1 rounded">MongoDB</span>
                <span className="text-xs bg-slate-800 text-teal-300 px-2.5 py-1 rounded">Django</span>
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
              <h4 className="font-semibold text-lg text-white mb-2">Mobile Development</h4>
              <p className="text-slate-400 text-sm">Building reactive and useful mobile interfaces</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="text-xs bg-slate-800 text-teal-300 px-2.5 py-1 rounded">Flutter</span>
                <span className="text-xs bg-slate-800 text-teal-300 px-2.5 py-1 rounded">Dart</span>
                <span className="text-xs bg-slate-800 text-teal-300 px-2.5 py-1 rounded">Mobile UI</span>
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
              <h4 className="font-semibold text-lg text-white mb-2">Frontend Web</h4>
              <p className="text-slate-400 text-sm">Curious on learning to create attractive web user interfaces</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="text-xs bg-slate-800 text-teal-300 px-2.5 py-1 rounded">React</span>
                <span className="text-xs bg-slate-800 text-teal-300 px-2.5 py-1 rounded">Tailwind CSS</span>
                <span className="text-xs bg-slate-800 text-teal-300 px-2.5 py-1 rounded">Angular</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projets */}
      <section id="projects" className="py-20 max-w-5xl mx-auto px-6">
        <h3 className="text-2xl font-bold text-white mb-8">Github projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <div key={idx} className="bg-slate-900 rounded-xl p-6 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between">
              <div>
                <h4 className="text-lg font-bold text-white mb-2">{proj.title}</h4>
                <p className="text-slate-400 text-sm mb-4 leading-relaxed">{proj.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {proj.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[11px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-800/60">
                <a 
                  href={proj.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs text-teal-400 hover:underline transition"
                >
                  <GithubIcon className="w-4 h-4" /> See the project on Github <ExternalIcon className="w-3 h-3 ml-auto" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}