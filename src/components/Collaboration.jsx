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
    <section className="flex flex-col gap-8">
      {contributions.map((item) => (
        <article
          key={item.name}
          className="flex flex-col border border-white/10 bg-neutral-950 p-6 transition-colors duration-300 hover:border-white/25">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                {item.category}
              </span>
              <h3 className="mt-2 text-2xl font-semibold text-white">
                {item.name}
              </h3>
            </div>

            <span className="shrink-0 border border-emerald-500/30 px-3 py-1 text-xs text-emerald-400">
              {item.status}
            </span>
          </div>

          <p className="mt-5 text-sm leading-7 text-neutral-400">
            {item.description}
          </p>

          <ul className="mt-5 flex flex-col gap-3">
            {item.highlights.map((highlight, index) => (
              <li
                key={index}
                className="flex gap-3 text-sm leading-6 text-neutral-300">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-500" />
                {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            {item.stack.map(({ name, icon: Icon }) => (
              <span
                key={name}
                title={name}
                className="inline-flex items-center gap-2 border border-white/10 px-3 py-2 text-xs text-neutral-400">
                <Icon className="text-sm" />
                {name}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/10 pt-5">
            {item.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-white transition-colors hover:text-emerald-400">
                {link.label}
                <FiArrowUpRight />
              </a>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
};

export default Collaboration;
