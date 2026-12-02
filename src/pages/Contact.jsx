import { motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, Send } from "lucide-react";

const Contact = () => {
  return (
    <section className="page page--contact">
      <div className="container">
        <motion.h1
          className="page-title"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Keling, bog‘lanamiz.
        </motion.h1>

        <p className="prose page__intro">
          Menda savolingiz bormi yoki hamkorlikni muhokama qilmoqchimisiz?
          Yangi loyihalar, qiziqarli g‘oyalar va imkoniyatlar haqida
          suhbatlashishdan mamnunman.
        </p>

        <p className="status">
          <span className="status__dot" />
          Open to new opportunities
        </p>

        <div className="contact-links">
          <a
            href="https://t.me/mahbubiy571i"
            target="_blank"
            rel="noopener noreferrer"
            className="clink"
          >
            <Send size={28} className="clink__icon" />
            <span className="clink__body">
              <small>Tez va qulay muloqot uchun</small>
              <strong>Telegram — @mahbubiy571i</strong>
            </span>
            <ArrowUpRight size={30} className="clink__arrow" />
          </a>

          <a
            href="/Ibrohimjon_CV_yangilangan.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="clink"
          >
            <ArrowDownToLine size={28} className="clink__icon" />
            <span className="clink__body">
              <small>PDF</small>
              <strong>Download My CV</strong>
            </span>
            <ArrowUpRight size={30} className="clink__arrow" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
