
import emailjs from "@emailjs/browser";

export async function sendContactEmail(enquiryId, enquiryData) {
  try {
    const response = await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID,
      {
        enquiry_id: enquiryId,
        customer_name: enquiryData.name,
        customer_email: enquiryData.email,
        customer_phone: enquiryData.phone,
        message: enquiryData.message,
        submitted_at: new Date().toLocaleString("en-IN"),
      },
      {
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      }
    );

    console.log("Contact email sent successfully:", response.status);

    return true;
  } catch (error) {
    console.error("Contact EmailJS error:", error);
    return false;
  }
}
