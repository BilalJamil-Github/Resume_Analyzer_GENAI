const jwt = require("jsonwebtoken");
const tokenBlackListModel = require("../models/blacklist.model");

async function authUser(req, res, next) {
  const token = req.cookies?.token;
  console.log("Middleware Runs");
  if (!token) {
    return res.status(401).json({
      messege: "Token Not Provided",
    });
  }

  const isTokenBlacklisted = await tokenBlackListModel.findOne({ token });
  if (isTokenBlacklisted) {
    return res.status(401).json({
      message: "Token is invalid",
    });
  }

  try {
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decodedToken;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid token.",
    });
  }
}

module.exports = { authUser };
