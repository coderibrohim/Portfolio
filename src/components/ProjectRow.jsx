import { ArrowUpRight } from "lucide-react";

function ProjectRow({ project }) {
  const { number, name, category, desc, tech, link, icon: Icon } = project;

  return (
    <a
      className="prow"
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} — jonli demo (yangi oynada ochiladi)`}
    >
      <span className="prow__num">{number}</span>

      <span className="prow__title">
        <span className="prow__icon">
          <Icon size={22} />
        </span>
        <span>
          <strong>{name}</strong>
          <em>{category}</em>
        </span>
      </span>

      <span className="prow__desc">{desc}</span>

      <span className="prow__tech">
        {tech.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </span>

      <ArrowUpRight className="prow__arrow" size={26} />
    </a>
  );
}

export default ProjectRow;
