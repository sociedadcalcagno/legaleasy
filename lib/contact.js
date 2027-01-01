const { sensitive } = require("../assets/safety");

function authorizedContact(body) {
  if (body?.contactConsent !== true || sensitive(body.message)) return null;
  const { name, email, phone, service, source, message, wantsAppointment, appointmentPreference } = body;
  const contact = { name, email, phone, service, source, message, wantsAppointment, appointmentPreference, contactConsent: true };
  if (body.fileConsent === true) {
    if (sensitive(body.documentText)) return null;
    const { documentName, documentReadable, documentType, documentExtension, documentFileBase64, documentText } = body;
    Object.assign(contact, { documentName, documentReadable, documentType, documentExtension, documentFileBase64, documentText, fileConsent: true });
  }
  return contact;
}

module.exports = { authorizedContact };
