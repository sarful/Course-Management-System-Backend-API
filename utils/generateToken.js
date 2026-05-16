const jwt = require("jsonwebtoken");

// Generate a signed JWT that contains the logged-in user's id.
const generateToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d"
  });

module.exports = generateToken;
