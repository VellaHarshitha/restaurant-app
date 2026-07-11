// 📧 MOCK EMAIL NOTIFIER
// Replace this with a real email service later — e.g. Nodemailer + Gmail,
// Resend, or SendGrid. Keep the function signature the same so you only
// need to swap the internals, not every place it's called from.

export const sendBookingNotification = (booking, type) => {
  const messages = {
    created: `Booking received for ${booking.name} on ${booking.date} at ${booking.time}. Awaiting confirmation.`,
    confirmed: `Booking CONFIRMED for ${booking.name} on ${booking.date} at ${booking.time}.`,
    cancelled: `Booking CANCELLED for ${booking.name} on ${booking.date} at ${booking.time}.`,
  };

  console.log("📧 [MOCK EMAIL] To:", booking.email);
  console.log("📧 [MOCK EMAIL] Message:", messages[type]);

  // TODO: plug real email service here, e.g.:
  // await resend.emails.send({ to: booking.email, subject: "...", html: "..." })
};
