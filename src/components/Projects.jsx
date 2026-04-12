import React from "react";
import { ExternalLink } from "lucide-react";

const Projects = () => {
  const customProjects = [
    {
      title: "Video Calling Web Application",
      date: "Jan 2026 – Mar 2026",
      stack: ["React.js", "Node.js", "WebRTC", "Socket.IO", "Tailwind CSS"],
      points: [
        "Engineered a real-time video calling platform using WebRTC for P2P streaming & Socket.IO for signalling, achieving sub-200ms latency.",
        "Designed a dynamic and responsive UI with React.js & Tailwind CSS, supporting real-time chat, screen sharing, and media control.",
        "Deployed on AWS EC2, configuring Nginx as a reverse proxy with Let's Encrypt SSL.",
        "Automated testing and deployment using CI/CD workflows via GitHub Actions & self-hosted runners, reducing release time by 40%.",
      ],
      links: {
        github: "https://github.com/animeshtxt/Animo-Meet-Frontend",
        live: "https://meet.animeshm.dev/",
      },
    },
    {
      title: "Property Listing & Rental Platform",
      date: "Jan 2025 – May 2025",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mapbox"],
      points: [
        "Implemented location-based search feature using Mapbox and MongoDB, allowing users to find properties within a specific radius efficiently.",
        "Architected a secure Node.js backend using Joi package for strict request schema validation, preventing data corruption.",
        "Optimized media delivery by serving through Cloudinary CDN, achieving a 40% reduction in Largest Contentful Paint (LCP) scores.",
        "Implemented Role-Based Access Control (RBAC) with JWT to securely manage permissions for hosts, guests, and admins.",
      ],
      links: {
        github: "https://github.com/animeshtxt/Wanderlust",
        live: "https://wanderlust-z5ko.onrender.com/",
      },
    },
    {
      title: "Event Management Platform",
      date: "Sep 2024 – Mar 2025",
      stack: ["Node.js", "Express.js", "MongoDB", "Bootstrap"],
      points: [
        "Architected a high-concurrency Node.js backend for 10,000+ visitors, utilizing MongoDB compound indexing to cut query time by 60%.",
        "Engineered scalable REST APIs to process 1,000+ participant registrations, implementing strict server-side validation to protect data.",
        "Deployed a responsive, mobile-first UI using Bootstrap, employing client-side validation strategies to minimize unnecessary server load.",
      ],
      links: {
        live: "https://yip.iitkgp.ac.in/",
      },
    },
    {
      title: "General Championship 2025 (Inter Hall Opensoft)",
      date: "Mar 2025 – Apr 2025",
      stack: ["React.js", "TypeScript", "FastAPI", "PostgreSQL", "Material UI"],
      points: [
        "Addressed Deloitte's challenge to design an AI-driven conversational bot aimed at enhancing 35,000+ employee well-being.",
        "Collaborated within a cross-functional team to engineer a responsive conversational frontend using React.js, TypeScript, and Material UI.",
        "Created backend with FastAPI and PostgreSQL to process HR datasets and analyze mood data for personalized responses.",
        "Engineered reporting workflows and escalation logic to efficiently automate HR responses and reduce manual effort.",
      ],
      links: {
        // github: "https://github.com/animeshtxt",
      },
    },
  ];

  return (
    <section
      id="projects"
      className="py-16 border-t border-gray-200 dark:border-gray-800/60"
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-2">
        <span className="w-8 h-1 bg-blue-600 dark:bg-blue-500 rounded-full"></span>
        Featured Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {customProjects.map((project, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-[#151e2e] p-6 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col h-full hover:border-gray-300 dark:hover:border-gray-700 transition-colors group"
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {project.title}
              </h3>
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                {project.links?.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gray-900 dark:hover:text-white transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5"
                      fill="currentColor"
                    >
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  </a>
                )}
                {project.links?.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gray-900 dark:hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>

            <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
              {project.date}
            </div>

            <div className="flex flex-wrap gap-2 mb-6 text-xs">
              {project.stack.map((tech, sIdx) => (
                <span
                  key={sIdx}
                  className="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded font-medium border border-blue-100 dark:border-blue-800/30"
                >
                  {tech}
                </span>
              ))}
            </div>

            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-2 list-disc list-inside mt-auto">
              {project.points.map((point, pIdx) => (
                <li key={pIdx} className="leading-relaxed whitespace-pre-wrap">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
