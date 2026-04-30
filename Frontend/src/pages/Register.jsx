import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { registerUser } from '../services/auth.api';
import { LogoIcon, MailIcon, LockIcon, UserIcon } from '../components/Icons';

export default function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({ username: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setError('');
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!form.username || !form.email || !form.password) {
            setError('Please fill in all fields.');
            return;
        }
        if (form.password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }

        setLoading(true);
        try {
            await registerUser(form);
            setSuccess('Account created! Redirecting…');
            setTimeout(() => navigate('/'), 1200);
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
                    <h1>Create account</h1>
                    <p>Start building your AI-powered resume</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                    {error && (
                        <div className="alert alert-error">
                            <span>⚠</span> {error}
                        </div>
                    )}
                    {success && (
                        <div className="alert alert-success">
                            <span>✓</span> {success}
                        </div>
                    )}

                    <div className="field">
                        <label htmlFor="username">Username</label>
                        <div className="input-wrap">
                            <span className="input-icon"><UserIcon /></span>
                            <input
                                id="username"
                                type="text"
                                name="username"
                                placeholder="johndoe"
                                autoComplete="username"
                                value={form.username}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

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
                                placeholder="Min. 6 characters"
                                autoComplete="new-password"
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
                            <><span className="spinner" /> Creating account…</>
                        ) : (
                            'Create account'
                        )}
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account?{' '}
                    <Link to="/login">Sign in</Link>
                </p>
            </div>
        </div>
    );
}
