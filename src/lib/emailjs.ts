import emailjs from "@emailjs/browser";

// A mock integration for emailjs
// The user should set NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
export const sendBookingEmail = async ({
  to_name,
  from_location,
  to_location,
  date,
  passengers,
  email,
}: {
  to_name: string;
  from_location: string;
  to_location: string;
  date: string;
  passengers: string;
  email: string;
}) => {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "default_service";
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "default_template";
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "default_public_key";

  // Provide a fallback or mock response if keys are missing but attempt anyway 
  // to avoid silently failing when testing locally without env variables.
  if (serviceId === "default_service") {
    console.warn("Using mock EmailJS since env vars are missing. Booking info:", {
      to_name, from_location, to_location, date, passengers, email
    });
    return new Promise((resolve) => setTimeout(() => resolve({ status: 200, text: "Mocked Success" }), 1000));
  }

  return emailjs.send(
    serviceId,
    templateId,
    {
      to_name,
      from_location,
      to_location,
      date,
      passengers,
      reply_to: email,
    },
    publicKey
  );
};
