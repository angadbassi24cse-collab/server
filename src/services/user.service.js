const userRepo = require('../repositories/user.repository');

async function createUser(payload) {
  const existing = await userRepo.findUserByEmail(payload.email);
  if (existing) {
    const err = new Error('Email already in use');
    err.status = 400;
    throw err;
  }
  return userRepo.createUser(payload);
}

async function listUsers(query = {}) {
  const limit = Math.min(parseInt(query.limit, 10) || 100, 1000);
  const skip = parseInt(query.skip, 10) || 0;
  return userRepo.findUsers({}, { limit, skip });
}

async function getUser(id) {
  const user = await userRepo.findUserById(id);
  if (!user) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }
  return user;
}

async function updateUser(id, patch) {
  const user = await userRepo.updateUser(id, patch);
  if (!user) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }
  return user;
}

async function deleteUser(id) {
  const user = await userRepo.deleteUser(id);
  if (!user) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }
  return user;
}

async function findByEmailOrName(identifier) {
  if (!identifier) return null;
  // try email first
  const byEmail = await userRepo.findUserByEmail(identifier);
  if (byEmail) return byEmail;

  // fallback: try matching by name (return first match)
  const matches = await userRepo.findUsers({ name: identifier }, { limit: 1, skip: 0 });
  if (matches && matches.length > 0) return matches[0];
  return null;
}

module.exports = { createUser, listUsers, getUser, updateUser, deleteUser, findByEmailOrName };
