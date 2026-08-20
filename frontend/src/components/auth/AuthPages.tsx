import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Shield, Key, User, ArrowRight, Loader2, Rocket, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import client from '../../api/client';

const AuthLayout: React.FC<{ children: React.ReactNode; title: string; subtitle: string }> = ({ 
  children, 
  title, 
  subtitle 
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center relative bg-radar-bg text-radar-text font-sans">
      <div className="w-full max-w-md bg-radar-surface border border-radar-cyan/30 rounded-none p-8 relative">
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-radar-cyan"></div>
        
        <div className="mb-8 text-center">
          <span className="text-[10px] font-mono tracking-widest text-radar-cyan uppercase">{subtitle}</span>
          <h1 className="text-xl font-bold tracking-wider text-slate-100 uppercase mt-1">
            {title}
          </h1>
        </div>

        {children}
      </div>
    </div>
  );
};

export const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [showVerification, setShowVerification] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await client.post('/auth/login', { username, password });
      
      if (response.data.requiresVerification) {
        setShowVerification(true);
      } else {
        login(response.data.token, response.data.username);
        navigate(from, { replace: true });
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await client.post('/auth/verify', { username, code: verificationCode });
      login(response.data.token, response.data.username);
      navigate(from, { replace: true });
    } catch (err: any) {
      setError('Invalid verification code.');
    } finally {
      setLoading(false);
    }
  };

  if (showVerification) {
    return (
      <AuthLayout title="2FA Required" subtitle="Login Intercepted">
        <form onSubmit={handleVerifySubmit} className="space-y-6">
          <p className="text-sm font-mono text-radar-text/80 text-center mb-4">
            A new 6-digit clearance code has been transmitted to {username}. Please enter it below.
          </p>
          
          {error && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono tracking-wide">
              {error}
            </div>
          )}
          
          <div className="relative">
            <label className="block text-xs font-mono tracking-widest text-radar-text/60 uppercase mb-2">// CLEARANCE CODE</label>
            <input
              type="text"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              placeholder="XXXXXX"
              maxLength={6}
              required
              className="w-full bg-radar-bg border border-radar-cyan/20 text-radar-text px-4 py-3 font-mono text-sm focus:border-radar-cyan focus:outline-none transition-colors text-center tracking-[0.5em]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-radar-cyan hover:bg-radar-cyan/80 text-black font-mono font-bold tracking-widest text-xs uppercase py-3 transition-colors flex items-center justify-center space-x-2"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <span>[ VERIFY ]</span>
            )}
          </button>
        </form>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Welcome Back" subtitle="Log in to access your personal watchlist.">
      <form onSubmit={handleLoginSubmit} className="space-y-6">
        {error && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono tracking-wide">
            {error}
          </div>
        )}
        
        <div className="space-y-4">
          <div className="relative">
            <label className="block text-xs font-mono tracking-widest text-radar-text/60 uppercase mb-2">// USERNAME OR EMAIL</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full bg-radar-bg border border-radar-cyan/20 text-radar-text px-4 py-3 font-mono text-sm focus:border-radar-cyan focus:outline-none transition-colors"
            />
          </div>

          <div className="relative">
            <label className="block text-xs font-mono tracking-widest text-radar-text/60 uppercase mb-2">// PASSWORD</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-radar-bg border border-radar-cyan/20 text-radar-text px-4 py-3 font-mono text-sm focus:border-radar-cyan focus:outline-none transition-colors pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-0 bottom-0 px-4 text-radar-cyan/60 hover:text-radar-cyan transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-radar-cyan hover:bg-radar-cyan/80 text-black font-mono font-bold tracking-widest text-xs uppercase py-3 transition-colors flex items-center justify-center space-x-2"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <span>[ LOG IN ]</span>
          )}
        </button>

        <p className="text-center text-radar-text/60 text-xs font-mono tracking-widest uppercase">
          NO CLEARANCE?{' '}
          <Link to="/signup" className="text-radar-accent hover:text-white transition-colors">
            [ SIGN UP ]
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export const SignupPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [showVerification, setShowVerification] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await client.post('/auth/signup', { username, password });
      
      if (response.data.requiresVerification) {
        setShowVerification(true);
      } else {
        login(response.data.token, response.data.username);
        navigate('/');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create account. Username might be taken.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await client.post('/auth/verify', { username, code: verificationCode });
      login(response.data.token, response.data.username);
      navigate('/');
    } catch (err: any) {
      setError('Invalid verification code.');
    } finally {
      setLoading(false);
    }
  };

  if (showVerification) {
    return (
      <AuthLayout title="2FA Required" subtitle="Transmission Intercepted">
        <form onSubmit={handleVerifySubmit} className="space-y-6">
          <p className="text-sm font-mono text-radar-text/80 text-center mb-4">
            A 6-digit clearance code has been transmitted to {username}. Please enter it below.
          </p>
          
          {error && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono tracking-wide">
              {error}
            </div>
          )}
          
          <div className="relative">
            <label className="block text-xs font-mono tracking-widest text-radar-text/60 uppercase mb-2">// CLEARANCE CODE</label>
            <input
              type="text"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              placeholder="XXXXXX"
              maxLength={6}
              required
              className="w-full bg-radar-bg border border-radar-cyan/20 text-radar-text px-4 py-3 font-mono text-sm focus:border-radar-cyan focus:outline-none transition-colors text-center tracking-[0.5em]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-radar-cyan hover:bg-radar-cyan/80 text-black font-mono font-bold tracking-widest text-xs uppercase py-3 transition-colors flex items-center justify-center space-x-2"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <span>[ VERIFY ]</span>
            )}
          </button>
        </form>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Create Account" subtitle="Join Planetary Defense Hub today.">
      <form onSubmit={handleSignupSubmit} className="space-y-6">
        {error && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono tracking-wide">
            {error}
          </div>
        )}
        
        <div className="space-y-4">
          <div className="relative">
            <label className="block text-xs font-mono tracking-widest text-radar-text/60 uppercase mb-2">// USERNAME OR EMAIL</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full bg-radar-bg border border-radar-cyan/20 text-radar-text px-4 py-3 font-mono text-sm focus:border-radar-cyan focus:outline-none transition-colors"
            />
          </div>

          <div className="relative">
            <label className="block text-xs font-mono tracking-widest text-radar-text/60 uppercase mb-2">// PASSWORD</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-radar-bg border border-radar-cyan/20 text-radar-text px-4 py-3 font-mono text-sm focus:border-radar-cyan focus:outline-none transition-colors pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-0 bottom-0 px-4 text-radar-cyan/60 hover:text-radar-cyan transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-radar-cyan hover:bg-radar-cyan/80 text-black font-mono font-bold tracking-widest text-xs uppercase py-3 transition-colors flex items-center justify-center space-x-2"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <span>[ SIGN UP ]</span>
          )}
        </button>

        <p className="text-center text-radar-text/60 text-xs font-mono tracking-widest uppercase">
          ALREADY AUTHORIZED?{' '}
          <Link to="/login" className="text-radar-accent hover:text-white transition-colors">
            [ LOG IN ]
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};
