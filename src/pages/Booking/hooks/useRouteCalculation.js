// src/pages/Booking/hooks/useRouteCalculation.js
import { useState } from "react";
import { getCoordinates, getDrivingRoute } from "../utils/routeApi";

export function useRouteCalculation(isRoadTrip) {
  const [oneWayDistance, setOneWayDistance] = useState(null);
  const [oneWayDuration, setOneWayDuration] = useState(null);
  const [returnDistance, setReturnDistance] = useState(null);
  const [returnDuration, setReturnDuration] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const clearRoute = () => {
    setOneWayDistance(null);
    setOneWayDuration(null);
    setReturnDistance(null);
    setReturnDuration(null);
  };

  const calculate = async (pickup, destination) => {
    if (!pickup.trim() || !destination.trim()) {
      setError("Enter both pickup and destination.");
      return;
    }

    setLoading(true);
    setError("");
    clearRoute();

    try {
      const pickupCoords = await getCoordinates(pickup.trim());
      const destCoords = await getCoordinates(destination.trim());

      const outbound = await getDrivingRoute(pickupCoords, destCoords);
      setOneWayDistance(outbound.distance);
      setOneWayDuration(outbound.duration);

      if (isRoadTrip) {
        const back = await getDrivingRoute(destCoords, pickupCoords);
        setReturnDistance(back.distance);
        setReturnDuration(back.duration);
      }
    } catch (err) {
      clearRoute();
      setError(
        err.message || "Something went wrong while calculating the route."
      );
    } finally {
      setLoading(false);
    }
  };

  return {
    oneWayDistance,
    oneWayDuration,
    returnDistance,
    returnDuration,
    loading,
    error,
    setError,
    clearRoute,
    calculate,
  };
}