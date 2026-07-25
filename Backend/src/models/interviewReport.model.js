const mongoose = require('mongoose');
const technicalQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, 'Technical question is required']
    },
    intention: {
        type: String,
        required: [true, 'Intention is required']
    },
    answer: {
        type: String,
        required: [true, 'Answer is Required']
    }
}, {
    _id: false
})

const preperationPlanSchema = new mongoose.Schema({
    day: {
        type: Number,
        required: [true, 'Day is required!']
    },
    focus: {
        type: String,
        required: [true, 'Focus is required!']
    },
    tasks: [{
        type: String,
        required: [true, 'Tasks are required!']
    }]
}, {
    _id: false
})
const behavioralQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, 'Question is Required!']
    },
    intention: {
        type: String,
        required: [true, 'Intenstion is required!']
    },
    answer: {
        type: String,
        required: [true, 'Answer is required!']
    }
}, {
    _id: false
})
const skillGaps = new mongoose.Schema({
    skill: {
        type: String,
        required: [true, 'Skill is required!']
    },
    severity: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        required: [true, 'Severity is required!']
    }
}, {
    _id: false
})
const interviewReportSchema = new mongoose.Schema({
    jobDescription: {
        type: String,
        required: [true, 'Description Is Must!']
    },
    resume: {
        type: String
    },
    sefDescription: {

    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100
    },
    technicalQuestion: [technicalQuestionSchema],
    behavioralQuestion: [behavioralQuestionSchema],
    skillGaps: [skillGaps],
    preperationPlan: [preperationPlanSchema],
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    },
    title: {
        type: String,
        required: [true, 'Title is required!']
    }
}, {
    timestamps: true
})
const interviewReportModel = mongoose.model('interviewReports', interviewReportSchema)
module.exports = interviewReportModel