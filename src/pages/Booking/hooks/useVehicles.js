// src/pages/Booking/hooks/useVehicles.js
import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../../firebase";
import { normalizeVehicle, isVehicleBookable } from "../utils/vehicleHelpers";

export function useVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [vehicleId, setVehicleId] = useState("");
  const [vehiclesLoading, setVehiclesLoading] = useState(true);
  const [vehiclesError, setVehiclesError] = useState("");

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "vehicles"),
      (snapshot) => {
        const list = snapshot.docs
          .map(normalizeVehicle)
          .filter(isVehicleBookable);

        setVehicles(list);
        setVehiclesError("");

        setVehicleId((currentId) =>
          list.some((v) => v.id === currentId)
            ? currentId
            : list[0]?.id || ""
        );

        setVehiclesLoading(false);
      },
      (err) => {
        console.error("Vehicles listener error:", err);
        setVehiclesError(
          "Could not load cars. Check your Firebase permissions and try again."
        );
        setVehiclesLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const selectedVehicle =
    vehicles.find((v) => v.id === vehicleId) || null;

  const handleVehicleChange = (id) => {
    if (!vehicles.some((v) => v.id === id)) return;
    setVehicleId(id);
  };

  return {
    vehicles,
    vehicleId,
    setVehicleId,
    selectedVehicle,
    vehiclesLoading,
    vehiclesError,
    handleVehicleChange,
  };
}