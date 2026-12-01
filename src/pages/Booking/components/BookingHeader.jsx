import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function BookingHeader() {
  return (
    <header className="booking-header">
      <div className="booking-header-inner">
        <Link to="/" className="booking-back">
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <span className="booking-brand">
          MANZILL <span>777</span>
        </span>
      </div>
    </header>
  );
}