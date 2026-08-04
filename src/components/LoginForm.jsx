import { useState } from "react";
import { loginApi } from "../api/authApi";
import { GooeyToaster, gooeyToast } from 'goey-toast';

const LoginForm = ({ onLoginSuccess, onRegister, onError }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            onError('Email dan password tidak boleh kosong.');
            return;
        }
        setIsLoading(true);
        try {
            const { token } = await loginApi(email, password);
            localStorage.setItem('token', token);
            onLoginSuccess(token);
        } catch (err) {
            onError('Email atau password salah. Coba lagi.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="login-wrapper">
            <GooeyToaster position="top-right" />
            <div className="login-card">
                {/* Icon */}
                <div className="login-icon-wrapper">
                    <div className="login-icon">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="30" height="30">
                            <path d="M12 2C9.24 2 7 4.24 7 7v1H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2V10a2 2 0 00-2-2h-2V7c0-2.76-2.24-5-5-5zm0 2c1.66 0 3 1.34 3 3v1H9V7c0-1.66 1.34-3 3-3zm0 10a2 2 0 110 4 2 2 0 010-4z"
                                fill="currentColor" />
                        </svg>
                    </div>
                </div>

                {/* Title */}
                <h1 className="login-title">Task Manager</h1>
                <p className="login-subtitle">Masukkan password untuk melanjutkan</p>

                {/* Form */}
                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="login-email" className="form-label">Email</label>
                        <div className="login-input-wrapper">
                            <input
                                type="email"
                                id="login-email"
                                className="form-input login-input"
                                placeholder="Masukkan email…"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                }}
                                autoFocus
                            />
                        </div>
                        <label htmlFor="login-password" className="form-label">Password</label>
                        <div className="login-input-wrapper">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="login-password"
                                className="form-input login-input"
                                placeholder="Masukkan password…"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                }}
                            />
                            <button
                                type="button"
                                className="login-eye-btn"
                                aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                                onClick={() => setShowPassword(v => !v)}
                            >
                                {showPassword ? (
                                    /* eye-off icon */
                                    <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                                        <path d="M17.94 17.94A10.94 10.94 0 0112 19c-5.05 0-9.29-3.41-10.37-8 .47-1.95 1.48-3.71 2.85-5.12M6.53 6.53A10.94 10.94 0 0112 5c5.05 0 9.29 3.41 10.37 8a10.94 10.94 0 01-1.67 3.37M10.59 10.59A2 2 0 0013.41 13.41M3 3l18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    </svg>
                                ) : (
                                    /* eye icon */
                                    <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                                        <path d="M1.63 12C2.71 7.41 6.95 4 12 4s9.29 3.41 10.37 8c-1.08 4.59-5.32 8-10.37 8S2.71 16.59 1.63 12z" stroke="currentColor" strokeWidth="2" />
                                        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className={`btn-primary login-btn${isLoading ? ' login-btn--loading' : ''}`}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <span className="login-spinner" aria-hidden="true" />
                        ) : null}
                        {isLoading ? 'Memverifikasi…' : 'Masuk'}
                    </button>
                </form>

                <div className="login-footer">
                    <p className="login-footer-text">Belum punya akun?</p>
                    <button type="button" className="login-footer-btn" onClick={onRegister}>
                        Daftar
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginForm;