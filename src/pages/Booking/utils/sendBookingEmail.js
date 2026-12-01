// src/pages/Booking/utils/sendBookingEmail.js
import emailjs from "@emailjs/browser";

export async function sendBookingEmail(bookingId, bookingData) {
  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        booking_id: bookingId,
        trip_type: bookingData.tripType,
        status: bookingData.status,
        customer_name: bookingData.customer,
        customer_email: bookingData.email,
        customer_phone: bookingData.phone,
        pickup: bookingData.pickup,
        destination: bookingData.destination,
        date: bookingData.date,
        time: bookingData.time,
        return_time: bookingData.returnTime || "N/A",
        vehicle: bookingData.vehicle,
        passengers: bookingData.passengers,
        distance: bookingData.distance,
        duration: bookingData.duration,
        fare: bookingData.fare,
      },
      { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
    );
    console.log("Admin email sent successfully!");
  } catch (err) {
    // Booking remains saved in Firebase even if the email fails.
    console.error("EmailJS notification failed:", err);
  }
}