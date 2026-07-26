const { PDFParse } = require('pdf-parse');
const interviewReportModel = require("../models/interviewReport.model")
const generateInterviewReport = require("../services/ai.service");
/**
 * 
 * @Description Controller to generate interview report 
 */
async function generateInterviewReportController(req, res) {
    const parser = new PDFParse({ data: req.file.buffer });
    const resumeContent = await parser.getText();
    await parser.destroy();
    const { selfDescription, jobDescription } = req.body
    const interviewReportByAI = await generateInterviewReport({ resume: resumeContent.text, selfDescription, jobDescription });
    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAI
    });
    res.status(201).json({
        message: "Interview Report Generated Successfully!!",
        interviewReport
    })
}

/**
 * @description 
 */
async function getInterviewReportById(req, res) {
    const { interviewId } = req.params;
    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id });
    if (!interviewReport) {
        return res.status(404).json({ message: "Interview report not found" })
    }
    res.status(200).json({
        message: "interview report fetched successfully",
        interviewReport
    })
}


async function getAllInterviewReports(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("_id title matchScore createdAt");
    res.status(200).json({
        message: "Interview Reports Fetched Successfully!!",
        interviewReports
    })
}

async function deleteInterviewReportById(req, res) {
    const { interviewId } = req.params;
    const deletedReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id });
    if (!deletedReport) {
        return res.status(404).json({ message: "Couldnt find the report!" })
    }
    await interviewReportModel.deleteOne({ _id: interviewId, user: req.user.id })
    res.status(200).json({
        message: "Report Deleted Successfully!!",
        status: true
    })
}

module.exports = { generateInterviewReportController, getInterviewReportById, getAllInterviewReports, deleteInterviewReportById }