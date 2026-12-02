import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import StarMark from "./StarMark";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  // Sahifa almashganda menyu yopiladi
  useEffect(() => setIsOpen(false), [pathname]);

  return (
    <nav className="nav" aria-label="Asosiy navigatsiya">
      <div className="container nav__inner">
        <Link to="/" className="brand" aria-label="Bosh sahifa">
          <span className="brand__mark">
            <StarMark size={22} />
          </span>
          <span className="brand__text">
            <span className="brand__name">Ibrohimjon</span>
            <span className="brand__role">Frontend Developer</span>
          </span>
        </Link>

        <ul className="nav__links">
          {navItems.map(({ label, to }) => (
            <li key={to}>
              <NavLink to={to} className="nav__link">
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="nav__underline"
                        transition={{ type: "spring", stiffness: 500, damping: 40 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav__actions">
          <ThemeToggle />
          <Link to="/contact" className="btn btn--primary nav__cta">
            Let&apos;s Talk
            <ArrowUpRight size={17} />
          </Link>
          <button
            type="button"
            className="icon-btn nav__burger"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Menyuni yopish" : "Menyuni ochish"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="nav__sheet"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="container nav__sheet-list">
              {navItems.map(({ label, to }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      `sheet-link${isActive ? " is-active" : ""}`
                    }
                  >
                    {label}
                    <ArrowUpRight size={20} />
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
