const express = require("express");
const authMiddleWare = require("../middlewares/auth.middleware");
const interviewController = require("../controllers/interview.controller");
const interviewRouter = express.Router();

const upload = require("../middlewares/file.middleware");

interviewRouter.post(
  "/",
  authMiddleWare.authUser,
  upload.single("resume"),
  interviewController.generateInterviewReportController,
);

interviewRouter.get(
  "/report/:interviewId",
  authMiddleWare.authUser,
  interviewController.getInterviewReportByIdController,
);

interviewRouter.get(
  "/",
  authMiddleWare.authUser,
  interviewController.getAllInterviewReportsController,
);

module.exports = interviewRouter;
