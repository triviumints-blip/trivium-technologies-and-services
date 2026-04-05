
import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Deployment {
  uid: string;
  name: string;
  url: string;
  state: 'READY' | 'ERROR' | 'BUILDING' | 'QUEUED' | 'CANCELED';
  created: number;
}

const VercelStatus: React.FC = () => {
  const [deployments, setDeployments] = useState<Deployment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await fetch('/api/vercel/deployments');
        if (!response.ok) throw new Error('Failed to fetch status');
        const data = await response.json();
        setDeployments(data.deployments || []);
      } catch (err) {
        setError('Integration pending configuration');
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  if (loading) return (
    <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
      <div className="w-1.5 h-1.5 bg-slate-200 rounded-full animate-pulse"></div>
      Syncing Vercel...
    </div>
  );

  if (error) return (
    <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest opacity-50">
      <i className="fa-solid fa-circle-info"></i>
      {error}
    </div>
  );

  const latest = deployments[0];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-4 bg-white/50 backdrop-blur-sm border border-slate-100 rounded-xl px-4 py-2 shadow-sm"
    >
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${
          latest?.state === 'READY' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 
          latest?.state === 'BUILDING' ? 'bg-amber-500 animate-pulse' : 'bg-red-500'
        }`}></div>
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">
          {latest?.state || 'OFFLINE'}
        </span>
      </div>
      
      <div className="h-4 w-px bg-slate-200"></div>
      
      <div className="flex flex-col">
        <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Latest Build</span>
        <a 
          href={`https://${latest?.url}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 transition-colors truncate max-w-[120px]"
        >
          {latest?.name || 'trivium-int'}
        </a>
      </div>
    </motion.div>
  );
};

export default VercelStatus;
