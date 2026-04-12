import React from "react";
import { FileText, MapPin, Phone } from "lucide-react";
const profilePic = "/Animesh_Mondal_Profile.jpg";
const resumePDF = "/Animesh_Mondal_IIT_Kharagpur.pdf";

const Hero = () => {
  return (
    <section id="about" className="py-12 md:py-20 lg:py-24">
      <div className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-12">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
            Hi, I'm{" "}
            <span className="text-blue-600 dark:text-blue-400 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              Animesh Mondal
            </span>
          </h1>
          <p className="text-xl md:text-2xl font-medium text-gray-600 dark:text-gray-300">
            Full-Stack Developer | Java, Python, MERN, FastAPI
          </p>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto md:mx-0 leading-relaxed">
            I'm an engineering student at IIT Kharagpur who loves the messy side
            of software development. While my coursework is in Instrumentation
            Engineering, my day-to-day involves building full-stack apps and
            wrestling with deployments. Whether it's configuring real-time APIs
            or keeping bare-metal servers alive for 10,000+ users, I enjoy
            building systems that actually work in production.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              <span>IIT Kharagpur, India</span>
            </div>
            <div className="hidden sm:block text-gray-300 dark:text-gray-600">
              •
            </div>
            <div className="flex items-center gap-1.5">
              <Phone className="w-4 h-4" />
              <span>(+91) 9316227078</span>
            </div>
            <div className="hidden sm:block text-gray-300 dark:text-gray-600">
              •
            </div>
            <a
              href="mailto:animeshtxt@gmail.com"
              className="flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              animeshtxt@gmail.com
            </a>
          </div>

          <div className="pt-6 flex items-center justify-center md:justify-start gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors shadow-sm shadow-blue-500/20"
            >
              View Projects
            </a>
            <a
              href="https://github.com/animeshtxt/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-medium transition-colors flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={resumePDF}
              className="px-6 py-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-900 dark:text-white font-medium transition-colors flex items-center gap-2"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Resume</span>
            </a>
          </div>
        </div>

        {/* Profile Picture */}
        <div className="shrink-0 flex justify-center md:justify-end">
          <div className="w-44 h-44 md:w-56 md:h-56 rounded-2xl overflow-hidden border-4 border-gray-100 dark:border-gray-800 shadow-md">
            <img
              src={profilePic}
              alt="Animesh Mondal"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
