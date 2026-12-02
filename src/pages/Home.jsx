import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import ProjectRow from "../components/ProjectRow";
import { projects } from "../data/projects";

const EASE = [0.22, 1, 0.36, 1];

const reveal = (delay) => ({
  initial: { y: "110%" },
  animate: { y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});

const technologies = ["React", "JavaScript", "Tailwind CSS", "Next.js"];

const Home = () => {
  return (
    <>
      <section className="hero">
        <div className="tile-fade" aria-hidden="true">
          <div className="tile" />
        </div>

        <div className="container hero__inner">
          <p className="status">
            <span className="status__dot" />
            Available for opportunities
          </p>

          <h1 className="display">
            <span className="mask">
              <motion.span {...reveal(0.05)}>Ibrohimjon</motion.span>
            </span>
            <span className="mask">
              <motion.span {...reveal(0.18)}>Mamayusupov</motion.span>
            </span>
          </h1>

          <motion.div
            className="hero__meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div>
              <p className="role">Frontend Developer</p>
              <p className="lead">
                Men zamonaviy, tezkor va intuitiv foydalanuvchi interfeyslarini
                yaratishga ishtiyoqli dasturchiman. Har bir loyiha orqali dizayn
                va funksionallik o‘rtasidagi mukammal muvozanatni topishga
                intilaman.
              </p>
            </div>

            <div className="hero__actions">
              <Link to="/projects" className="btn btn--primary btn--lg">
                Loyihalarim
                <ArrowUpRight size={19} />
              </Link>
              <Link to="/contact" className="btn btn--ghost btn--lg">
                Bog‘lanish
              </Link>
              <a
                href="/Ibrohimjon_CV_yangilangan.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <ArrowDownToLine size={17} />
                CV yuklab olish
              </a>
            </div>
          </motion.div>

          <ul className="stack-line" aria-label="Ishlatadigan texnologiyalarim">
            {technologies.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2 className="h2">Latest work</h2>
            <Link to="/projects" className="text-link">
              Barcha loyihalar
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="rows">
            {projects.slice(0, 3).map((p) => (
              <ProjectRow key={p.name} project={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
