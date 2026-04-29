const express = require("express");
const authController = require("../controllers/auth.controller");
const authMiddleWare = require("../middlewares/auth.middleware");
const authRouter = express.Router();

authRouter.post("/register", authController.registerUserController);

authRouter.post("/login", authController.loginUserController);

authRouter.post("/logout", authController.logoutUserController);

authRouter.get(
  "/get-me",
  authMiddleWare.authUser,
  authController.getMeController,
);

module.exports = authRouter;
