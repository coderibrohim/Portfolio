import { Outlet, ScrollRestoration } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Asosiy qismga o‘tish
      </a>
      <header>
        <Navbar />
      </header>
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </MotionConfig>
  );
}

export default MainLayout;
