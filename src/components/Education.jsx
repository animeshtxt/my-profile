import React from 'react';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  const education = [
    {
      institution: "Indian Institute of Technology (IIT) Kharagpur",
      location: "Kharagpur, India",
      degree: "B.Tech, Instrumentation Engineering",
      period: "2023 – 2027",
      current: true,
    },
    {
      institution: "Jawahar Navodaya Vidyalaya",
      location: "Kottayam, India",
      degree: "Class XII (CBSE)",
      period: "2023",
      current: false,
    },
    {
      institution: "Jawahar Navodaya Vidyalaya",
      location: "Birbhum, India",
      degree: "Class X (CBSE)",
      period: "2021",
      current: false,
    },
  ];

  return (
    <section id="education" className="py-16 border-t border-gray-200 dark:border-gray-800/60">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-2">
        <span className="w-8 h-1 bg-blue-600 dark:bg-blue-500 rounded-full"></span>
        Education
      </h2>

      <div className="space-y-4">
        {education.map((item, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-[#151e2e] rounded-xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="mt-0.5 p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">{item.institution}</h3>
                  {item.current && (
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">{item.degree}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{item.location}</p>
              </div>
            </div>
            <div className="text-sm font-medium text-gray-500 dark:text-gray-400 shrink-0 sm:text-right">
              {item.period}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
