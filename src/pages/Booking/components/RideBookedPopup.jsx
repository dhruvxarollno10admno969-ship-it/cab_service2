// src/pages/Booking/components/RideBookedPopup.jsx

export default function RideBookedPopup({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="ride-popup-overlay">
      <div
        className="ride-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ride-popup-title"
      >
        <div className="ride-popup-icon">✓</div>
        <h2 id="ride-popup-title">Ride Booked!</h2>
        <p>Your ride has been accepted by the admin.</p>
        <button type="button" onClick={onClose}>
          Okay
        </button>
      </div>
    </div>
  );
}