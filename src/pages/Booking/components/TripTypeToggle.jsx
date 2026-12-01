// src/pages/Booking/components/TripTypeToggle.jsx

export default function TripTypeToggle({ tripType, onChange }) {
  return (
    <div className="booking-trip-type">
      <button
        type="button"
        className={`trip-type-option ${
          tripType === "One Way" ? "active" : ""
        }`}
        onClick={() => onChange("One Way")}
        aria-pressed={tripType === "One Way"}
      >
        One Way
      </button>

      <button
        type="button"
        className={`trip-type-option ${
          tripType === "Road Trip" ? "active" : ""
        }`}
        onClick={() => onChange("Road Trip")}
        aria-pressed={tripType === "Road Trip"}
      >
        Road Trip
      </button>
    </div>
  );
}