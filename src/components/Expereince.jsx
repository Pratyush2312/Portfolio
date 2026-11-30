import React, { useState } from "react";
import veloopLogo from "../assets/Animation-VELoop-xJgvrjNN.gif";
import ventureLogo from "../assets/venture-launcher.svg";
import { IoIosArrowDown } from "react-icons/io";

const experiences = [
  {
    id: "venture-launcher",
    company: "Venture Launcher",
    role: "Frontend Developer Intern",
    logo: ventureLogo,
    logoClass: "bg-[#e4e4e7] p-1.5",
    duration: "Nov 2026 - Present",
    location: "Remote",
    description: [
      "Developing and enhancing frontend features for an AI-powered startup–investor platform using Next.js and TypeScript.",
      "Improving founder dashboards, profile management and account-specific feature access.",
      "Building reusable components and custom hooks while maintaining scalable frontend architecture.",
      "Collaborating with developers through GitHub pull requests, debugging and feature implementation.",
    ],
  },
  {
    id: "veloop-rewards",
    company: "Veloop Rewards",
    role: "Frontend Developer Intern",
    logo: veloopLogo,
    logoClass: "bg-[#e4e4e7] p-1.5",
    duration: "Aug 2026 - Sep 2026",
    location: "Remote",
    description: [
      'Redesigned the "Watch Ads" page of a live startup product using React, Vite, Bootstrap 5 and CSS Modules, with React Icons and Lucide for the UI.',
      "Built reusable, responsive components covering six UI states: loading, watching, verifying, success, completed and empty.",
      "Collaborated through Git and GitHub and prepared the frontend for production deployment.",
    ],
  },
];

const ExperienceCard = ({ experience }) => {
  const [showDescription, setShowDescription] = useState(false);

  return (
    <div className="flex flex-col">
      <div className="flex items-start gap-3 sm:gap-4">
        <div
          className={`h-12 w-12 shrink-0 overflow-hidden rounded-md sm:h-14 sm:w-14 ${
            experience.logoClass || ""
          }`}>
          <img
            src={experience.logo}
            alt={`${experience.company} logo`}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div>
            <h2 className="text-base font-semibold text-white sm:text-lg">
              {experience.company}
            </h2>

            <p className="text-xs text-[#93939C] sm:text-sm">
              {experience.role}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <button
              type="button"
              aria-expanded={showDescription}
              aria-controls={`${experience.id}-description`}
              aria-label={`${
                showDescription ? "Collapse" : "Expand"
              } ${experience.company} experience details`}
              onClick={() => setShowDescription((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs text-white/80 transition-colors hover:text-white sm:text-sm">
              {experience.duration}

              <IoIosArrowDown
                size={16}
                className={`text-[#93939C] transition-transform duration-300 ${
                  showDescription ? "rotate-180" : ""
                }`}
              />
            </button>

            <span className="text-xs text-[#93939C] sm:text-sm">
              {experience.location}
            </span>
          </div>
        </div>
      </div>

      {/* Expandable description */}
      <div
        id={`${experience.id}-description`}
        aria-hidden={!showDescription}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          showDescription
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}>
        <div className="overflow-hidden">
          <ul className="ml-4 mt-4 list-disc space-y-2 border-l border-white/10 pl-4 text-xs leading-relaxed text-[#93939C] sm:ml-7 sm:pl-5 sm:text-sm">
            {experience.description.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const Experience = () => {
  return (
    <section
      id="experience"
      className="flex flex-col gap-6 px-3 py-3 font-sans sm:px-5 md:px-6">
      {experiences.map((experience) => (
        <ExperienceCard key={experience.id} experience={experience} />
      ))}
    </section>
  );
};

export default Experience;
