import React from "react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: [
        "Java",
        "Python",
        "C",
        "TypeScript",
        "JavaScript",
        "HTML",
        "CSS",
      ],
    },
    {
      title: "Frameworks & Libraries",
      skills: [
        "React.js",
        "Next.js",
        "Node.js",
        "Express.js",
        "FastAPI",
        "Tailwind CSS",
        "Material UI",
        "Bootstrap",
      ],
    },
    {
      title: "Databases",
      skills: ["MongoDB", "MySQL", "PostgreSQL"],
    },
    {
      title: "DevOps & Cloud",
      skills: [
        "Docker",
        "Kubernetes",
        "NGINX",
        "CI/CD (GitHub Actions)",
        "AWS EC2",
        "Render",
        "Vercel",
      ],
    },
    {
      title: "Tools & Concepts",
      skills: [
        "Git",
        "GitHub",
        "Postman",
        "DSA",
        "REST API",
        "Authentication (JWT, OAuth)",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-16 border-t border-gray-200 dark:border-gray-800/60"
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-2">
        <span className="w-8 h-1 bg-blue-600 dark:bg-blue-500 rounded-full"></span>
        Technical Skills
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
        {skillCategories.map((category, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-[#151e2e] rounded-xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm"
          >
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2 text-xs">
              {category.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-3 py-1.5 bg-gray-50 dark:bg-[#1e293b] text-gray-700 dark:text-gray-300 rounded-md border border-gray-200 dark:border-gray-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
