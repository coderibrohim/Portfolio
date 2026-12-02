import { motion } from "framer-motion";
import ProjectRow from "../components/ProjectRow";
import { projects } from "../data/projects";

const Projects = () => {
  return (
    <section className="page">
      <div className="container">
        <motion.h1
          className="page-title"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Selected projects
          <sup>{String(projects.length).padStart(2, "0")}</sup>
        </motion.h1>

        <p className="prose page__intro">
          Men yaratgan loyihalar bilan tanishing. Har bir loyiha yangi bilimlar,
          tajriba va dasturlash mahoratimni rivojlantirish yo‘lidagi qadamdir.
        </p>

        <div className="rows">
          {projects.map((p) => (
            <ProjectRow key={p.name} project={p} />
          ))}
        </div>

        <p className="note">More projects and ideas coming soon.</p>
      </div>
    </section>
  );
};

export default Projects;
