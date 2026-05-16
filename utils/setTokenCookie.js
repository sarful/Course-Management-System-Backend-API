const setTokenCookie = (res, token) => {
  const isProduction = process.env.NODE_ENV === "production";

  // Store the token in an httpOnly cookie so the browser can send it automatically.
  res.cookie("token", token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
};

module.exports = setTokenCookie;
