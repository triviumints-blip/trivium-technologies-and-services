
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Validate origin
      const origin = event.origin;
      if (!origin.endsWith('.run.app') && !origin.includes('localhost')) {
        return;
      }

      if (event.data?.type === 'OAUTH_AUTH_SUCCESS') {
        console.log('Login successful with', event.data.provider);
        // In a real app, you'd update global auth state here
        onClose();
        alert('Successfully logged in with Google!');
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onClose]);

  const handleGoogleLogin = async () => {
    try {
      const response = await fetch('/api/auth/google/url');
      if (!response.ok) throw new Error('Failed to get auth URL');
      const { url } = await response.json();

      const width = 500;
      const height = 600;
      const left = window.screenX + (window.outerWidth - width) / 2;
      const top = window.screenY + (window.outerHeight - height) / 2;

      window.open(
        url,
        'google_login',
        `width=${width},height=${height},left=${left},top=${top}`
      );
    } catch (error) {
      console.error('Google login error:', error);
      alert('Failed to initiate Google login. Please check if GOOGLE_CLIENT_ID is configured.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-fade-in"
        onClick={onClose}
      ></div>
      <div className="relative w-full max-w-sm bg-white rounded-[2rem] border border-slate-200 shadow-[0_40px_80px_rgba(0,0,0,0.15)] p-8 md:p-10 animate-scale-up overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-indigo-600"></div>
        
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-50 text-slate-400 hover:text-slate-900 transition-all z-10"
        >
          <i className="fa-solid fa-xmark text-xl"></i>
        </button>

        <div className="text-center mb-8">
          <div className="inline-flex flex-col items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white font-black text-lg italic">T</span>
            </div>
            <h2 className="text-lg font-black text-slate-900 tracking-tight">TRIVIUM</h2>
          </div>
          <h1 className="text-xl font-bold text-slate-900 mb-1">Console Access</h1>
          <p className="text-slate-400 text-xs font-medium">Please login to select a plan</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 ml-1">Identity Profile</label>
            <input 
              type="email" 
              placeholder="user@trivium.ai" 
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-6 text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-indigo-400 transition-all font-medium text-sm"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400">Token Key</label>
              <a href="#" className="text-[9px] font-bold uppercase text-indigo-600 hover:underline">Forgot?</a>
            </div>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-6 text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-indigo-400 transition-all font-medium text-sm"
            />
          </div>

          <button className="w-full py-3.5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-[0.25em] text-[11px] shadow-lg hover:bg-slate-800 transition-all transform hover:-translate-y-0.5 active:translate-y-0">
            Initiate Login
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-100">
          <button 
            onClick={handleGoogleLogin}
            className="w-full py-3.5 bg-white border border-slate-200 rounded-2xl flex items-center justify-center gap-4 hover:bg-slate-50 transition-all group shadow-sm"
          >
            <img src="https://www.google.com/favicon.ico" className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" alt="Google" />
            <span className="text-[11px] font-bold text-slate-700">Continue with Google</span>
          </button>
          <p className="text-center text-[9px] text-slate-400 font-bold uppercase tracking-[0.1em] mt-6">
            New Partner? <Link to="/request-invite" onClick={onClose} className="text-indigo-600 hover:underline ml-1">Request Invite</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
