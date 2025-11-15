const userService = require('../services/user.service');
const asyncHandler = require('../middleware/asyncHandler');

const createUser = asyncHandler(async (req, res) => {
  const user = await userService.createUser(req.body);
  if (user && user.password) delete user.password;
  res.status(201).json(user);
});

const listUsers = asyncHandler(async (req, res) => {
  const users = await userService.listUsers(req.query);
  const cleaned = users.map((u) => {
    if (u.password) delete u.password;
    return u;
  });
  res.json(cleaned);
});

const getUser = asyncHandler(async (req, res) => {
  const user = await userService.getUser(req.params.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  if (user && user.password) delete user.password;
  res.json(user);
});

const updateUser = asyncHandler(async (req, res) => {
  const user = await userService.updateUser(req.params.id, req.body);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  if (user && user.password) delete user.password;
  res.json(user);
});

const deleteUser = asyncHandler(async (req, res) => {
  const deleted = await userService.deleteUser(req.params.id);
  if (!deleted) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.status(204).send();
});

module.exports = { createUser, listUsers, getUser, updateUser, deleteUser };
