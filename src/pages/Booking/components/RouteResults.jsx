// src/pages/Booking/components/RouteResults.jsx

export default function RouteResults({
  distance,
  duration,
  isRoadTrip,
  oneWayDistance,
  returnDistance,
}) {
  if (distance === null) return null;

  return (
    <>
      <div className="route-result">
        <div>
          <span>TOTAL DISTANCE</span>
          <strong>{distance.toFixed(1)} km</strong>
        </div>
        <div>
          <span>EST. TOTAL TIME</span>
          <strong>{duration} min</strong>
        </div>
      </div>

      {isRoadTrip && (
        <div className="route-result booking-route-legs">
          <div>
            <span>OUTBOUND</span>
            <strong>{oneWayDistance.toFixed(1)} km</strong>
          </div>
          <div>
            <span>RETURN</span>
            <strong>{returnDistance.toFixed(1)} km</strong>
          </div>
        </div>
      )}
    </>
  );
}