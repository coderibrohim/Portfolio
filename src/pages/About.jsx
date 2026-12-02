import { motion } from "framer-motion";
import {
  ArrowDownToLine,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Layers3,
  Monitor,
} from "lucide-react";

const skills = [
  ["React", "Kutubxona"],
  ["Next.js", "Framework"],
  ["TypeScript", "Til"],
  ["JavaScript", "Til"],
  ["Tailwind CSS", "Stillar"],
  ["HTML", "Markup"],
  ["CSS", "Stillar"],
];

const highlights = [
  {
    icon: Code2,
    title: "Frontend Development",
    desc: "Modern va responsive web interfeyslar",
  },
  {
    icon: Layers3,
    title: "React Ecosystem",
    desc: "Component-based application development",
  },
  {
    icon: Monitor,
    title: "UI / UX Focus",
    desc: "Clean design va user experience",
  },
];

const About = () => {
  return (
    <section className="page">
      <div className="container">
        <motion.h1
          className="page-title"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          About me.
        </motion.h1>

        <div className="about-grid">
          <div>
            <h2 className="h2 about__lead">
              Building digital experiences with passion and purpose.
            </h2>

            <p className="prose">
              Salom! Men <strong>Ibrohimjon Mamayusupov</strong>, Frontend
              dasturchiman. Zamonaviy texnologiyalar yordamida
              foydalanuvchilarga qulay, chiroyli va samarali web sahifalar
              yarataman. Mening asosiy yo‘nalishim — tezkor va jozibador React
              hamda Next.js ilovalarini ishlab chiqish.
            </p>

            <dl className="facts">
              <div>
                <dt>
                  <GraduationCap size={18} /> Ta’lim
                </dt>
                <dd>
                  Najot Ta&apos;lim <span>IT Education</span>
                </dd>
              </div>
              <div>
                <dt>
                  <BriefcaseBusiness size={18} /> Yo‘nalish
                </dt>
                <dd>
                  Frontend Developer <span>Professional Focus</span>
                </dd>
              </div>
            </dl>

            <a
              href="/Ibrohimjon_CV_yangilangan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--lg"
            >
              <ArrowDownToLine size={19} />
              Download My CV
            </a>
          </div>

          <div>
            <h2 className="h3">Skills</h2>
            <ul className="skills">
              {skills.map(([name, kind]) => (
                <li key={name}>
                  <span>{name}</span>
                  <small>{kind}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h2 className="h3 about__what">What I do</h2>
        <div className="what">
          {highlights.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="what__item">
              <Icon size={24} />
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
