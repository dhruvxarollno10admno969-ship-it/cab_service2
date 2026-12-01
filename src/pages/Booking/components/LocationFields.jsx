// src/pages/Booking/components/LocationFields.jsx
import { MapPin, ArrowUpRight } from "lucide-react";
import TripTypeToggle from "./TripTypeToggle";

export default function LocationFields({
  tripType,
  onTripTypeChange,
  pickup,
  destination,
  onPickupChange,
  onDestinationChange,
  isRoadTrip,
  loading,
  onCalculateRoute,
  error,
  success,
}) {
  return (
    <div className="location-fields">
      <TripTypeToggle tripType={tripType} onChange={onTripTypeChange} />

      <label className="booking-location">
        <span className="booking-dot pickup-dot" />
        <div>
          <small>FROM</small>
          <input
            type="text"
            value={pickup}
            onChange={onPickupChange}
            placeholder="e.g. Phagwara"
            autoComplete="off"
            required
          />
        </div>
      </label>

      <div className="booking-location-line" aria-hidden="true" />

      <label className="booking-location">
        <span className="booking-dot destination-dot" />
        <div>
          <small>TO</small>
          <input
            type="text"
            value={destination}
            onChange={onDestinationChange}
            placeholder="e.g. Jalandhar"
            autoComplete="off"
            required
          />
        </div>
      </label>

      {isRoadTrip && (
        <div className="booking-return-info">
          <MapPin size={16} />
          <span>
            Return journey: {destination || "Destination"} →{" "}
            {pickup || "Pickup"}
          </span>
        </div>
      )}

      <button
        type="button"
        className="calculate-route"
        onClick={onCalculateRoute}
        disabled={loading}
      >
        {loading ? "Calculating route..." : "Calculate Route"}
        {!loading && <ArrowUpRight size={17} />}
      </button>

      {error && <p className="booking-error">{error}</p>}
      {success && <p className="booking-success">{success}</p>}
    </div>
  );
}