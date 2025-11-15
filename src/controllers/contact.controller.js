const contactService = require('../services/contact.service');
const asyncHandler = require('../middleware/asyncHandler');

const postContact = asyncHandler(async (req, res) => {
  const created = await contactService.createContact(req.body);
  // return 201 with stored resource
  res.status(201).json(created);
});

module.exports = { postContact };
