// src/pages/Booking/components/BookingSummary.jsx
import { ArrowUpRight, MapPin } from "lucide-react";

export default function BookingSummary({
    pickup,
    destination,
    isRoadTrip,
    tripType,
    selectedVehicle,
    passengers,
    distance,
    duration,
    returnTime,
    fare,
    selectedPricePerKm,
    loading,
    vehiclesLoading,
    vehiclesCount,
    onSubmit,
}) {
    const isDisabled =
        loading || vehiclesLoading || !selectedVehicle || vehiclesCount === 0;

    return (
        <aside className="booking-summary">
            <div className="summary-top">
                <span>YOUR JOURNEY</span>
                <MapPin size={20} />
            </div>

            <div className="summary-route">
                <div className="summary-location">
                    <span className="summary-dot pickup-dot" />
                    <div>
                        <small>PICKUP</small>
                        <strong>{pickup || "Your pickup location"}</strong>
                    </div>
                </div>

                <div className="summary-line" />

                <div className="summary-location">
                    <span className="summary-dot destination-dot" />
                    <div>
                        <small>DESTINATION</small>
                        <strong>{destination || "Your destination"}</strong>
                    </div>
                </div>

                {isRoadTrip && (
                    <>
                        <div className="summary-line" />
                        <div className="summary-location">
                            <span className="summary-dot pickup-dot" />
                            <div>
                                <small>RETURN TO PICKUP</small>
                                <strong>{pickup || "Original pickup location"}</strong>
                            </div>
                        </div>
                    </>
                )}
            </div>

            <div className="summary-details">
                <div>
                    <span>Trip type</span>
                    <strong>{tripType}</strong>
                </div>
                <div>
                    <span>Vehicle</span>
                    <strong>{selectedVehicle?.name || "--"}</strong>
                </div>
                <div>
                    <span>Passengers</span>
                    <strong>{passengers}</strong>
                </div>
                <div>
                    <span>Distance</span>
                    <strong>
                        {distance !== null ? `${distance.toFixed(1)} km` : "--"}
                    </strong>
                </div>
                <div>
                    <span>Estimated time</span>
                    <strong>{duration !== null ? `${duration} min` : "--"}</strong>
                </div>
                {isRoadTrip && (
                    <div>
                        <span>Return time</span>
                        <strong>{returnTime || "--"}</strong>
                    </div>
                )}
            </div>

            <div className="summary-fare">
                <span>Estimated fare</span>
                <strong>{fare !== null ? `₹${fare}` : "--"}</strong>
                <small>
                    {selectedVehicle
                        ? `Base fare ₹${selectedVehicle.baseFare} + ₹${selectedPricePerKm}/km × ${distance !== null ? distance.toFixed(1) : "--"
                        } km`
                        : "Select an available car to view pricing"}
                </small>
            </div>

            <div className="confirm-bar">
                <button
                    type="submit"
                    className="confirm-booking"
                    disabled={isDisabled}
                    onClick={onSubmit}
                >
                    {loading ? "Submitting..." : "Continue Booking"}
                    {!loading && <ArrowUpRight size={19} />}
                </button>

                <p className="booking-note">
                    Final fare may vary based on the actual route and booking conditions.
                </p>
            </div>
        </aside>
    );
}