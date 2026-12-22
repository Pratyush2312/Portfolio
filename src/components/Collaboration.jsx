import React from "react";
import { FaReact, FaCss3Alt, FaNodeJs } from "react-icons/fa";
import { BsTypescript } from "react-icons/bs";
import { FiArrowUpRight } from "react-icons/fi";
import { SiGsap, SiExpress, SiMongodb } from "react-icons/si";

const contributions = [
  {
    name: "Tatva UI",
    status: "Contributor",
    category: "Open-Source Collaboration",
    description:
      "Collaborating on Tatva UI, a React component library focused on reusable, interactive, and visually engaging UI components.",
    highlights: [
      "Contributing to the development and improvement of reusable React components.",
      "Working on interactive UI elements, animations, and component styling.",
      "Improving component usability and consistency.",
      "Collaborating through Git and GitHub workflows.",
    ],
    stack: [
      { name: "React", icon: FaReact },
      { name: "TypeScript", icon: BsTypescript },
      { name: "CSS", icon: FaCss3Alt },
      { name: "GSAP", icon: SiGsap },
    ],
    links: [
      {
        label: "Check the library",
        url: "https://www.tattvaui.in",
      },
    ],
  },
  {
    name: "Open Agent",
    status: "2 PRs Merged",
    category: "Open-Source Contribution",
    description:
      "Contributing to an open-source AI chat application by improving its tooling and conversation experience through feature development and backend engineering.",
    highlights: [
      "Built an npm package information tool with validation, error handling, and unit tests.",
      "Improved chat title generation using the first user message and assistant response.",
      "Added regression tests and safeguards against automatic titles overwriting manual renames.",
      "Collaborated through GitHub issues, pull requests, code reviews, and Git workflows.",
    ],
    stack: [
      { name: "React", icon: FaReact },
      { name: "TypeScript", icon: BsTypescript },
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
    ],
    links: [
      {
        label: "Repository",
        url: "https://github.com/ankurdotio/open-agent",
      },
      {
        label: "PR #35 · npm package info",
        url: "https://github.com/ankurdotio/open-agent/pull/35",
      },
      {
        label: "PR #55 · Chat title generation",
        url: "https://github.com/ankurdotio/open-agent/pull/55",
      },
    ],
  },
];

const Collaboration = () => {
  return (
    <section id="collaboration" className="flex flex-col gap-8">
      {contributions.map((item) => (
        <article
          key={item.name}
          className="relative px-8 py-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-2xl font-semibold tracking-tight text-white">
              {item.name}
            </h3>

            <span className="shrink-0 rounded-lg border border-white/15 bg-neutral-950 px-3 py-1.5 text-sm text-neutral-400">
              {item.status}
            </span>
          </div>

          <p className="mt-5 text-base text-neutral-400">{item.category}</p>

          <p className="mt-5 text-base leading-7 text-neutral-200">
            {item.description}
          </p>

          <ul className="mt-5 flex flex-col gap-3">
            {item.highlights.map((highlight, index) => (
              <li
                key={index}
                className="flex gap-3 text-base leading-6 text-neutral-300">
                <span className="text-neutral-500">•</span>
                {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-5">
            <div className="flex flex-wrap items-center gap-4 text-neutral-400">
              {item.stack.map(({ name, icon: Icon }) => (
                <span key={name} title={name}>
                  <Icon className="text-xl" />
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-5">
              {item.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-base text-neutral-400 transition-colors hover:text-white">
                  {link.label}
                  <FiArrowUpRight />
                </a>
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
};

export default Collaboration;
