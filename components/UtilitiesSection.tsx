import React, { useState } from 'react';
import { Translation } from '../types';
import { Lock, FileJson, Binary, Copy, Check, Hash, RefreshCcw, ShieldCheck, Database, ArrowRightLeft, FileCode } from 'lucide-react';

interface UtilitiesSectionProps {
  t: Translation['utilities'];
}

const UtilitiesSection: React.FC<UtilitiesSectionProps> = ({ t }) => {
  return (
    <section id="utilities" className="py-16 relative bg-[#0a0a0f]">
       <div className="w-full max-w-[96%] mx-auto px-4 relative z-10">
        <div className="mb-12 text-center">
            <h2 className="text-sm font-bold tracking-[0.4em] text-[#a73737] uppercase mb-3 font-tech">UTILITIES</h2>
            <h3 className="text-4xl md:text-5xl font-black text-white font-tech tracking-tighter">{t.title}</h3>
            <p className="text-slate-400 mt-2 max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            <CryptoVaultWidget t={t} />
            <DataTranslatorWidget t={t} />
            <DevToolkitWidget t={t} />
        </div>
      </div>
    </section>
  );
};

// --- HELPER COMPONENTS ---
const CopyButton = ({ text, label, doneLabel }: { text: string, label: string, doneLabel: string }) => {
    const [copied, setCopied] = useState(false);
    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    return (
        <button 
            onClick={handleCopy}
            disabled={!text}
            className="px-3 py-1 bg-white/5 hover:bg-white/10 text-xs rounded border border-white/10 text-slate-400 hover:text-white transition-all flex items-center gap-1 disabled:opacity-30"
        >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? doneLabel : label}
        </button>
    );
};

