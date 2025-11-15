const User = require('../models/user.model');

async function createUser(data) {
  const user = new User(data);
  return user.save();
}

async function findUserById(id) {
  return User.findById(id).lean();
}

async function findUsers(filter = {}, opts = {}) {
  return User.find(filter).limit(opts.limit || 100).skip(opts.skip || 0).lean();
}

async function findUserByEmail(email) {
  return User.findOne({ email }).lean();
}

async function updateUser(id, patch) {
  return User.findByIdAndUpdate(id, patch, { new: true }).lean();
}

async function deleteUser(id) {
  return User.findByIdAndDelete(id).lean();
}

module.exports = {
  createUser,
  findUserById,
  findUsers,
  findUserByEmail,
  updateUser,
  deleteUser,
};
