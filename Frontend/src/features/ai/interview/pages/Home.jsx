import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router';
import { useInterview } from '../hooks/useInterview';
import { LogoIcon } from '../../../../components/Icons';
import { useAuth } from '../../../../hooks/useAuth';
import "../style/home.scss";

const UploadCloudIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="upload-icon">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
);

const BackIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '16px', height: '16px' }}>
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
    </svg>
);

const Home = () => {
    const { generateReport, loading, reports, getAllReports, deleteInterviewReport } = useInterview();
    const [jobDescription, setJobDescription] = useState('');
    const [selfDescription, setSelfDescription] = useState('');
    const resumeInputRef = useRef(null);
    const { user } = useAuth();
    const navigate = useNavigate();
    const [fileName, setFileName] = useState('');
    const [dragActive, setDragActive] = useState(false);

    useEffect(() => {
        getAllReports();
    }, []);

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const initials = user?.username
        ? user.username.slice(0, 2).toUpperCase()
        : user?.email?.slice(0, 2).toUpperCase() ?? 'U';

    const displayName = user?.username ?? user?.email ?? 'User';

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFileName(e.target.files[0].name);
        }
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            if (file.type === "application/pdf" || file.name.endsWith('.pdf')) {
                setFileName(file.name);
                const fileInput = resumeInputRef.current;
                if (fileInput) {
                    const dataTransfer = new DataTransfer();
                    dataTransfer.items.add(file);
                    fileInput.files = dataTransfer.files;
                }
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const resumeFile = resumeInputRef.current?.files?.[0];
        if (!jobDescription.trim() || !resumeFile) {
            return;
        }
        const response = await generateReport({
            jobDescription,
            selfDescription,
            resumeFile
        });
        if (response?._id) {
            navigate(`/interview/${response._id}`);
        }
    };

    const handleDeleteReports = async (id) => {
        try {
            await deleteInterviewReport(id);
        }
        catch (err) {
            console.log(err);
        }
    };

    if (loading) {
        return <main className="interview-main">
            <section className="interview-hero">
                <h1>Loading the PLAN....</h1>
            </section>

        </main>
    }
    return (
        <div className="interview-page">
            {/* ── Navbar ── */}
            <header className="dash-nav">
                <div className="dash-nav-brand">
                    <Link to="/dashboard" className="back-link" title="Back to Dashboard">
                        <BackIcon />
                    </Link>
                    <div className="dash-nav-logo"><LogoIcon /></div>
                    <span className="dash-nav-name">ResumeAI</span>
                </div>
                <div className="dash-nav-right">
                    <div className="dash-avatar" title={displayName}>{initials}</div>
                </div>
            </header>

            {/* ── Main Container ── */}
            <main className="interview-main">
                {/* ── Hero section ── */}
                <section className="interview-hero">
                    <h1 className="interview-title">AI Mock Interview <span>Generator</span></h1>
                    <p className="interview-subtitle">
                        Prepare for your dream role. Paste the target job description and upload your resume to generate a customized mock interview prep report.
                    </p>
                </section>

                {/* ── Form Layout ── */}
                <form className="interview-form-grid" onSubmit={handleSubmit} noValidate>
                    <div className="form-column left-col">
                        <div className="form-card">
                            <div className="card-header">
                                <span className="card-icon">📝</span>
                                <div>
                                    <h3>Target Job Description</h3>
                                    <p>Paste the details of the job you're applying for</p>
                                </div>
                            </div>
                            <div className="card-body">
                                <textarea
                                    value={jobDescription}
                                    onChange={(e) => setJobDescription(e.target.value)}
                                    name="jobDescription"
                                    id="jobDescription"
                                    placeholder="Paste the full job description (responsibilities, requirements, skills wanted) here..."
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div className="form-column right-col">
                        {/* ── File Upload Card ── */}
                        <div className="form-card upload-card">
                            <div className="card-header">
                                <span className="card-icon">📄</span>
                                <div>
                                    <h3>Your Resume</h3>
                                    <p>Upload your latest resume in PDF format</p>
                                </div>
                            </div>
                            <div className="card-body">
                                <div
                                    className={`file-drop-zone ${dragActive ? 'drag-active' : ''} ${fileName ? 'has-file' : ''}`}
                                    onDragEnter={handleDrag}
                                    onDragOver={handleDrag}
                                    onDragLeave={handleDrag}
                                    onDrop={handleDrop}
                                >
                                    <input
                                        type="file"
                                        id="resume"
                                        name="resume"
                                        accept=".pdf"
                                        ref={resumeInputRef}
                                        onChange={handleFileChange}
                                        className="file-input-hidden"
                                    />
                                    <label htmlFor="resume" className="drop-zone-label">
                                        <div className="upload-icon-wrapper">
                                            <UploadCloudIcon />
                                        </div>
                                        {fileName ? (
                                            <div className="file-info">
                                                <span className="file-name">{fileName}</span>
                                                <span className="file-change-text">Click to choose a different file</span>
                                            </div>
                                        ) : (
                                            <div className="upload-prompt">
                                                <span className="upload-primary-text">Drag & drop your resume here, or <span className="highlight">browse</span></span>
                                                <span className="upload-secondary-text">Supports PDF up to 10MB</span>
                                            </div>
                                        )}
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* ── Self Description Card ── */}
                        <div className="form-card">
                            <div className="card-header">
                                <span className="card-icon">🧠</span>
                                <div>
                                    <h3>Self Description (Optional)</h3>
                                    <p>Add context about your experience or what you want to focus on</p>
                                </div>
                            </div>
                            <div className="card-body">
                                <textarea
                                    value={selfDescription}
                                    onChange={(e) => setSelfDescription(e.target.value)}
                                    name="selfDescription"
                                    id="selfDescription"
                                    placeholder="E.g., I want to focus on React/Node.js technical questions, or explain my transition from QA to development..."
                                />
                            </div>
                        </div>

                        {/* ── Submit Action ── */}
                        <button type="submit" className="btn-generate-report" disabled={loading}>
                            <span className="btn-shine"></span>
                            <span>{loading ? 'Generating Report...' : 'Generate Mock Interview Report'}</span>
                        </button>
                    </div>
                </form>

                {/* ── Previous Reports Section ── */}
                {reports && reports.length > 0 && (
                    <section className="reports-section">
                        <div className="reports-section-header">
                            <h2>Your Generated Reports</h2>
                            <span className="reports-count">{reports.length} {reports.length === 1 ? 'Report' : 'Reports'}</span>
                        </div>

                        <div className="reports-grid">
                            {reports.map((reportItem) => (
                                <div
                                    key={reportItem._id}
                                    className="report-tile"
                                    onClick={() => navigate(`/interview/${reportItem._id}`)}
                                >
                                    <div className="report-tile-top">
                                        <div className="report-tile-badge">
                                            <span className="score-num">{reportItem.matchScore ?? 0}%</span>
                                            <span className="score-label">Match</span>
                                        </div>

                                        <div className="report-tile-right-actions">
                                            <span className="report-tile-date">{formatDate(reportItem.createdAt)}</span>
                                            <button
                                                type="button"
                                                className="btn-delete-report"
                                                title="Delete Report"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDeleteReports(reportItem._id);
                                                }}
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="trash-icon">
                                                    <polyline points="3 6 5 6 21 6" />
                                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                                    <line x1="10" y1="11" x2="10" y2="17" />
                                                    <line x1="14" y1="11" x2="14" y2="17" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>

                                    <h3 className="report-tile-title">{reportItem.title || "Mock Interview Report"}</h3>

                                    <div className="report-tile-action">
                                        <span>View Report</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="arrow-icon">
                                            <line x1="5" y1="12" x2="19" y2="12" />
                                            <polyline points="12 5 19 12 12 19" />
                                        </svg>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
};

export default Home;