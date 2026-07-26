const express = require('express');
const authMiddleware = require("../middlewares/auth.middleware")
const interviewController = require("../controllers/interview.controller")
const interviewRouter = express.Router();
const upload = require("../middlewares/file.middleware")
/**
 * @route POST /api/interview/
 * @description generate new interview report on the basis on info provided
 * @access private
 */

interviewRouter.post("/", authMiddleware.authUser, upload.single("resume"), interviewController.generateInterviewReportController)

/**
 * @route GET /api/interview/report/:interviewId
 * @description get interview report by interview id
 * @access private
 */
interviewRouter.get("/report/:interviewId", authMiddleware.authUser, interviewController.getInterviewReportById)

/**
 * @route GET /api/interview/
 * @description get all intreview reports of a user
 * @access private
 */
interviewRouter.get("/", authMiddleware.authUser, interviewController.getAllInterviewReports)
/**
 * @route DELETE /api/interview/report/:interviewId
 * @description delete a single interview report
 * @access private
 */
interviewRouter.delete("/report/:interviewId", authMiddleware.authUser, interviewController.deleteInterviewReportById)
module.exports = interviewRouter