// src/pages/Booking/components/PassengerControl.jsx
import { Minus, Plus } from "lucide-react";

export default function PassengerControl({
  passengers,
  maxPassengers,
  onDecrease,
  onIncrease,
  disabled,
}) {
  return (
    <div className="passenger-control">
      <button
        type="button"
        onClick={onDecrease}
        disabled={disabled || passengers === 1}
        aria-label="Decrease passengers"
      >
        <Minus size={18} />
      </button>

      <div>
        <strong>{passengers}</strong>
        <span>{passengers === 1 ? "Passenger" : "Passengers"}</span>
      </div>

      <button
        type="button"
        onClick={onIncrease}
        disabled={disabled || passengers >= maxPassengers}
        aria-label="Increase passengers"
      >
        <Plus size={18} />
      </button>
    </div>
  );
}