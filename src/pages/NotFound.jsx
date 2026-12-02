import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const NotFound = () => {
  return (
    <section className="page page--contact">
      <div className="container">
        <h1 className="page-title">404</h1>
        <p className="prose page__intro">
          Bunday sahifa topilmadi. Manzil o‘zgargan yoki noto‘g‘ri yozilgan
          bo‘lishi mumkin.
        </p>
        <Link to="/" className="btn btn--primary btn--lg">
          Bosh sahifaga qaytish
          <ArrowUpRight size={19} />
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
