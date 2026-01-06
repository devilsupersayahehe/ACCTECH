import React, { useState, useEffect } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar
} from 'recharts';
import { Translation } from '../types';
import { Activity, Shield, Cpu, RefreshCw } from 'lucide-react';

interface TechDashboardProps {
  t: Translation['stats'];
}

// Mock Data Sets
const trafficData = [
  { name: '00:00', val: 4000 }, { name: '04:00', val: 3000 },
  { name: '08:00', val: 2000 }, { name: '12:00', val: 2780 },
  { name: '16:00', val: 1890 }, { name: '20:00', val: 2390 },
  { name: '24:00', val: 3490 },
];

const securityData = [
  { name: 'Mon', val: 120 }, { name: 'Tue', val: 132 },
  { name: 'Wed', val: 101 }, { name: 'Thu', val: 134 },
  { name: 'Fri', val: 90 },  { name: 'Sat', val: 230 },
  { name: 'Sun', val: 210 },
];

const resourceData = [
  { name: 'CPU', val: 65 }, { name: 'RAM', val: 59 },
  { name: 'DISK', val: 80 }, { name: 'NET', val: 81 },
  { name: 'GPU', val: 56 }, { name: 'TPU', val: 55 },
];

const TechDashboard: React.FC<TechDashboardProps> = ({ t }) => {
  const [activeTab, setActiveTab] = useState<'traffic' | 'security' | 'resources'>('traffic');
  const [progress, setProgress] = useState(0);

  // Auto-switch tabs every 5 seconds
  useEffect(() => {
    const duration = 5000;
    const intervalTime = 50;
    
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          // Switch tab
          setActiveTab(current => {
            if (current === 'traffic') return 'security';
            if (current === 'security') return 'resources';
            return 'traffic';
          });
          return 0;
        }
        return prev + (100 / (duration / intervalTime));
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="stats" className="py-12 relative overflow-hidden bg-black/40">
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617] to-[#050505]"></div>

        <div className="w-full max-w-[96%] mx-auto px-4 relative z-10">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
                
                <div className="lg:w-1/2">
                    <h2 className="text-4xl md:text-6xl font-black mb-6 text-white tracking-tight leading-tight font-tech">
                        {t.title_pre} <span className="brand-gradient-text">{t.title_highlight}</span>
                    </h2>
                    <p className="text-slate-400 text-lg mb-8 leading-relaxed max-w-xl">
                        {t.description}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div className="glass-panel p-6 rounded-2xl border-l-4 border-[#7a2828] hover:bg-white/5 transition-colors group">
                            <div className="flex justify-between items-start mb-2">
                                <div className="text-4xl font-black text-white group-hover:text-[#ffaaaa] transition-colors">99.9%</div>
                                <Activity className="text-[#a73737] animate-pulse" size={24} />
                            </div>
                            <div className="text-sm text-slate-400 font-semibold uppercase tracking-wider">{t.box1_label}</div>
                        </div>
                        <div className="glass-panel p-6 rounded-2xl border-l-4 border-[#a73737] hover:bg-white/5 transition-colors group">
                             <div className="flex justify-between items-start mb-2">
                                <div className="text-4xl font-black text-white group-hover:text-[#ffaaaa] transition-colors">&lt;50ms</div>
                                <RefreshCw className="text-[#a73737] animate-spin-slow" size={24} />
                            </div>
                            <div className="text-sm text-slate-400 font-semibold uppercase tracking-wider">{t.box2_label}</div>
                        </div>
                    </div>
                </div>

                <div className="lg:w-1/2 w-full">
                    <div className="glass-panel rounded-3xl p-1 border border-white/10 shadow-[0_0_40px_rgba(167,55,55,0.2)] relative group bg-[#0a0a0f] overflow-hidden">
                        <div className="flex border-b border-white/10 p-2 gap-2">
                            <button 
                                onClick={() => { setActiveTab('traffic'); setProgress(0); }}
                                className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold font-tech uppercase transition-all ${activeTab === 'traffic' ? 'bg-[#a73737]/20 text-[#ffaaaa] border border-[#a73737]/50' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                            >
                                <Activity size={14} /> Traffic
                            </button>
                            <button 
                                onClick={() => { setActiveTab('security'); setProgress(0); }}
                                className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold font-tech uppercase transition-all ${activeTab === 'security' ? 'bg-[#a73737]/20 text-[#ffaaaa] border border-[#a73737]/50' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                            >
                                <Shield size={14} /> Security
                            </button>
                            <button 
                                onClick={() => { setActiveTab('resources'); setProgress(0); }}
                                className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold font-tech uppercase transition-all ${activeTab === 'resources' ? 'bg-[#a73737]/20 text-[#ffaaaa] border border-[#a73737]/50' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                            >
                                <Cpu size={14} /> Resources
                            </button>
                        </div>

                        <div className="p-6 relative min-h-[300px]">
                            <div className="absolute top-4 right-6 flex items-center gap-2">
                                <span className="relative flex h-2 w-2">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a73737] opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff4d4d]"></span>
                                </span>
                                <span className="text-[10px] text-[#a73737] font-bold tracking-widest">{t.live_label}</span>
                            </div>

                            <div className="h-[250px] w-full mt-4">
                                <ResponsiveContainer width="100%" height="100%">
                                    {activeTab === 'resources' ? (
                                        <BarChart data={resourceData}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                            <XAxis dataKey="name" stroke="#64748b" tick={{fontSize: 10}} tickLine={false} axisLine={false} />
                                            <YAxis stroke="#64748b" tick={{fontSize: 10}} tickLine={false} axisLine={false} />
                                            <Tooltip 
                                                cursor={{fill: 'rgba(167,55,55,0.1)'}}
                                                contentStyle={{ backgroundColor: 'rgba(3, 0, 20, 0.9)', backdropFilter: 'blur(10px)', borderColor: '#a73737', borderRadius: '8px', color: '#f8fafc' }}
                                                itemStyle={{ color: '#ffaaaa' }}
                                            />
                                            <Bar dataKey="val" fill="#a73737" radius={[4, 4, 0, 0]} barSize={30} />
                                        </BarChart>
                                    ) : (
                                        <AreaChart data={activeTab === 'traffic' ? trafficData : securityData}>
                                            <defs>
                                                <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#a73737" stopOpacity={0.5}/>
                                                <stop offset="95%" stopColor="#a73737" stopOpacity={0}/>
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                            <XAxis dataKey="name" stroke="#64748b" tick={{fontSize: 10}} tickLine={false} axisLine={false} />
                                            <YAxis stroke="#64748b" tick={{fontSize: 10}} tickLine={false} axisLine={false} />
                                            <Tooltip 
                                                contentStyle={{ backgroundColor: 'rgba(3, 0, 20, 0.9)', backdropFilter: 'blur(10px)', borderColor: '#a73737', borderRadius: '8px', color: '#f8fafc' }}
                                                itemStyle={{ color: '#ffaaaa' }}
                                            />
                                            <Area 
                                                type="monotone" 
                                                dataKey="val" 
                                                stroke="#ff4d4d" 
                                                strokeWidth={2} 
                                                fillOpacity={1} 
                                                fill="url(#colorVal)" 
                                                animationDuration={1000}
                                            />
                                        </AreaChart>
                                    )}
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="absolute bottom-0 left-0 h-1 bg-[#a73737] transition-all duration-100 ease-linear rounded-b-3xl" style={{ width: `${progress}%` }}></div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default TechDashboard;