const userService = require('../services/user.service');
const userRepo = require('../repositories/user.repository');
const asyncHandler = require('../middleware/asyncHandler');

// Signup: create user with email and password (plain-text per request)
const signup = asyncHandler(async (req, res) => {
  const { email, password, name } = req.body;
  // set a default name if not provided
  const safeName = name || email.split('@')[0];
  const payload = { email, password, name: safeName };
  const user = await userService.createUser(payload);
  if (user && user.password) delete user.password;
  res.status(201).json(user);
});

// Signin: verify email/password and return user (without password)
const signin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await userRepo.findUserByEmail(email);
  if (!user || user.password !== password) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }
  if (user.password) delete user.password;
  res.json(user);
});

module.exports = { signup, signin };
