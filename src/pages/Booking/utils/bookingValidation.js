// src/pages/Booking/utils/bookingValidation.js

export function getLocalToday() {
  const today = new Date();
  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
}

/**
 * Returns an error string, or null if everything is valid.
 */
export function validateBooking({
  pickup,
  destination,
  distance,
  returnDistance,
  returnDuration,
  isRoadTrip,
  selectedVehicle,
  date,
  time,
  returnTime,
  passengers,
}) {
  if (!pickup.trim() || !destination.trim()) {
    return "Please enter pickup and destination.";
  }

  if (distance === null || !Number.isFinite(distance)) {
    return "Please calculate the complete route before continuing.";
  }

  if (isRoadTrip && (returnDistance === null || returnDuration === null)) {
    return "Please calculate both legs of the Road Trip.";
  }

  if (!selectedVehicle) {
    return "Please select an available vehicle.";
  }

  if (!date || !time) {
    return "Please select your pickup date and time.";
  }

  if (date < getLocalToday()) {
    return "Pickup date cannot be in the past.";
  }

  if (isRoadTrip) {
    if (!returnTime) return "Please select your return time for the Road Trip.";
    if (returnTime <= time) {
      return "Return time must be later than pickup time on the same day.";
    }
  }

  if (passengers < 1 || passengers > selectedVehicle.maxPassengers) {
    return "Passenger count exceeds the selected car's capacity.";
  }

  return null;
}