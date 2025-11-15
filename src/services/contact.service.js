const contactRepo = require('../repositories/contact.repository');

async function createContact(payload) {
  // minimal sanitization/logic can go here before persisting
  const toSave = {
    firstName: payload.firstName,
    lastName: payload.lastName,
    email: payload.email,
    message: payload.message,
  };
  if (payload.meta) toSave.meta = payload.meta;

  return contactRepo.createContact(toSave);
}

module.exports = { createContact };