// --- WIDGET 1: CRYPTO VAULT (Hash & Verify) ---
const CryptoVaultWidget = ({ t }: { t: Translation['utilities'] }) => {
    const [algo, setAlgo] = useState('SHA-256');
    const [input, setInput] = useState('');
    const [hash, setHash] = useState('');
    const [compare, setCompare] = useState('');
    const [match, setMatch] = useState<'idle' | 'match' | 'nomatch'>('idle');

    const generateHash = async () => {
        if (!input) { setHash(''); return; }
        const msgBuffer = new TextEncoder().encode(input);
        const hashBuffer = await crypto.subtle.digest(algo, msgBuffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        setHash(hashHex);
        setMatch('idle'); // reset compare status
    };

    const verifyHash = () => {
        if (!compare || !hash) { setMatch('idle'); return; }
        setMatch(compare.trim().toLowerCase() === hash.trim().toLowerCase() ? 'match' : 'nomatch');
    };

    return (
        <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden group flex flex-col h-full hover:border-[#a73737]/50 transition-colors">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#a73737]/20 flex items-center justify-center text-[#ffaaaa]">
                    <Lock size={20} />
                </div>
                <div>
                    <h4 className="font-bold text-white leading-none mb-1">{t.tool1_name}</h4>
                    <p className="text-[10px] text-slate-400 font-mono tracking-wider">{t.tool1_desc}</p>
                </div>
            </div>

            {/* Controls */}
            <div className="flex gap-2 mb-4">
                {['SHA-1', 'SHA-256', 'SHA-512'].map(a => (
                    <button 
                        key={a}
                        onClick={() => { setAlgo(a); setHash(''); setMatch('idle'); }}
                        className={`flex-1 py-1 text-[10px] font-bold border rounded transition-colors ${algo === a ? 'bg-[#a73737] border-[#a73737] text-white' : 'border-white/10 text-slate-500 hover:text-white'}`}
                    >
                        {a}
                    </button>
                ))}
            </div>

            {/* Input */}
            <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && generateHash()}
                placeholder={t.tool1_input_ph}
                className="w-full bg-black/50 border border-white/10 p-3 rounded text-white text-sm focus:border-[#a73737] outline-none font-mono mb-4"
            />

            {/* Output */}
            <div className="bg-black/80 border border-white/10 p-3 rounded h-20 overflow-y-auto break-all font-mono text-[10px] text-[#ffaaaa] mb-2 relative">
                {hash || <span className="text-slate-700 italic">...</span>}
            </div>
            <div className="flex justify-end mb-4">
                 <CopyButton text={hash} label={t.copy} doneLabel={t.copied} />
            </div>

            {/* Compare */}
            <div className="mt-auto pt-4 border-t border-white/5">
                <div className="relative">
                    <input 
                        value={compare}
                        onChange={(e) => { setCompare(e.target.value); if(match !== 'idle') setMatch('idle'); }}
                        onKeyDown={(e) => e.key === 'Enter' && verifyHash()}
                        placeholder={t.tool1_compare_ph}
                        className={`w-full bg-black/30 border p-2 pl-8 rounded text-slate-300 text-xs focus:outline-none transition-colors ${match === 'match' ? 'border-green-500/50' : match === 'nomatch' ? 'border-red-500/50' : 'border-white/10 focus:border-[#a73737]'}`}
                    />
                    <ShieldCheck size={14} className={`absolute left-2 top-2.5 ${match === 'match' ? 'text-green-500' : match === 'nomatch' ? 'text-red-500' : 'text-slate-600'}`} />
                    {match !== 'idle' && (
                        <span className={`absolute right-2 top-2 text-[10px] font-bold px-2 py-0.5 rounded ${match === 'match' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                            {match === 'match' ? t.match : t.no_match}
                        </span>
                    )}
                </div>
            </div>

            {/* Main Action */}
             <button 
                onClick={generateHash}
                className="w-full py-3 mt-4 bg-[#a73737] text-white font-bold text-xs tracking-widest hover:bg-[#c93030] transition-all rounded shadow-lg shadow-[#a73737]/20 active:scale-95"
            >
                {t.tool1_action}
            </button>
        </div>
    );
};

// --- WIDGET 2: DATA TRANSLATOR (Binary/Base64) ---
const DataTranslatorWidget = ({ t }: { t: Translation['utilities'] }) => {
    const [mode, setMode] = useState<'binary' | 'base64'>('binary');
    const [text, setText] = useState('');
    const [result, setResult] = useState('');

    const process = (action: 'encode' | 'decode') => {
        if (!text) { setResult(''); return; }
        try {
            if (mode === 'binary') {
                if (action === 'encode') {
                    const enc = new TextEncoder();
                    const uint8 = enc.encode(text);
                    let binString = '';
                    uint8.forEach(byte => {
                        binString += byte.toString(2).padStart(8, '0') + ' ';
                    });
                    setResult(binString.trim());
                } else {
                    const bins = text.trim().split(/\s+/);
                    const bytes = new Uint8Array(bins.map(b => parseInt(b, 2)));
                    setResult(new TextDecoder().decode(bytes));
                }
            } else {
                if (action === 'encode') {
                    // Unicode safe base64 encode
                    setResult(btoa(unescape(encodeURIComponent(text))));
                } else {
                    // Unicode safe base64 decode
                    setResult(decodeURIComponent(escape(atob(text))));
                }
            }
        } catch (e) {
            setResult('Error: Invalid Input Format');
        }
    };

    return (
        <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden group flex flex-col h-full hover:border-[#a73737]/50 transition-colors">
             <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#a73737]/20 flex items-center justify-center text-[#ffaaaa]">
                    <ArrowRightLeft size={20} />
                </div>
                <div>
                    <h4 className="font-bold text-white leading-none mb-1">{t.tool2_name}</h4>
                    <p className="text-[10px] text-slate-400 font-mono tracking-wider">{t.tool2_desc}</p>
                </div>
            </div>

            {/* Mode Tabs */}
            <div className="flex bg-black/40 p-1 rounded mb-4">
                <button 
                    onClick={() => { setMode('binary'); setResult(''); }}
                    className={`flex-1 py-1.5 text-xs font-bold rounded transition-all ${mode === 'binary' ? 'bg-[#a73737] text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    BINARY
                </button>
                <button 
                    onClick={() => { setMode('base64'); setResult(''); }}
                    className={`flex-1 py-1.5 text-xs font-bold rounded transition-all ${mode === 'base64' ? 'bg-[#a73737] text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    BASE64
                </button>
            </div>

             <textarea 
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), process('encode'))}
                placeholder={t.tool2_input_ph}
                className="w-full bg-black/50 border border-white/10 p-3 rounded text-white text-sm focus:border-[#a73737] outline-none font-mono mb-4 h-24 resize-none"
            />

            <div className="flex-grow flex flex-col">
                <div className="bg-black/80 border border-white/10 p-3 rounded h-24 overflow-y-auto break-all font-mono text-[10px] text-green-400 mb-2 relative">
                    {result || <span className="text-slate-700 italic">...</span>}
                </div>
                 <div className="flex justify-end mb-4">
                     <CopyButton text={result} label={t.copy} doneLabel={t.copied} />
                </div>
            </div>

            <div className="mt-auto grid grid-cols-2 gap-3">
                 <button 
                    onClick={() => process('encode')}
                    className="py-3 bg-[#a73737]/20 border border-[#a73737] text-[#ffaaaa] font-bold text-xs tracking-wider hover:bg-[#a73737] hover:text-white transition-all rounded"
                >
                    {t.tool2_action_enc}
                </button>
                 <button 
                    onClick={() => process('decode')}
                    className="py-3 border border-white/10 text-slate-400 font-bold text-xs tracking-wider hover:bg-white/10 hover:text-white transition-all rounded"
                >
                    {t.tool2_action_dec}
                </button>
            </div>
        </div>
    );
}

// --- WIDGET 3: DEV TOOLKIT (UUID & JSON) ---
const DevToolkitWidget = ({ t }: { t: Translation['utilities'] }) => {
    const [tab, setTab] = useState<'uuid' | 'json'>('uuid');
    const [content, setContent] = useState('');
    const [output, setOutput] = useState('');

    const generateUUID = () => {
        // Simple v4
        const newUuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
        
        // Mock JSON object for display
        const mockObj = {
            id: newUuid,
            type: "identity_v4",
            created: new Date().toISOString(),
            active: true
        };
        setOutput(JSON.stringify(mockObj, null, 2));
    };

    const formatJSON = () => {
        if (!content) return;
        try {
            const obj = JSON.parse(content);
            setOutput(JSON.stringify(obj, null, 2));
        } catch (e) {
            setOutput('Error: Invalid JSON Syntax');
        }
    };

    return (
        <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden group flex flex-col h-full hover:border-[#a73737]/50 transition-colors">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#a73737]/20 flex items-center justify-center text-[#ffaaaa]">
                    <FileCode size={20} />
                </div>
                <div>
                    <h4 className="font-bold text-white leading-none mb-1">{t.tool3_name}</h4>
                    <p className="text-[10px] text-slate-400 font-mono tracking-wider">{t.tool3_desc}</p>
                </div>
            </div>

             {/* Mode Tabs */}
             <div className="flex bg-black/40 p-1 rounded mb-4">
                <button 
                    onClick={() => { setTab('uuid'); setContent(''); setOutput(''); }}
                    className={`flex-1 py-1.5 text-xs font-bold rounded transition-all ${tab === 'uuid' ? 'bg-[#a73737] text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    UUID V4
                </button>
                <button 
                    onClick={() => { setTab('json'); setContent(''); setOutput(''); }}
                    className={`flex-1 py-1.5 text-xs font-bold rounded transition-all ${tab === 'json' ? 'bg-[#a73737] text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    JSON FORMAT
                </button>
            </div>

            {tab === 'json' && (
                 <textarea 
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), formatJSON())}
                    placeholder={t.tool3_input_ph}
                    className="w-full bg-black/50 border border-white/10 p-3 rounded text-white text-sm focus:border-[#a73737] outline-none font-mono mb-4 h-24 resize-none"
                />
            )}

            {tab === 'uuid' && (
                <div className="mb-4 h-24 flex items-center justify-center border border-white/5 bg-black/30 rounded border-dashed">
                    <p className="text-xs text-slate-500 text-center">Click Generate to create<br/>a secure Identity Object</p>
                </div>
            )}

            <div className="flex-grow flex flex-col">
                <div className="bg-black/80 border border-white/10 p-3 rounded h-32 overflow-y-auto font-mono text-[10px] text-blue-400 mb-2 relative whitespace-pre">
                    {output || <span className="text-slate-700 italic">...</span>}
                </div>
                 <div className="flex justify-end mb-4">
                     <CopyButton text={output} label={t.copy} doneLabel={t.copied} />
                </div>
            </div>

            <button 
                onClick={tab === 'uuid' ? generateUUID : formatJSON}
                className="w-full py-3 mt-auto bg-[#a73737] text-white font-bold text-xs tracking-widest hover:bg-[#c93030] transition-all rounded shadow-lg shadow-[#a73737]/20 active:scale-95 flex items-center justify-center gap-2"
            >
                {tab === 'uuid' ? <RefreshCcw size={14}/> : <FileJson size={14} />}
                {tab === 'uuid' ? t.tool3_action_uuid : t.tool3_action_json}
            </button>
        </div>
    );
};

export default UtilitiesSection;