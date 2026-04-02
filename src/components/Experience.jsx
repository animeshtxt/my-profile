import React from "react";
import { Briefcase, Calendar } from "lucide-react";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-16 border-t border-gray-200 dark:border-gray-800/60"
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-2">
        <span className="w-8 h-1 bg-blue-600 dark:bg-blue-500 rounded-full"></span>
        Experience & Roles
      </h2>

      <div className="space-y-8">
        {/* Experience 1 */}
        <div className="relative pl-6 md:pl-0">
          <div className="hidden md:block absolute left-4 md:left-[8.5rem] top-2 bottom-[-2rem] w-px bg-gray-200 dark:bg-gray-800"></div>
          <div className="md:grid md:grid-cols-4 md:gap-8 items-start">
            <div className="mb-2 md:mb-0 text-sm text-gray-500 dark:text-gray-400 flex items-center md:justify-end gap-2 pr-6">
              <Calendar className="w-4 h-4 hidden md:block" />
              <span className="font-medium whitespace-nowrap">
                Jun 2025 – Aug 2025
              </span>
            </div>
            <div className="md:col-span-3 relative pb-8 md:pb-0">
              <div className="hidden md:block absolute -left-[2.1rem] top-1.5 w-3 h-3 bg-white dark:bg-[#0f172a] border-2 border-blue-500 dark:border-blue-400 rounded-full z-10"></div>

              <div className="bg-white dark:bg-[#151e2e] p-6 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Software Developer Intern (QA)
                </h3>
                <div className="text-blue-600 dark:text-blue-400 font-medium mb-4 text-sm flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  Enest Skilltech Pvt. Ltd.
                </div>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300 list-disc list-inside">
                  <li>
                    Identified, documented, and reported{" "}
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      100+ UI/UX bugs
                    </span>{" "}
                    and functionality issues, improving turnaround time by 25%.
                  </li>
                  <li>
                    Tested 30+ APIs using Postman, verifying endpoint responses,
                    status codes, request payloads, and error handling.
                  </li>
                  <li>
                    Performed functional, regression, integration, and smoke
                    testing to ensure stable releases during weekly cycles.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Experience 2 */}
        <div className="relative pl-6 md:pl-0">
          <div className="hidden md:block absolute left-4 md:left-[8.5rem] top-2 bottom-[-2rem] w-px bg-gray-200 dark:bg-gray-800"></div>
          <div className="md:grid md:grid-cols-4 md:gap-8 items-start">
            <div className="mb-2 md:mb-0 text-sm text-gray-500 dark:text-gray-400 flex items-center md:justify-end gap-2 pr-6">
              <Calendar className="w-4 h-4 hidden md:block" />
              <span className="font-medium whitespace-nowrap">
                Jul 2025 – Present
              </span>
            </div>
            <div className="md:col-span-3 relative pb-8 md:pb-0">
              <div className="hidden md:block absolute -left-[2.1rem] top-1.5 w-3 h-3 bg-white dark:bg-[#0f172a] border-2 border-blue-500 dark:border-blue-400 rounded-full z-10"></div>

              <div className="bg-white dark:bg-[#151e2e] p-6 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Public Relations Coordinator (Web)
                </h3>
                <div className="text-blue-600 dark:text-blue-400 font-medium mb-4 text-sm flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  Students' Branding and Relations Cell (SBRC), IIT Kharagpur
                </div>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300 list-disc list-inside">
                  <li>
                    Spearheaded the full-stack development lifecycle of the
                    official YIP and SBRC portals, mentoring a team of junior
                    developers.
                  </li>
                  <li>
                    Deployed both the websites on institute bare-metal servers,
                    with Apache2 as a reverse proxy to sustain{" "}
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      10,000+ unique visitors
                    </span>
                    .
                  </li>
                  <li>
                    Orchestrated the digital strategy for YIP 2025, optimizing
                    user registration funnel to drive a 30% YOY growth in
                    participation.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
