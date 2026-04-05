
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

type Step = 'details' | 'otp' | 'success';

const RequestInvite: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('details');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    role: ''
  });
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [generatedOtp, setGeneratedOtp] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOtpChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus next input
    if (element.nextSibling && element.value !== '') {
      (element.nextSibling as HTMLInputElement).focus();
    }
  };

  const initiateRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('/api/auth/request-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email })
      });
      
      const data = await response.json();
      if (response.ok) {
        setGeneratedOtp(data.otp); // In a real app, this wouldn't be returned to the client
        setStep('otp');
      } else {
        alert(data.error || 'Failed to send OTP');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Connection error');
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const enteredOtp = otp.join('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, otp: enteredOtp })
      });

      if (response.ok) {
        setStep('success');
        // Simulate auto-login or redirect after success
        setTimeout(() => {
          localStorage.setItem('trivium-auth', 'true');
          navigate('/services');
        }, 3000);
      } else {
        const data = await response.json();
        alert(data.error || 'Invalid OTP');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative px-6 overflow-hidden bg-slate-50">
      <div className="fixed inset-0 noise-bg pointer-events-none z-50"></div>

      <div className="w-full max-w-sm animate-fade-in z-10">
        <div className="mb-8 flex justify-center">
          <button 
            onClick={() => navigate('/login')}
            className="flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-all duration-300 group shadow-sm"
          >
            <i className="fa-solid fa-chevron-left text-[10px] group-hover:-translate-x-1 transition-transform"></i>
            <span className="text-[11px] font-black uppercase tracking-[0.25em]">Back to Login</span>
          </button>
        </div>

        <div className="text-center mb-8">
          <div className="inline-flex flex-col items-center gap-4 group">
            <div className="w-12 h-12 bg-slate-900 rounded-[1.2rem] flex items-center justify-center shadow-lg">
              <span className="text-white font-black text-2xl tracking-tighter italic">T</span>
            </div>
            <div className="mt-2">
              <h2 className="text-xl font-black text-slate-900 tracking-tight uppercase">Trivium</h2>
              <p className="text-[8px] text-indigo-600 font-black tracking-[0.5em] uppercase mt-1">Intelligence</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-10 rounded-[2rem] border border-slate-200 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-indigo-600"></div>

          {step === 'details' && (
            <div className="animate-fade-in">
              <h1 className="text-2xl font-bold text-slate-900 mb-2">Request Invite</h1>
              <p className="text-slate-400 text-xs font-medium mb-8">Join the exclusive network of AI builders.</p>
              
              <form className="space-y-4" onSubmit={initiateRequest}>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="John Doe" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-6 text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-indigo-400 transition-all font-medium text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 ml-1">Work Email</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@company.ai" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-6 text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-indigo-400 transition-all font-medium text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 ml-1">Company</label>
                  <input 
                    type="text" 
                    name="company"
                    required
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Acme Corp" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-6 text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-indigo-400 transition-all font-medium text-sm"
                  />
                </div>
                
                <button 
                  disabled={loading}
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-[0.25em] text-[11px] shadow-lg hover:bg-slate-800 transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                >
                  {loading ? 'Sending Request...' : 'Get Invite Token'}
                </button>
              </form>
            </div>
          )}

          {step === 'otp' && (
            <div className="animate-fade-in text-center">
              <h1 className="text-2xl font-bold text-slate-900 mb-2">Verify Identity</h1>
              <p className="text-slate-400 text-xs font-medium mb-8">
                We've sent a 6-digit token to <br/>
                <span className="text-slate-900 font-bold">{formData.email}</span>
              </p>

              {/* Demo Hint */}
              <div className="mb-6 p-3 bg-indigo-50 rounded-xl border border-indigo-100">
                <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider">Demo Token: {generatedOtp}</p>
              </div>
              
              <form className="space-y-8" onSubmit={verifyOtp}>
                <div className="flex justify-between gap-2">
                  {otp.map((data, index) => (
                    <input
                      key={index}
                      type="text"
                      maxLength={1}
                      value={data}
                      onChange={(e) => handleOtpChange(e.target, index)}
                      onFocus={(e) => e.target.select()}
                      className="w-10 h-12 bg-slate-50 border border-slate-200 rounded-xl text-center text-lg font-bold text-slate-900 focus:outline-none focus:border-indigo-500 transition-all"
                    />
                  ))}
                </div>

                <button 
                  disabled={loading}
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-[0.25em] text-[11px] shadow-lg hover:bg-slate-800 transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50"
                >
                  {loading ? 'Verifying...' : 'Verify & Access'}
                </button>

                <button 
                  type="button"
                  onClick={() => setStep('details')}
                  className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors"
                >
                  Change Email Address
                </button>
              </form>
            </div>
          )}

          {step === 'success' && (
            <div className="animate-fade-in text-center py-8">
              <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-100">
                <i className="fa-solid fa-check text-emerald-500 text-3xl"></i>
              </div>
              <h1 className="text-2xl font-bold text-slate-900 mb-2">Welcome Aboard</h1>
              <p className="text-slate-400 text-xs font-medium">
                Your neural link has been established. <br/>
                Redirecting to services...
              </p>
              <div className="mt-10 flex justify-center">
                <div className="w-8 h-8 border-2 border-slate-100 border-t-indigo-600 rounded-full animate-spin"></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestInvite;
