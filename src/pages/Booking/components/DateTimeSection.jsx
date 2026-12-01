// src/pages/Booking/components/DateTimeSection.jsx
import { getLocalToday } from "../utils/bookingValidation";

export default function DateTimeSection({
  date,
  time,
  returnTime,
  isRoadTrip,
  onDateChange,
  onTimeChange,
  onReturnTimeChange,
}) {
  return (
    <>
      <div className="booking-date-row">
        <label>
          <small>DATE</small>
          <input
            type="date"
            min={getLocalToday()}
            value={date}
            onChange={onDateChange}
            required
          />
        </label>

        <label>
          <small>PICKUP TIME</small>
          <input
            type="time"
            value={time}
            onChange={onTimeChange}
            required
          />
        </label>

        {isRoadTrip && (
          <label className="booking-return-time">
            <small>RETURN TIME (SAME DAY)</small>
            <input
              type="time"
              value={returnTime}
              min={time || undefined}
              onChange={onReturnTimeChange}
              required
            />
          </label>
        )}
      </div>

      {isRoadTrip && (
        <p className="booking-field-hint">
          Select a return time later than your pickup time. Road Trips must
          return on the same date.
        </p>
      )}
    </>
  );
}