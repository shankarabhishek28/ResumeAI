import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import { LogoIcon } from "../../../../components/Icons";
import { useAuth } from "../../../../hooks/useAuth";
import "../style/interview.scss";
import { useInterview } from "../hooks/useInterview";
// SVGs and Icons
const BackIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
    </svg>
);

const CodeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
    </svg>
);

const BrainIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.467 5.99 5.99 0 0 0-1.925.354 3.75 3.75 0 0 0-2.133 3.414A3.75 3.75 0 0 0 12 18Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18V9.75M12 9.75a3.75 3.75 0 0 1 3.75-3.75H18m-6 3.75a3.75 3.75 0 0 0-3.75-3.75H6" />
    </svg>
);

const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75M9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z" />
    </svg>
);

const ChevronDown = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
    </svg>
);

const LightbulbIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.062 12.062 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
    </svg>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
);

const Interview = () => {
    const { interviewId } = useParams();
    const { report, loading, getReportById } = useInterview();
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState("technical");
    const [openQuestions, setOpenQuestions] = useState({ 0: true });
    const [checkedTasks, setCheckedTasks] = useState({});

    useEffect(() => {
        if (interviewId && (!report || report._id !== interviewId)) {
            getReportById(interviewId);
        }
    }, [interviewId]);

    const displayName = user?.username ?? user?.email ?? 'Candidate';
    const initials = user?.username
        ? user.username.slice(0, 2).toUpperCase()
        : user?.email?.slice(0, 2).toUpperCase() ?? 'U';

    const toggleQuestion = (index) => {
        setOpenQuestions(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    const toggleTask = (taskId) => {
        setCheckedTasks(prev => ({
            ...prev,
            [taskId]: !prev[taskId]
        }));
    };

    const matchScore = report?.matchScore ?? 0;

    // Circle progress calculations for match score
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const scoreOffset = circumference - (matchScore / 100) * circumference;

    if (loading || !report) {
        return (
            <div className="interview-report-page">
                <header className="dash-nav">
                    <div className="dash-nav-brand">
                        <Link to="/home" className="back-link" title="Back to Generator">
                            <BackIcon />
                        </Link>
                        <div className="dash-nav-logo"><LogoIcon /></div>
                        <span className="dash-nav-name">ResumeAI</span>
                    </div>
                </header>
                <main className="report-main" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                    <h2 style={{ color: '#94a3b8' }}>Loading interview report...</h2>
                </main>
            </div>
        );
    }

    const behavioralList = report.behavioralQuestion || report.behavioralQuestin || [];
    const technicalList = report.technicalQuestion || [];
    const roadmapList = report.preperationPlan || [];
    const skillsList = report.skillGaps || [];

    return (
        <div className="interview-report-page">
            {/* ── Navbar ── */}
            <header className="dash-nav">
                <div className="dash-nav-brand">
                    <Link to="/home" className="back-link" title="Back to Generator">
                        <BackIcon />
                    </Link>
                    <div className="dash-nav-logo"><LogoIcon /></div>
                    <span className="dash-nav-name">ResumeAI</span>
                </div>
                <div className="dash-nav-right">
                    <div className="dash-avatar" title={displayName}>{initials}</div>
                </div>
            </header>

            {/* ── Main Layout ── */}
            <main className="report-main">
                <div className="report-layout-grid">

                    {/* ── Left Section (Tabs & Match Score) ── */}
                    <aside className="report-left">
                        {/* Match Score Radial Widget */}
                        <div className="match-score-card">
                            <div className="score-meta">
                                <h3>Evaluation Score</h3>
                                <p>Overall resume compatibility</p>
                            </div>
                            <div className="score-circle-wrapper">
                                <svg>
                                    <defs>
                                        <linearGradient id="reportGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#8b5cf6" />
                                            <stop offset="100%" stopColor="#3b82f6" />
                                        </linearGradient>
                                    </defs>
                                    <circle className="bg-ring" cx="60" cy="60" r={radius} fill="transparent" strokeWidth="8" />
                                    <circle
                                        className="fill-ring"
                                        cx="60"
                                        cy="60"
                                        r={radius}
                                        fill="transparent"
                                        strokeWidth="8"
                                        strokeDasharray={circumference}
                                        strokeDashoffset={scoreOffset}
                                    />
                                </svg>
                                <div className="score-value">
                                    {matchScore}%
                                    <span>Fit</span>
                                </div>
                            </div>
                        </div>

                        {/* Tabs List */}
                        <nav className="report-tabs-nav">
                            <button
                                className={`report-tab-btn ${activeTab === "technical" ? "active" : ""}`}
                                onClick={() => setActiveTab("technical")}
                            >
                                <CodeIcon />
                                <span>Technical Questions</span>
                            </button>
                            <button
                                className={`report-tab-btn ${activeTab === "behavioral" ? "active" : ""}`}
                                onClick={() => setActiveTab("behavioral")}
                            >
                                <BrainIcon />
                                <span>Behavioral Questions</span>
                            </button>
                            <button
                                className={`report-tab-btn ${activeTab === "roadmap" ? "active" : ""}`}
                                onClick={() => setActiveTab("roadmap")}
                            >
                                <CalendarIcon />
                                <span>Preparation roadmap</span>
                            </button>
                        </nav>
                    </aside>

                    {/* ── Middle Section (Tab Dynamic Panel) ── */}
                    <section className="report-middle">
                        {activeTab === "technical" && (
                            <>
                                <div className="content-heading">
                                    <h2>Technical Interview Questions</h2>
                                    <p>Standard engineering inquiries designed to check logic and core capabilities.</p>
                                </div>
                                <div className="cards-container">
                                    {technicalList.map((item, index) => (
                                        <div key={index} className={`accordion-card ${openQuestions[index] ? "open" : ""}`}>
                                            <div className="accordion-header" onClick={() => toggleQuestion(index)}>
                                                <div className="accordion-title-wrap">
                                                    <span className="accordion-num">Q{index + 1}</span>
                                                    <span className="accordion-title">{item.question}</span>
                                                </div>
                                                <ChevronDown className={`accordion-chevron-icon ${openQuestions[index] ? "open" : ""}`} />
                                            </div>
                                            {openQuestions[index] && (
                                                <div className="accordion-body">
                                                    <div className="detail-row">
                                                        <div className="detail-icon-wrap intent">
                                                            <LightbulbIcon />
                                                        </div>
                                                        <div className="detail-content">
                                                            <h4>Interviewer's Intention</h4>
                                                            <p>{item.intention}</p>
                                                        </div>
                                                    </div>
                                                    <div className="detail-row">
                                                        <div className="detail-icon-wrap answer">
                                                            <CheckIcon />
                                                        </div>
                                                        <div className="detail-content">
                                                            <h4>Suggested Key Answer Points</h4>
                                                            <p>{item.answer}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {activeTab === "behavioral" && (
                            <>
                                <div className="content-heading">
                                    <h2>Behavioral Questions</h2>
                                    <p>Situational topics reviewing leadership capabilities, teamwork skills, and response parameters.</p>
                                </div>
                                <div className="cards-container">
                                    {behavioralList.map((item, index) => (
                                        <div key={index} className={`accordion-card ${openQuestions[index] ? "open" : ""}`}>
                                            <div className="accordion-header" onClick={() => toggleQuestion(index)}>
                                                <div className="accordion-title-wrap">
                                                    <span className="accordion-num">Q{index + 1}</span>
                                                    <span className="accordion-title">{item.question}</span>
                                                </div>
                                                <ChevronDown className={`accordion-chevron-icon ${openQuestions[index] ? "open" : ""}`} />
                                            </div>
                                            {openQuestions[index] && (
                                                <div className="accordion-body">
                                                    <div className="detail-row">
                                                        <div className="detail-icon-wrap intent">
                                                            <LightbulbIcon />
                                                        </div>
                                                        <div className="detail-content">
                                                            <h4>Interviewer's Intention</h4>
                                                            <p>{item.intention}</p>
                                                        </div>
                                                    </div>
                                                    <div className="detail-row">
                                                        <div className="detail-icon-wrap answer">
                                                            <CheckIcon />
                                                        </div>
                                                        <div className="detail-content">
                                                            <h4>Suggested STAR Response Guide</h4>
                                                            <p>{item.answer}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {activeTab === "roadmap" && (
                            <>
                                <div className="content-heading">
                                    <h2>Custom Preparation Roadmap</h2>
                                    <p>Your step-by-step revision checklist tailored to address findings and targets.</p>
                                </div>
                                <div className="roadmap-timeline">
                                    {roadmapList.map((step, index) => (
                                        <div key={index} className="roadmap-step">
                                            <div className="roadmap-node"></div>
                                            <div className="roadmap-card">
                                                <div className="roadmap-meta">
                                                    <span className="roadmap-day">Day {step.day}</span>
                                                    <h3>{step.focus}</h3>
                                                </div>
                                                <div className="roadmap-tasks">
                                                    {step.tasks.map((task, tIndex) => {
                                                        const taskId = `day-${step.day}-task-${tIndex}`;
                                                        return (
                                                            <label key={tIndex} className="roadmap-task-item" onClick={() => toggleTask(taskId)}>
                                                                <input
                                                                    type="checkbox"
                                                                    checked={!!checkedTasks[taskId]}
                                                                    onChange={() => { }} // toggled via parent label trigger
                                                                />
                                                                <span className={checkedTasks[taskId] ? "completed" : ""}>
                                                                    {task}
                                                                </span>
                                                            </label>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                    </section>

                    {/* ── Right Section (Skill Gaps Tiles) ── */}
                    <aside className="report-right">
                        <div className="skills-widget">
                            <div className="skills-heading">
                                <h3>Required Skills Focus</h3>
                                <p>Identified skill gaps between your experience details and job requirements.</p>
                            </div>
                            <div className="skills-grid">
                                {skillsList.map((gap, index) => (
                                    <div key={index} className={`skill-tile sev-${gap.severity.toLowerCase()}`}>
                                        <span className="skill-name">{gap.skill}</span>
                                        <span className={`severity-badge ${gap.severity.toLowerCase()}`}>
                                            {gap.severity}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </aside>

                </div>
            </main>
        </div>
    );
};

export default Interview;