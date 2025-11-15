const Contact = require('../models/contact.model');

async function createContact(data) {
  const c = new Contact(data);
  return c.save();
}

module.exports = { createContact };
