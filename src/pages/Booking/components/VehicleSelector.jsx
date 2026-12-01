// src/pages/Booking/components/VehicleSelector.jsx
import { CarFront } from "lucide-react";

export default function VehicleSelector({
  vehicles,
  vehicleId,
  onSelect,
  loading,
  error,
  isRoadTrip,
}) {
  if (loading) {
    return <p className="vehicle-message">Loading available cars...</p>;
  }

  if (error) {
    return <p className="booking-error">{error}</p>;
  }

  if (vehicles.length === 0) {
    return (
      <div className="vehicle-empty">
        <CarFront size={28} />
        <p>No cars are available right now.</p>
        <small>Please check back later.</small>
      </div>
    );
  }

  return (
    <div className="vehicle-options">
      {vehicles.map((item) => {
        const price = isRoadTrip
          ? item.roadTripPricePerKm
          : item.oneWayPricePerKm;

        return (
          <button
            key={item.id}
            type="button"
            className={`vehicle-option ${
              vehicleId === item.id ? "selected" : ""
            }`}
            onClick={() => onSelect(item.id)}
            aria-pressed={vehicleId === item.id}
          >
            <div className="vehicle-info">
              <strong>{item.name}</strong>
              <span>{item.description}</span>
              <small>{item.seats}</small>
            </div>
            <div className="vehicle-price">₹{price}/km</div>
          </button>
        );
      })}
    </div>
  );
}