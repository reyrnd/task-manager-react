import { registerApi } from "../api/authApi";
import { useState } from "react";
import { GooeyToaster, gooeyToast } from 'goey-toast';

const RegisterForm = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();

        if(!email || !username || !password){
            gooeyToast.error('all fields is required', {
                showTimestamp: false,
            });
            return;
        }

        try {
            setIsLoading(true);
            await registerApi(email, username, password);
            gooeyToast.success('Registrasi berhasil! Silahkan login.', {
                showTimestamp: false,
            });
            window.location.href = '/login';
        } catch (error) {
            setError(error.message);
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
                            <path d="M12 2a5 5 0 110 10A5 5 0 0112 2zm0 12c5.33 0 8 2.67 8 4v2H4v-2c0-1.33 2.67-4 8-4z"
                                fill="currentColor" />
                            <path d="M19 8h2M20 7v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                    </div>
                </div>

                {/* Title */}
                <h1 className="login-title">Task Manager</h1>
                <p className="login-subtitle">Buat akun baru untuk mulai menggunakan</p>

                {/* Form */}
                <form className="login-form" onSubmit={handleRegister}>
                    <div className="form-group">
                        {/* Email */}
                        <label htmlFor="register-email" className="form-label">Email</label>
                        <div className="login-input-wrapper">
                            <input
                                type="email"
                                id="register-email"
                                className="form-input login-input"
                                placeholder="Masukkan email…"
                                autoFocus
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (error) setError(error.message);
                                }}
                            />
                        </div>

                        {/* Username */}
                        <label htmlFor="register-username" className="form-label">Username</label>
                        <div className="login-input-wrapper">
                            <input
                                type="text"
                                id="register-username"
                                className="form-input login-input"
                                placeholder="Masukkan username…"
                                onChange={(e) => {
                                    setUsername(e.target.value);
                                    if (error) setError(error.message);
                                }}
                            />
                        </div>

                        {/* Password */}
                        <label htmlFor="register-password" className="form-label">Password</label>
                        <div className="login-input-wrapper">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="register-password"
                                className="form-input login-input"
                                placeholder="Masukkan password…"
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    if (error) setError(error.message);
                                }}
                            />
                            <button
                                type="button"
                                className="login-eye-btn"
                                aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                                onClick={() => setShowPassword(v => !v)}
                            >
                                {/* eye icon */}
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
                        className="btn-primary register-btn"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <span className="login-spinner" aria-hidden="true" />
                        ) : null}
                        {isLoading ? 'Mendaftar...' : 'Daftar'}
                    </button>
                </form>

                <div className="register-footer">
                    <p className="register-footer-text">Sudah punya akun?</p>
                    <button type="button" className="register-footer-btn" onClick={onLogin}>
                        Login
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RegisterForm;