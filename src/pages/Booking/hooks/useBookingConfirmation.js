// src/pages/Booking/hooks/useBookingConfirmation.js
import { useEffect, useState } from "react";
import {
  collection,
  doc,
  onSnapshot,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { db } from "../../../firebase";

const auth = getAuth();

export function useBookingConfirmation() {
  const [showRideBookedPopup, setShowRideBookedPopup] = useState(false);
  const [acceptedBookingId, setAcceptedBookingId] = useState(null);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return undefined;

    const bookingsQuery = query(
      collection(db, "bookings"),
      where("uid", "==", user.uid)
    );

    const unsubscribe = onSnapshot(
      bookingsQuery,
      async (snapshot) => {
        for (const bookingDoc of snapshot.docs) {
          const booking = bookingDoc.data();
          const id = bookingDoc.id;

          if (
            booking.status === "Confirmed" &&
            booking.notificationShown !== true &&
            acceptedBookingId !== id
          ) {
            setAcceptedBookingId(id);
            setShowRideBookedPopup(true);

            try {
              await updateDoc(doc(db, "bookings", id), {
                notificationShown: true,
              });
            } catch (err) {
              console.error("Could not mark notification as shown:", err);
            }
          }
        }
      },
      (err) => console.error("Booking listener error:", err)
    );

    return () => unsubscribe();
  }, [acceptedBookingId]);

  return {
    showRideBookedPopup,
    closeRideBookedPopup: () => setShowRideBookedPopup(false),
  };
}