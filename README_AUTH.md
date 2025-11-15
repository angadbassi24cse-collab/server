Authentication endpoints (signup/signin)

This project exposes two simple endpoints for signup and signin (plain-text password storage - NOT secure, for demo only):

- POST /api/auth/signup
  - body: { email, password, name? }
  - creates a new `User` document (name optional; if not provided you can set it to a default in controller)

- POST /api/auth/signin
  - body: { email, password }
  - returns the user object (without password) when credentials match

Security note: passwords are stored as plain text per the developer request. For any real app, replace with hashing (bcrypt) and return a token (JWT) instead of the user record.
