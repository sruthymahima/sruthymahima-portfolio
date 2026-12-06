/* ------------------------------------------------------------------
   Sruthy Mahima Dance — website settings
   Shared by register.html (class registration) and the private admin page (Sruthy's login).
   ------------------------------------------------------------------ */
window.SMD_CONFIG = {
  // Paste the Google Apps Script "Web app URL" here (it ends in /exec).
  // See the setup notes at the top of registrations-backend.gs.
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbx4jQpj2kbrWEquWcM0PRa719uwDzPLCLfcfH0gHd03tZUece9lc8HD0_SJ0j7sw8MPyQ/exec",

  // Shown to students if the form can't reach the script, and used as a fallback.
  CONTACT_EMAIL: "sruthy.dancer@gmail.com",

  // Where in-person classes are held.
  VENUE_NAME: "D&T Studios",
  VENUE_ADDRESS: "Aqueduct St, Preston PR1 7JN",

  // Admission fee: Stripe payment link (https://buy.stripe.com/…). Empty = no payment step.
  PAYMENT_LINK: "https://buy.stripe.com/dRmfZj1Nh2pP1u6e2777O00",
  ADMISSION_FEE: "£15.00",

  // Sruthy's WhatsApp, international format, digits only (e.g. 447700900123).
  // When set, registrations are sent on WhatsApp after payment (email stays as a backup).
  WHATSAPP_NUMBER: "447442672899",

  // Optional extras (leave empty if not used)
  WEB3FORMS_KEY: "",
  FORM_ENDPOINT: ""
};
