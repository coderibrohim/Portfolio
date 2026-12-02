import { ArrowUpRight } from "lucide-react";
import StarMark from "./StarMark";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          <StarMark size={14} className="footer__star" />
          © {new Date().getFullYear()} Ibrohimjon Mamayusupov
        </p>
        <ul className="footer__links">
          <li>
            <a href="https://t.me/mahbubiy571i" target="_blank" rel="noopener noreferrer">
              Telegram <ArrowUpRight size={15} />
            </a>
          </li>
          <li>
            <a href="/Ibrohimjon_CV_yangilangan.pdf" target="_blank" rel="noopener noreferrer">
              CV <ArrowUpRight size={15} />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
