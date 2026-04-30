import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { loginUser } from '../services/auth.api';
import { LogoIcon, MailIcon, LockIcon } from '../components/Icons';

export default function Login() {
    const navigate = useNavigate();

    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setError('');
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.email || !form.password) {
            setError('Please fill in all fields.');
            return;
        }
        setLoading(true);
        try {
            await loginUser(form);
            navigate('/');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-logo"><LogoIcon /></div>
                    <h1>Welcome back</h1>
                    <p>Sign in to your ResumeAI account</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                    {error && (
                        <div className="alert alert-error">
                            <span>⚠</span> {error}
                        </div>
                    )}

                    <div className="field">
                        <label htmlFor="email">Email address</label>
                        <div className="input-wrap">
                            <span className="input-icon"><MailIcon /></span>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                autoComplete="email"
                                value={form.email}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="field">
                        <label htmlFor="password">Password</label>
                        <div className="input-wrap">
                            <span className="input-icon"><LockIcon /></span>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                placeholder="••••••••"
                                autoComplete="current-password"
                                value={form.password}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className={`btn-submit${loading ? ' loading' : ''}`}
                        disabled={loading}
                    >
                        {loading ? (
                            <><span className="spinner" /> Signing in…</>
                        ) : (
                            'Sign in'
                        )}
                    </button>
                </form>

                <p className="auth-footer">
                    Don&apos;t have an account?{' '}
                    <Link to="/register">Create one</Link>
                </p>
            </div>
        </div>
    );
}
