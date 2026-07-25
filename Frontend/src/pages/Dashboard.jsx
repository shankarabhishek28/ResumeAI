import { useNavigate } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import { LogoIcon } from '../components/Icons';

const FileTextIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
    </svg>
);

const SparkleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </svg>
);

const BriefcaseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
);

const TrendingUpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
    </svg>
);

const LogOutIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
);

const CheckCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
);

const features = [
    {
        icon: <FileTextIcon />,
        title: 'Upload Resume',
        description: 'Import your existing resume in PDF or DOCX format to get started.',
        badge: 'Start here',
        badgeType: 'purple',
        action: 'Upload now',
    },
    {
        icon: <SparkleIcon />,
        title: 'AI Optimization',
        description: 'Let our AI rewrite and enhance your resume for maximum impact.',
        badge: 'AI powered',
        badgeType: 'blue',
        action: 'Optimize',
    },
    {
        icon: <BriefcaseIcon />,
        title: 'Job Matching',
        description: 'Paste a job description and get a tailored version of your resume.',
        badge: 'New',
        badgeType: 'green',
        action: 'Match now',
    },
    {
        icon: <TrendingUpIcon />,
        title: 'ATS Score',
        description: 'Check how well your resume passes Applicant Tracking Systems.',
        badge: 'Insights',
        badgeType: 'orange',
        action: 'Check score',
    },
];

const stats = [
    { label: 'Resumes Created', value: '0' },
    { label: 'AI Optimizations', value: '0' },
    { label: 'Jobs Matched', value: '0' },
    { label: 'Avg. ATS Score', value: '—' },
];

const tips = [
    'Use strong action verbs like "led", "built", or "launched".',
    'Quantify achievements wherever possible (e.g. "Increased sales by 30%").',
    'Tailor each resume to the specific job description.',
    'Keep your resume to one page unless you have 10+ years of experience.',
];

export default function Dashboard() {
    const { user, hanndleLogout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await hanndleLogout({});
        navigate('/login');
    };

    const initials = user?.username
        ? user.username.slice(0, 2).toUpperCase()
        : user?.email?.slice(0, 2).toUpperCase() ?? 'U';

    const displayName = user?.username ?? user?.email ?? 'User';

    return (
        <div className="dashboard-page">
            {/* ── Navbar ── */}
            <header className="dash-nav">
                <div className="dash-nav-brand">
                    <div className="dash-nav-logo"><LogoIcon /></div>
                    <span className="dash-nav-name">ResumeAI</span>
                </div>
                <div className="dash-nav-right">
                    <div className="dash-avatar" title={displayName}>{initials}</div>
                    <button className="dash-logout-btn" onClick={handleLogout} title="Sign out">
                        <LogOutIcon />
                        <span>Sign out</span>
                    </button>
                </div>
            </header>

            <main className="dash-main">
                {/* ── Hero greeting ── */}
                <section className="dash-hero">
                    <div className="dash-hero-text">
                        <p className="dash-greeting">Good to see you back 👋</p>
                        <h1 className="dash-title">Hello, <span>{displayName}</span></h1>
                        <p className="dash-subtitle">
                            Your AI-powered resume toolkit is ready. Pick a feature below to get started.
                        </p>
                    </div>
                    <div className="dash-hero-badge">
                        <CheckCircleIcon />
                        <span>Account active</span>
                    </div>
                </section>

                {/* ── Stats row ── */}
                <section className="dash-stats">
                    {stats.map(s => (
                        <div key={s.label} className="dash-stat-card">
                            <span className="dash-stat-value">{s.value}</span>
                            <span className="dash-stat-label">{s.label}</span>
                        </div>
                    ))}
                </section>

                {/* ── Feature cards ── */}
                <section className="dash-section">
                    <h2 className="dash-section-title">What would you like to do?</h2>
                    <div className="dash-feature-grid">
                        {features.map(f => (
                            <div key={f.title} className="dash-feature-card">
                                <div className="dash-feature-top">
                                    <div className={`dash-feature-icon icon-${f.badgeType}`}>{f.icon}</div>
                                    <span className={`dash-badge badge-${f.badgeType}`}>{f.badge}</span>
                                </div>
                                <h3>{f.title}</h3>
                                <p>{f.description}</p>
                                <button className={`dash-action-btn btn-${f.badgeType}`}>{f.action}</button>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── Tips ── */}
                <section className="dash-section">
                    <h2 className="dash-section-title">Pro tips</h2>
                    <div className="dash-tips">
                        {tips.map((tip, i) => (
                            <div key={i} className="dash-tip">
                                <span className="dash-tip-num">0{i + 1}</span>
                                <p>{tip}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}
