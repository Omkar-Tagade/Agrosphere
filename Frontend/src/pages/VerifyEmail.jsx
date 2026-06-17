import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { verifyEmail, resendOTP } from '../utils/api';
import './VerifyEmail.css';

export default function VerifyEmail({ email, onVerified, setCurrentPage }) {
  const [otp,       setOtp]       = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [error,     setError]     = useState('');
  const [success,   setSuccess]   = useState('');
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  const inputRefs = useRef([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (countdown === 0) { setCanResend(true); return; }
    const t = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    setError('');
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const next = [...otp];
    pasted.split('').forEach((d, i) => { if (i < 6) next[i] = d; });
    setOtp(next);
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const otpString = otp.join('');
    if (otpString.length < 6) { setError('Please enter the full 6-digit OTP.'); return; }
    setIsLoading(true);
    setError('');
    try {
      const res = await verifyEmail({ email, otp: otpString });
      setSuccess('Email verified! Redirecting...');
      setTimeout(() => onVerified(res.data.user, res.data.token), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP. Please try again.');
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (!canResend) return;
    setError(''); setSuccess('');
    try {
      await resendOTP({ email });
      setCountdown(60);
      setCanResend(false);
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
      setSuccess('New OTP sent to your email.');
      setTimeout(() => setSuccess(''), 4000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend OTP.');
    }
  };

  return (
    <div className="verify-page">
      <motion.div
        className="verify-card"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="verify-icon">📧</div>

        <div className="verify-header">
          <h2>Verify Your Email</h2>
          <p>
            We sent a 6-digit OTP to <strong>{email || 'your email'}</strong>.
            <br />Enter it below to continue.
          </p>
        </div>

        {error   && <motion.div className="alert alert-error"   initial={{ opacity:0 }} animate={{ opacity:1 }}>⚠️ {error}</motion.div>}
        {success && <motion.div className="alert alert-success" initial={{ opacity:0 }} animate={{ opacity:1 }}>✅ {success}</motion.div>}

        <form className="otp-form" onSubmit={handleVerify}>
          <div className="otp-inputs" onPaste={handlePaste}>
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(el) => (inputRefs.current[i] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className={`otp-box ${digit ? 'filled' : ''}`}
                autoComplete="off"
              />
            ))}
          </div>

          <motion.button
            type="submit"
            className="btn-verify"
            disabled={isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isLoading ? 'Verifying...' : 'Verify Email'}
          </motion.button>
        </form>

        <div className="resend-section">
          {canResend
            ? <button className="resend-btn" onClick={handleResend}>Resend OTP</button>
            : <p className="resend-timer">Resend OTP in <span className="countdown">{countdown}s</span></p>
          }
        </div>

        <button className="back-btn" onClick={() => setCurrentPage('login')}>
          ← Back to Login
        </button>
      </motion.div>
    </div>
  );
}

