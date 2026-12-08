
import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
  orderBy,
  query,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "../../firebase";

import {
  MessageSquareQuote,
  RefreshCw,
  Mail,
  Phone,
  CalendarDays,
  UserRound,
  Trash2,
} from "lucide-react";

import "./AdminFeedback.css";

function AdminFeedback() {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // ================= FETCH CONTACT ENQUIRIES =================

  const fetchFeedback = async () => {
    try {
      setLoading(true);
      setError("");

      const feedbackQuery = query(
        collection(db, "contactEnquiries"),
        orderBy("createdAt", "desc")
      );

      const snapshot = await getDocs(feedbackQuery);

      const feedbackData = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }));

      setFeedback(feedbackData);
    } catch (err) {
      console.error("Error loading contact enquiries:", err);

      setError(
        err.message || "Unable to load contact enquiries."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  // ================= DELETE ENQUIRY =================

  const handleDelete = async (enquiryId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this contact enquiry? This action cannot be undone."
    );

    if (!confirmed || deletingId) return;

    try {
      setDeletingId(enquiryId);
      setError("");

      // Delete selected enquiry from Firestore
      await deleteDoc(
        doc(db, "contactEnquiries", enquiryId)
      );

      // Immediately update the UI
      setFeedback((previousFeedback) =>
        previousFeedback.filter(
          (item) => item.id !== enquiryId
        )
      );

      console.log("Contact enquiry deleted successfully.");
    } catch (err) {
      console.error("Error deleting contact enquiry:", err);

      setError(
        err.message || "Unable to delete this enquiry. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // ================= FORMAT DATE =================

  const formatDate = (timestamp) => {
    if (!timestamp?.toDate) {
      return "Date unavailable";
    }

    return timestamp.toDate().toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // ================= UI =================

  return (
    <div className="admin-feedback-page">

      {/* HEADER */}

      <div className="admin-feedback-header">
        <div>
          <span className="admin-feedback-eyebrow">
            CUSTOMER EXPERIENCE
          </span>

          <h1>Contact Enquiries</h1>

          <p>
            Read customer messages and manage enquiries submitted
            through your website.
          </p>
        </div>

        <button
          type="button"
          className="feedback-refresh-btn"
          onClick={fetchFeedback}
          disabled={loading || Boolean(deletingId)}
        >
          <RefreshCw
            size={17}
            className={loading ? "feedback-spin" : ""}
          />

          Refresh
        </button>
      </div>

      {/* ERROR */}

      {error && (
        <div className="feedback-error">
          <strong>Something went wrong</strong>
          <span>{error}</span>
        </div>
      )}

      {/* LOADING */}

      {loading && (
        <div className="feedback-loading">
          <div className="feedback-loader" />

          <span>Loading contact enquiries...</span>
        </div>
      )}

      {/* EMPTY STATE */}

      {!loading && !error && feedback.length === 0 && (
        <div className="feedback-empty">
          <div className="feedback-empty-icon">
            <MessageSquareQuote size={28} />
          </div>

          <h2>No contact enquiries yet</h2>

          <p>
            When someone submits the Contact Us form on your
            website, their details will appear here.
          </p>
        </div>
      )}

      {/* ENQUIRY LIST */}

      {!loading && feedback.length > 0 && (
        <div className="admin-feedback-list">

          {feedback.map((item) => (
            <article
              className="admin-feedback-card"
              key={item.id}
            >

              {/* CUSTOMER DETAILS */}

              <div className="feedback-contact">

                {/* CUSTOMER NAME */}

                <div>
                  <span>
                    <UserRound size={14} />
                    CUSTOMER NAME
                  </span>

                  <strong>
                    {item.name || item.fullName || "Not provided"}
                  </strong>
                </div>

                {/* PHONE */}

                <div>
                  <span>
                    <Phone size={14} />
                    PHONE
                  </span>

                  <strong>
                    {item.phone || "Not provided"}
                  </strong>
                </div>

                {/* EMAIL */}

                <div>
                  <span>
                    <Mail size={14} />
                    EMAIL
                  </span>

                  <strong>
                    {item.email || "Not provided"}
                  </strong>
                </div>

                {/* SUBMITTED DATE */}

                <div>
                  <span>
                    <CalendarDays size={14} />
                    SUBMITTED
                  </span>

                  <strong>
                    {formatDate(item.createdAt)}
                  </strong>
                </div>

              </div>

              {/* CUSTOMER MESSAGE */}

              <div className="feedback-message">
                <MessageSquareQuote
                  size={20}
                  strokeWidth={1.5}
                />

                <div>
                  <span className="feedback-message-label">
                    CUSTOMER MESSAGE
                  </span>

                  <p>
                    {item.message || "No message provided."}
                  </p>
                </div>
              </div>

              {/* DELETE ACTION */}

              <div className="feedback-actions">
                <button
                  type="button"
                  className="feedback-delete"
                  onClick={() => handleDelete(item.id)}
                  disabled={Boolean(deletingId)}
                  aria-label={`Delete enquiry from ${item.name || "customer"}`}
                >
                  {deletingId === item.id ? (
                    <>
                      <span className="feedback-delete-spinner" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 size={16} />
                      Delete Enquiry
                    </>
                  )}
                </button>
              </div>

            </article>
          ))}

        </div>
      )}

    </div>
  );
}

export default AdminFeedback;
