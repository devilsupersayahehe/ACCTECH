import React, { useState, useRef } from 'react';
import { Translation } from '../types';
import { GoogleGenAI } from "@google/genai";
import { 
    FileSearch, ShieldAlert, FlaskConical, Lock, FileText, Image, Globe, 
    Smartphone, AlertTriangle, CheckCircle, Upload, Scan, FileCode, Eye, Zap, Key,
    Hash, Braces, Fingerprint, Activity, Terminal, AlertOctagon, Info, ShieldCheck, Crown, LockKeyhole
} from 'lucide-react';

interface PremiumServicesProps {
  t: Translation['premium'];
}

// Helper: Convert File to Base64 for AI
const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        resolve(base64String);
    };
    reader.readAsDataURL(file);
  });
  
  return {
    inlineData: {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    },
  };
};

const PremiumServices: React.FC<PremiumServicesProps> = ({ t }) => {
  const [activeTab, setActiveTab] = useState<'meta' | 'ai' | 'crypto'>('meta');

  return (
    <section id="premium" className="py-20 relative bg-[#020204]">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#a73737] rounded-full mix-blend-screen filter blur-[150px] opacity-10"></div>
        
        <div className="w-full max-w-[96%] mx-auto px-4 relative z-10">
            {/* Header */}
            <div className="mb-12 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-[#ffd700]/30 bg-[#ffd700]/5 text-[#ffd700] text-xs font-bold tracking-widest mb-4">
                    <span className="w-2 h-2 rounded-full bg-[#ffd700] animate-pulse"></span>
                    ENTERPRISE GRADE
                </div>
                <h2 className="text-4xl md:text-6xl font-black text-white font-tech tracking-tighter mb-4">
                    {t.title}
                </h2>
                <p className="text-slate-400 max-w-2xl mx-auto">{t.subtitle}</p>
            </div>

            {/* Tabs */}
            <div className="flex justify-center mb-10 gap-2 md:gap-4 flex-wrap">
                <TabButton 
                    active={activeTab === 'meta'} 
                    onClick={() => setActiveTab('meta')} 
                    icon={FileSearch} 
                    label={t.tab1} 
                />
                <TabButton 
                    active={activeTab === 'ai'} 
                    onClick={() => setActiveTab('ai')} 
                    icon={ShieldAlert} 
                    label={t.tab2} 
                />
                <TabButton 
                    active={activeTab === 'crypto'} 
                    onClick={() => setActiveTab('crypto')} 
                    icon={FlaskConical} 
                    label={t.tab3} 
                />
            </div>

            {/* Content Area */}
            <div className="glass-panel p-1 rounded-3xl min-h-[500px] border border-white/10 relative overflow-hidden transition-all duration-500">
                {activeTab === 'meta' && <MetadataScanner t={t} />}
                {activeTab === 'ai' && <AiAnalyzer t={t} />}
                {activeTab === 'crypto' && <CryptoLab t={t} />}
            </div>
        </div>
    </section>
  );
};

const TabButton = ({ active, onClick, icon: Icon, label }: any) => (
    <button 
        onClick={onClick}
        className={`px-6 py-4 rounded-xl flex items-center gap-3 transition-all duration-300 font-bold tracking-wider text-sm border ${
            active 
            ? 'bg-[#a73737] border-[#a73737] text-white shadow-[0_0_20px_#a73737]' 
            : 'bg-black/40 border-white/10 text-slate-400 hover:text-white hover:border-white/30'
        }`}
    >
        <Icon size={18} className={active ? 'animate-bounce' : ''} />
        {label}
    </button>
);

// --- 1. METADATA SCANNER (REAL AI INTEGRATION) ---
interface MetaAnalysis {
    fileInfo: { name: string; size: string; type: string };
    metadata: { key: string; val: string; layer: string }[];
    riskScore: number;
    risks: { type: string; desc: string; severity: 'high' | 'medium' | 'low' }[];
}

const MetadataScanner = ({ t }: { t: Translation['premium'] }) => {
    const [scanning, setScanning] = useState(false);
    const [result, setResult] = useState<MetaAnalysis | null>(null);
    const [error, setError] = useState('');
    const [showPremiumGate, setShowPremiumGate] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Premium Gate for Large Files (> 2MB)
        if (file.size > 2 * 1024 * 1024) {
            setShowPremiumGate(true);
            if(fileInputRef.current) fileInputRef.current.value = '';
            return;
        }

        setError('');
        setShowPremiumGate(false);
        setScanning(true);
        setResult(null);

        try {
            const sizeMB = (file.size / 1024 / 1024).toFixed(2) + ' MB';
            
            // 1. Prepare file for AI
            const filePart = await fileToGenerativePart(file);

            // 2. Call Neural Engine
            // Using gemini-1.5-flash as it is most stable for API keys without preview access
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const prompt = `
            Analyze this file (metadata, content, visual features) for security and privacy risks.
            Extract ANY visible text, hidden metadata fields you can infer, software versions, or PII.

            Return a valid JSON object with this exact structure (do NOT add markdown formatting):
            {
              "metadata": [
                { "key": "Name of attribute (e.g. Software, Author, GPS)", "val": "Value found", "layer": "Layer Name (e.g. EXIF, Content, Header)" }
              ],
              "risks": [
                { "type": "Risk Type (e.g. Privacy Leak)", "desc": "Description of risk", "severity": "high" | "medium" | "low" }
              ],
              "riskScore": number (0-100, where 100 is Safe, 0 is Dangerous)
            }
            If the file is clean, return an empty risks array and high score.
            `;

            const response = await ai.models.generateContent({
                model: 'gemini-1.5-flash', 
                contents: {
                    parts: [filePart, { text: prompt }]
                }
            });

            const jsonStr = response.text.replace(/```json|```/g, '').trim();
            const aiData = JSON.parse(jsonStr);

            setResult({
                fileInfo: { name: file.name, size: sizeMB, type: file.type },
                metadata: aiData.metadata || [],
                riskScore: aiData.riskScore ?? 95,
                risks: aiData.risks || []
            });

        } catch (err: any) {
            console.error("Analysis Failed:", err);
            // Translate the raw 404 to a user-friendly message if applicable
            if (err.message && err.message.includes('404')) {
                setError('Backend API Error: Neural Model unavailable. Check API Key permissions.');
            } else {
                setError(`Connection interrupted: ${err.message || 'Unknown error'}. Please check internet.`);
            }
        } finally {
            setScanning(false);
            if(fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    return (
        <div className="p-6 md:p-10 animate-[fadeIn_0.5s_ease-out]">
            <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept=".jpg,.jpeg,.png,.webp,.pdf"
            />
            <div className="flex flex-col lg:flex-row gap-8 h-full">
                {/* Upload Zone */}
                <div className="w-full lg:w-1/3 space-y-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Scan className="text-[#a73737]" /> {t.meta_title}
                    </h3>
                    <p className="text-xs text-slate-400">{t.meta_desc}</p>
                    
                    <div 
                        onClick={() => !scanning && fileInputRef.current?.click()}
                        className={`border-2 border-dashed border-white/20 rounded-2xl h-64 flex flex-col items-center justify-center cursor-pointer hover:border-[#a73737] hover:bg-[#a73737]/5 transition-all group relative overflow-hidden ${scanning ? 'pointer-events-none opacity-80' : ''}`}
                    >
                        {scanning ? (
                            <div className="flex flex-col items-center">
                                <div className="w-16 h-16 border-4 border-[#a73737] border-t-transparent rounded-full animate-spin mb-4"></div>
                                <span className="text-xs font-mono text-[#a73737] animate-pulse">{t.meta_scanning}</span>
                                <span className="text-[10px] text-slate-500 mt-2">Neural Engine Processing...</span>
                            </div>
                        ) : (
                            <>
                                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <Upload className="text-slate-400 group-hover:text-white" />
                                </div>
                                <p className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors">{t.meta_drop}</p>
                                <p className="text-[10px] text-slate-500 mt-2">Images (JPG, PNG) & PDF supported</p>
                            </>
                        )}
                        {/* Scanline */}
                        {scanning && <div className="absolute top-0 left-0 w-full h-1 bg-[#a73737] shadow-[0_0_10px_#a73737] animate-[scan-down_2s_linear_infinite]"></div>}
                    </div>

                    {/* Features Legend */}
                    <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500">
                        <div className="flex items-center gap-1"><CheckCircle size={10} className="text-green-500" /> AI File Identification</div>
                        <div className="flex items-center gap-1"><CheckCircle size={10} className="text-green-500" /> Deep Extraction</div>
                        <div className="flex items-center gap-1"><CheckCircle size={10} className="text-green-500" /> Risk Scoring</div>
                        <div className="flex items-center gap-1"><CheckCircle size={10} className="text-yellow-500" /> Sanitization</div>
                    </div>
                </div>

                {/* Results Zone */}
                <div className="w-full lg:w-2/3 bg-black/40 border border-white/10 rounded-2xl p-6 relative min-h-[400px]">
                    
                    {/* Premium Gate Overlay */}
                    {showPremiumGate && (
                         <div className="absolute inset-0 bg-black/95 z-30 flex items-center justify-center p-6 text-center rounded-2xl backdrop-blur-sm">
                             <div className="max-w-md animate-[fadeIn_0.3s_ease-out]">
                                <div className="w-20 h-20 bg-[#a73737]/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#a73737]/50 shadow-[0_0_30px_rgba(167,55,55,0.3)]">
                                    <Crown size={40} className="text-[#ffaaaa] animate-pulse" />
                                </div>
                                <h4 className="text-2xl font-black text-white font-tech mb-3 tracking-wide">{t.gate_title}</h4>
                                <p className="text-slate-400 text-sm mb-8 leading-relaxed">{t.gate_desc}</p>
                                <button onClick={() => setShowPremiumGate(false)} className="w-full py-4 bg-[#a73737] hover:bg-[#c93030] text-white font-bold rounded-lg tracking-[0.2em] text-xs transition-all shadow-[0_0_20px_rgba(167,55,55,0.4)] hover:scale-105">
                                    {t.gate_btn}
                                </button>
                                <button onClick={() => setShowPremiumGate(false)} className="block mx-auto mt-6 text-xs text-slate-600 hover:text-white transition-colors">
                                    {t.gate_link}
                                </button>
                             </div>
                         </div>
                    )}

                    {error && (
                        <div className="absolute inset-0 bg-black/80 z-20 flex items-center justify-center p-6 text-center">
                            <div className="bg-red-900/20 border border-red-500 p-6 rounded-xl">
                                <AlertTriangle className="mx-auto text-red-500 mb-2" size={32} />
                                <p className="text-red-400 text-sm font-bold">{error}</p>
                                <button onClick={() => setError('')} className="mt-4 px-4 py-2 bg-white/10 hover:bg-white/20 rounded text-xs text-white">Try Again</button>
                            </div>
                        </div>
                    )}
                    
                    {!result ? (
                        <div className="flex flex-col items-center justify-center h-full text-slate-600 font-mono text-sm gap-4">
                            <FileSearch size={48} className="opacity-20" />
                            [WAITING FOR FILE INPUT STREAM...]
                        </div>
                    ) : (
                        <div className="animate-[fadeIn_0.5s_ease-out] flex flex-col h-full">
                             {/* Header Result */}
                             <div className="flex flex-wrap justify-between items-start mb-6 border-b border-white/10 pb-4 gap-4">
                                <div>
                                    <h4 className="text-white font-bold text-lg break-all">{result.fileInfo.name}</h4>
                                    <div className="flex gap-4 text-xs text-slate-500 mt-1 font-mono">
                                        <span>SIZE: {result.fileInfo.size}</span>
                                        <span>TYPE: {result.fileInfo.type}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end">
                                    <div className={`px-3 py-1 rounded font-bold text-sm border flex items-center gap-2 ${result.riskScore < 50 ? 'bg-red-500/20 border-red-500 text-red-500' : result.riskScore < 80 ? 'bg-yellow-500/20 border-yellow-500 text-yellow-500' : 'bg-green-500/20 border-green-500 text-green-500'}`}>
                                        <ShieldCheck size={14} /> SCORE: {result.riskScore}/100
                                    </div>
                                    <span className="text-[10px] text-slate-500 mt-1">
                                        {result.riskScore < 50 ? 'CRITICAL RISK' : result.riskScore < 80 ? 'WARNING' : 'SAFE'}
                                    </span>
                                </div>
                             </div>

                             <div className="flex-1 overflow-y-auto mb-4 pr-2 custom-scrollbar">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Metadata Table */}
                                    <div>
                                        <h5 className="text-[#a73737] text-xs font-bold uppercase mb-3 flex items-center gap-2">
                                            <FileCode size={12}/> Extracted Data
                                        </h5>
                                        <div className="space-y-2">
                                            {result.metadata.length === 0 ? <p className="text-slate-500 text-xs italic">No metadata found.</p> :
                                            result.metadata.map((m, i) => (
                                                <div key={i} className="flex justify-between text-xs border-b border-white/5 pb-1">
                                                    <span className="text-slate-500 font-bold">{m.key}</span>
                                                    <span className="text-slate-300 font-mono text-right truncate max-w-[150px]">{m.val}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Risk Analysis */}
                                    <div>
                                        <h5 className="text-yellow-500 text-xs font-bold uppercase mb-3 flex items-center gap-2">
                                            <AlertTriangle size={12}/> Risk Analysis
                                        </h5>
                                        {result.risks.length === 0 ? (
                                            <div className="p-4 bg-green-500/5 border border-green-500/30 rounded-lg flex flex-col items-center justify-center text-center">
                                                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center mb-2">
                                                    <ShieldCheck className="text-green-500" size={20} />
                                                </div>
                                                <span className="text-green-500 text-sm font-bold">No Threats Detected</span>
                                                <span className="text-slate-500 text-[10px] mt-1">File appears clean of hidden risks.</span>
                                            </div>
                                        ) : (
                                            <div className="space-y-2">
                                                {result.risks.map((r, i) => (
                                                    <div key={i} className={`p-3 rounded border border-l-4 text-xs ${r.severity === 'high' ? 'bg-red-500/10 border-red-500' : 'bg-yellow-500/10 border-yellow-500'}`}>
                                                        <div className="font-bold text-white mb-1">{r.type}</div>
                                                        <div className="text-slate-400">{r.desc}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                             </div>

                             {/* Sanitization Action (Mock) */}
                             <div className="mt-auto pt-4 border-t border-white/10 flex flex-col md:flex-row gap-4 items-center justify-between">
                                <p className="text-[10px] text-slate-500 italic">
                                    <AlertOctagon size={10} className="inline mr-1 text-yellow-500"/>
                                    Warning: Cleaning metadata may affect legal validity of documents.
                                </p>
                                <div className="flex gap-2 w-full md:w-auto">
                                    <button className="flex-1 md:flex-none px-4 py-2 border border-white/20 rounded hover:bg-white/10 transition-colors text-xs text-white">
                                        View JSON
                                    </button>
                                    <button className="flex-1 md:flex-none bg-[#a73737] hover:bg-[#c93030] text-white px-6 py-2 rounded font-bold text-xs tracking-widest transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#a73737]/20">
                                        <ShieldAlert size={14} /> {t.meta_clean}
                                    </button>
                                </div>
                             </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- 2. AI SECURITY ANALYZER (HYBRID - REAL FUNCTIONING) ---
const AiAnalyzer = ({ t }: { t: Translation['premium'] }) => {
    const [text, setText] = useState('');
    const [loading, setLoading] = useState(false);
    const [analysis, setAnalysis] = useState<any[]>([]);
    const [confidence, setConfidence] = useState(0);
    const [stage, setStage] = useState('');
    const [apiError, setApiError] = useState('');
    const [isClean, setIsClean] = useState(false);

    // Pre-processing Regex Layer (Fast Client-side check)
    const regexScan = (input: string) => {
        const findings = [];
        // Generic API Key Pattern
        if (input.match(/(api_key|apikey|secret|token)[\s=:"']+[a-zA-Z0-9]{16,}/i)) {
            findings.push({ type: 'PATTERN', label: 'Potential API Key', text: 'Regex detected key pattern' });
        }
        // Email
        if (input.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)) {
            findings.push({ type: 'PII', label: 'Email Address', text: 'Regex detected email' });
        }
        // AWS Key Pattern
        if (input.match(/AKIA[0-9A-Z]{16}/)) {
             findings.push({ type: 'CRITICAL', label: 'AWS Access Key ID', text: 'Regex detected AWS Key' });
        }
        return findings;
    };

    const analyzeText = async () => {
        if (!text.trim()) return;
        setLoading(true);
        setAnalysis([]);
        setConfidence(0);
        setApiError('');
        setIsClean(false);
        
        try {
            // Stage 1: Local Regex (Fast)
            setStage('Running Pattern Detection (Layer 1)...');
            const localFindings = regexScan(text);
            await new Promise(r => setTimeout(r, 300)); // UI delay

            // Stage 2: AI Context Analysis (Deep)
            setStage('Connecting to Neural Core (Real-time Analysis)...');
            
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const prompt = `
            You are a Cyber Security Expert. Analyze the provided code/log/text.
            
            Task:
            1. Identify sensitive data (API Keys, Passwords, PII, Internal IPs).
            2. **CRITICAL:** Analyze context. Is this a REAL credential or an EXAMPLE/PLACEHOLDER?
               - Example: "api_key = '12345'" is an example. 
               - Real: "api_key = 'AIzaSy...'" looks real.
            3. Provide a remediation recommendation.

            Return a valid JSON object with this exact structure (no markdown):
            {
              "findings": [
                { 
                  "type": "CRITICAL" | "WARNING" | "INFO", 
                  "label": "Short Title", 
                  "text": "The sensitive snippet",
                  "is_real": boolean, 
                  "remediation": "How to fix"
                }
              ],
              "confidence": number (0-100)
            }
            
            Text to analyze:
            ${text.substring(0, 3000)} 
            `;

            // Using gemini-1.5-flash as default to ensure availability and avoid 404 on preview models
            const response = await ai.models.generateContent({
                model: 'gemini-1.5-flash', 
                contents: prompt,
            });

            const jsonStr = response.text.replace(/```json|```/g, '').trim();
            let aiResult;
            try {
                aiResult = JSON.parse(jsonStr);
            } catch (parseErr) {
                console.error("JSON Parse Error", parseErr);
                // Fallback if AI returns bad JSON
                aiResult = { findings: localFindings, confidence: 50 };
            }
            
            const finalFindings = (aiResult.findings && aiResult.findings.length > 0) ? aiResult.findings : localFindings;
            
            setAnalysis(finalFindings);
            setConfidence(aiResult.confidence || (localFindings.length > 0 ? 60 : 100));
            
            if (finalFindings.length === 0) {
                setIsClean(true);
            }

        } catch (error: any) {
            console.error(error);
            // Translate error
            if (error.message && error.message.includes('404')) {
                 setApiError('Neural Engine Model unavailable. Please check your API plan or region.');
            } else {
                 setApiError(error.message || 'Connection failed');
            }
           
            // Fallback to regex findings if API fails
            const localFindings = regexScan(text);
            setAnalysis(localFindings);
            setConfidence(localFindings.length > 0 ? 40 : 0);
            if (localFindings.length === 0) setIsClean(true); 
        } finally {
            setLoading(false);
            setStage('');
        }
    };

    return (
        <div className="p-6 md:p-10 animate-[fadeIn_0.5s_ease-out] h-full flex flex-col md:flex-row gap-6">
            <div className="flex-1 flex flex-col">
                 <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
                    <ShieldAlert className="text-[#a73737]" /> {t.ai_title}
                </h3>
                <p className="text-xs text-slate-400 mb-4">{t.ai_desc}</p>
                
                <div className="relative flex-grow">
                     <textarea 
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder={t.ai_placeholder}
                        className="w-full h-64 md:h-full bg-black/50 border border-white/10 p-4 rounded-xl text-xs font-mono text-slate-300 focus:border-[#a73737] outline-none resize-none"
                    />
                    <div className="absolute bottom-4 right-4 flex items-center gap-3">
                        {loading && <span className="text-[10px] text-[#a73737] animate-pulse font-mono">{stage}</span>}
                        <button 
                            onClick={analyzeText}
                            disabled={loading}
                            className="bg-[#a73737] hover:bg-[#c93030] text-white px-6 py-2 rounded-lg font-bold text-xs tracking-widest shadow-lg shadow-[#a73737]/20 flex items-center gap-2 disabled:opacity-50"
                        >
                            {loading ? <Activity className="animate-spin" size={14}/> : <Zap size={14} />} 
                            {loading ? 'PROCESSING...' : t.ai_analyze}
                        </button>
                    </div>
                </div>
            </div>

            <div className="w-full md:w-80 bg-[#050505] border-l border-white/10 p-4 flex flex-col h-[500px] md:h-auto relative">
                 {apiError && (
                    <div className="mb-2 p-2 bg-red-900/20 border border-red-500 rounded text-[10px] text-red-300">
                        <strong>System Warning:</strong> {apiError}. <br/>Showing offline pattern matches only.
                    </div>
                )}

                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center justify-between">
                    {t.ai_detect}
                    <span className="bg-white/10 px-2 rounded text-white">{analysis.length}</span>
                </h4>
                
                <div className="space-y-3 overflow-y-auto flex-1 custom-scrollbar pr-1">
                    {analysis.length === 0 && !isClean && (
                        <div className="flex flex-col items-center justify-center h-full text-slate-600 text-xs gap-2">
                             <Terminal size={32} className="opacity-20"/>
                             {loading ? 'Analyzing patterns...' : 'Waiting for input...'}
                        </div>
                    )}

                    {/* Clean State Display */}
                    {isClean && !loading && (
                        <div className="h-full flex flex-col items-center justify-center animate-[fadeIn_0.5s_ease-out]">
                            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center border border-green-500/30 mb-4 shadow-[0_0_30px_rgba(34,197,94,0.1)]">
                                <LockKeyhole className="text-green-500 w-10 h-10" />
                            </div>
                            <h5 className="text-green-400 font-bold text-lg mb-1">{t.safe_title}</h5>
                            <p className="text-slate-500 text-xs text-center px-4">
                                {t.safe_desc}
                            </p>
                            <div className="mt-6 flex items-center gap-2 text-[10px] text-slate-600 border border-white/5 px-3 py-1 rounded-full">
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                                {t.safe_verified}
                            </div>
                        </div>
                    )}

                    {analysis.map((item, i) => (
                        <div key={i} className={`p-3 rounded border-l-2 relative group bg-white/5 animate-[slideIn_0.3s_ease-out] ${
                            item.type === 'CRITICAL' ? 'border-red-500' : 
                            item.type === 'WARNING' ? 'border-yellow-500' : 
                            'border-blue-500'
                        }`}>
                            <div className="flex justify-between items-start mb-1">
                                <span className={`text-[10px] font-bold ${
                                    item.type === 'CRITICAL' ? 'text-red-500' : 
                                    item.type === 'WARNING' ? 'text-yellow-500' : 
                                    'text-blue-500'
                                }`}>{item.type}</span>
                                {item.is_real !== undefined && (
                                    <span className={`text-[9px] px-1 rounded ${item.is_real ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                                        {item.is_real ? 'REAL DATA' : 'EXAMPLE'}
                                    </span>
                                )}
                            </div>
                            <div className="text-white text-xs font-bold mb-1">{item.label}</div>
                            <code className="block text-[10px] bg-black/50 px-2 py-1.5 rounded text-slate-400 break-all mb-2 border border-white/5">
                                {item.text}
                            </code>
                            {item.remediation && (
                                <div className="flex items-start gap-1 text-[10px] text-slate-500 bg-white/5 p-2 rounded">
                                    <Info size={10} className="mt-0.5 shrink-0"/>
                                    {item.remediation}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
                
                {(analysis.length > 0 || isClean) && (
                    <div className="mt-4 pt-4 border-t border-white/10">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] text-slate-500">AI Confidence:</span>
                            <span className={`text-xs font-bold ${confidence > 80 ? 'text-green-500' : 'text-yellow-500'}`}>{confidence}%</span>
                        </div>
                        <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                            <div className={`h-full ${confidence > 80 ? 'bg-green-500' : 'bg-yellow-500'}`} style={{ width: `${confidence}%` }}></div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// --- 3. CRYPTO LAB (Detailed 5 Modules) ---
const CryptoLab = ({ t }: { t: Translation['premium'] }) => {
    const [module, setModule] = useState<'hash' | 'sym' | 'asym' | 'sign' | 'visual'>('hash');

    return (
        <div className="h-full flex flex-col md:flex-row">
            {/* Module Sidebar */}
            <div className="w-full md:w-48 bg-black/30 border-r border-white/10 p-2 flex md:flex-col gap-1 overflow-x-auto">
                {[
                    { id: 'hash', label: 'Hash Lab', icon: Hash },
                    { id: 'sym', label: 'Symmetric', icon: Lock },
                    { id: 'asym', label: 'Asymmetric', icon: Key },
                    { id: 'sign', label: 'Signature', icon: Fingerprint },
                    { id: 'visual', label: 'Analysis', icon: Activity },
                ].map((m) => (
                    <button
                        key={m.id}
                        onClick={() => setModule(m.id as any)}
                        className={`flex items-center gap-2 p-3 text-xs font-bold rounded transition-colors whitespace-nowrap ${module === m.id ? 'bg-[#a73737] text-white' : 'text-slate-400 hover:bg-white/5'}`}
                    >
                        <m.icon size={14} /> {m.label}
                    </button>
                ))}
            </div>

            {/* Main Lab Area */}
            <div className="flex-1 p-6 md:p-10 overflow-y-auto">
                <div className="mb-4 flex items-center justify-between">
                     <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <FlaskConical className="text-[#a73737]" /> {module.toUpperCase()} LAB
                    </h3>
                    <span className="text-[10px] bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded border border-yellow-500/30">EDUCATIONAL PURPOSE ONLY</span>
                </div>

                {module === 'hash' && <HashModule />}
                {module === 'sym' && <SymmetricModule />}
                {module === 'asym' && <AsymmetricModule />}
                {module === 'sign' && <SignatureModule />}
                {module === 'visual' && <VisualModule />}
            </div>
        </div>
    );
};

// --- Module 1: Hash Lab ---
const HashModule = () => {
    const [input, setInput] = useState('');
    const [algo, setAlgo] = useState('SHA-256');
    const [output, setOutput] = useState('');
    const [error, setError] = useState('');
    
    const computeHash = async () => {
        if(!input) return;
        setError('');
        if (!window.crypto || !window.crypto.subtle) {
             setError('Browser Crypto API not available. Ensure HTTPS connection.');
             return;
        }
        try {
            const msgBuffer = new TextEncoder().encode(input);
            const hashBuffer = await crypto.subtle.digest(algo, msgBuffer);
            const hashArray = Array.from(new Uint8Array(hashBuffer));
            const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
            setOutput(hashHex);
        } catch (e: any) {
             setError('Crypto API Error. Ensure site is on HTTPS.');
        }
    };

    return (
        <div className="space-y-4 animate-[fadeIn_0.3s_ease-out]">
            <div className="flex gap-2">
                {['SHA-1', 'SHA-256', 'SHA-512'].map(a => (
                    <button key={a} onClick={() => {setAlgo(a); setOutput('');}} className={`px-3 py-1 rounded text-xs border ${algo === a ? 'bg-[#a73737] border-[#a73737] text-white' : 'border-white/10 text-slate-500'}`}>{a}</button>
                ))}
            </div>
            <textarea 
                value={input} onChange={e => setInput(e.target.value)} 
                className="w-full h-32 bg-black/50 border border-white/10 p-3 text-sm text-white font-mono focus:border-[#a73737] outline-none"
                placeholder="Enter text to hash..."
            />
            <button onClick={computeHash} className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded text-xs font-bold">COMPUTE HASH</button>
            <div className="bg-black/80 p-4 border border-white/10 rounded font-mono text-xs text-[#ffaaaa] break-all">
                {error ? <span className="text-red-500">{error}</span> : output || '// Output will appear here'}
            </div>
        </div>
    );
};

// --- Module 2: Symmetric Lab ---
const SymmetricModule = () => {
    const [key, setKey] = useState<CryptoKey | null>(null);
    const [iv, setIv] = useState<Uint8Array | null>(null);
    const [input, setInput] = useState('Secret Message');
    const [encrypted, setEncrypted] = useState('');
    const [error, setError] = useState('');

    const genKey = async () => {
         if (!window.crypto || !window.crypto.subtle) {
             setError('Secure context required (HTTPS) for Crypto API.');
             return;
        }
        try {
            const k = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
            setKey(k);
            setIv(crypto.getRandomValues(new Uint8Array(12)));
            setError('');
        } catch (e) {
            setError('Crypto API Error: Secure context required (HTTPS).');
        }
    };

    const encrypt = async () => {
        setError('');
        if (!window.crypto || !window.crypto.subtle) {
             setError('Secure context required (HTTPS).');
             return;
        }
        try {
            if(!key || !iv) await genKey();
            if(!key || !iv) return; // check again
            const encoded = new TextEncoder().encode(input);
            // @ts-ignore - TS sometimes complains about IV types
            const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, key, encoded);
            const buffer = new Uint8Array(cipher);
            setEncrypted(Array.from(buffer).map(b => b.toString(16).padStart(2, '0')).join(''));
        } catch (e) {
            setError('Encryption Failed. Check console or HTTPS.');
        }
    };

    return (
        <div className="space-y-4 animate-[fadeIn_0.3s_ease-out]">
            <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-white">ALGORITHM: AES-256-GCM</span>
                <button onClick={genKey} className="text-xs text-[#a73737] hover:text-white border border-[#a73737] px-2 py-1 rounded">Generate New Key</button>
            </div>
            {error && <div className="text-red-500 text-xs mb-2 bg-red-900/10 p-2 border border-red-500 rounded">{error}</div>}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/40 p-3 rounded border border-white/10">
                    <div className="text-[10px] text-slate-500 mb-1">KEY (HIDDEN)</div>
                    <div className="h-2 w-full bg-white/10 rounded overflow-hidden"><div className="h-full bg-green-500 w-full animate-pulse"></div></div>
                </div>
                <div className="bg-black/40 p-3 rounded border border-white/10">
                    <div className="text-[10px] text-slate-500 mb-1">IV (NONCE)</div>
                    <div className="text-xs font-mono text-slate-300">{iv ? Buffer.from(iv).toString('hex').substring(0,10)+'...' : 'Not Set'}</div>
                </div>
            </div>
            <input value={input} onChange={e => setInput(e.target.value)} className="w-full bg-black/50 border border-white/10 p-3 text-sm text-white font-mono" />
            <button onClick={encrypt} className="bg-[#a73737] text-white px-4 py-2 rounded text-xs font-bold w-full">ENCRYPT DATA</button>
            <div className="bg-black/80 p-4 border border-white/10 rounded font-mono text-xs text-blue-400 break-all">
                {encrypted || '// Ciphertext'}
            </div>
        </div>
    );
};

// --- Module 3: Asymmetric Lab ---
const AsymmetricModule = () => {
    const [keys, setKeys] = useState<CryptoKeyPair | null>(null);
    const [pubKeyPem, setPubKeyPem] = useState('');
    const [error, setError] = useState('');

    const generate = async () => {
        if (!window.crypto || !window.crypto.subtle) {
             setError('Secure context required (HTTPS).');
             return;
        }
        try {
            const k = await crypto.subtle.generateKey(
                { name: "RSA-OAEP", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" },
                true,
                ["encrypt", "decrypt"]
            );
            setKeys(k);
            // Export public key to show
            const exported = await crypto.subtle.exportKey("spki", k.publicKey);
            const exportedAsString = String.fromCharCode(...new Uint8Array(exported));
            setPubKeyPem(btoa(exportedAsString));
            setError('');
        } catch (e) {
            setError('RSA Generation Failed. Secure context (HTTPS) required.');
        }
    };

    return (
        <div className="space-y-4 animate-[fadeIn_0.3s_ease-out]">
            <p className="text-xs text-slate-400">RSA-2048 Generation & Encryption Demo.</p>
            {error && <div className="text-red-500 text-xs mb-2">{error}</div>}
            <button onClick={generate} className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded text-xs font-bold w-full flex items-center justify-center gap-2">
                <Key size={14}/> GENERATE KEYPAIR
            </button>
            <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border border-white/10 rounded bg-green-900/10">
                    <div className="text-xs font-bold text-green-500 mb-2">PUBLIC KEY</div>
                    <div className="text-[10px] font-mono text-slate-400 break-all h-32 overflow-y-auto custom-scrollbar">
                        {pubKeyPem || 'Generating...'}
                    </div>
                </div>
                <div className="p-4 border border-white/10 rounded bg-red-900/10">
                    <div className="text-xs font-bold text-red-500 mb-2">PRIVATE KEY</div>
                    <div className="flex items-center justify-center h-32 text-slate-600 text-[10px] italic">
                        [SECURELY STORED IN MEMORY]
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Module 4: Signature Lab ---
const SignatureModule = () => {
    return (
        <div className="space-y-4 animate-[fadeIn_0.3s_ease-out] flex flex-col items-center justify-center h-64 text-center">
            <Fingerprint size={48} className="text-[#a73737] mb-4 opacity-50" />
            <h4 className="text-white font-bold">DIGITAL SIGNATURE DEMO</h4>
            <p className="text-xs text-slate-400 max-w-sm">
                Simulates hashing a message and signing the hash with a Private Key (ECDSA).
                <br/>(Coming in v3.1 update)
            </p>
        </div>
    );
};

// --- Module 5: Visual Lab (Avalanche) ---
const VisualModule = () => {
    const [inputA, setInputA] = useState('Hello World');
    const [inputB, setInputB] = useState('Hello world'); // small change
    const [hashA, setHashA] = useState('');
    const [hashB, setHashB] = useState('');
    const [diff, setDiff] = useState(0);

    const compare = async () => {
        if (!window.crypto || !window.crypto.subtle) return;
        try {
            const bufA = new TextEncoder().encode(inputA);
            const bufB = new TextEncoder().encode(inputB);
            
            const hA = await crypto.subtle.digest('SHA-256', bufA);
            const hB = await crypto.subtle.digest('SHA-256', bufB);

            const arrA = new Uint8Array(hA);
            const arrB = new Uint8Array(hB);

            setHashA(Array.from(arrA).map(b => b.toString(16).padStart(2,'0')).join(''));
            setHashB(Array.from(arrB).map(b => b.toString(16).padStart(2,'0')).join(''));

            // Calculate bit difference
            let d = 0;
            for(let i=0; i<arrA.length; i++) {
                let x = arrA[i] ^ arrB[i]; // XOR
                while(x > 0) {
                    if((x & 1) === 1) d++;
                    x >>= 1;
                }
            }
            setDiff(d);
        } catch (e) {
            // handle crypto error
        }
    };

    return (
        <div className="space-y-4 animate-[fadeIn_0.3s_ease-out]">
            <h4 className="text-sm font-bold text-white mb-2">AVALANCHE EFFECT VISUALIZER</h4>
            <div className="grid grid-cols-2 gap-4">
                <input value={inputA} onChange={e=>setInputA(e.target.value)} className="bg-black/50 border border-white/10 p-2 text-xs text-white" />
                <input value={inputB} onChange={e=>setInputB(e.target.value)} className="bg-black/50 border border-white/10 p-2 text-xs text-white" />
            </div>
            <button onClick={compare} className="w-full bg-[#a73737] text-white py-2 text-xs font-bold rounded">COMPARE HASHES</button>
            
            <div className="space-y-2">
                <div className="text-[10px] font-mono text-slate-500 break-all">{hashA}</div>
                <div className="text-[10px] font-mono text-slate-500 break-all">{hashB}</div>
            </div>

            <div className="mt-4 p-4 border border-white/10 rounded bg-white/5 text-center">
                <div className="text-xs text-slate-400">BIT DIFFERENCE</div>
                <div className="text-4xl font-black text-white my-2">{diff} <span className="text-sm font-normal text-slate-500">/ 256</span></div>
                <div className="text-[10px] text-[#a73737]">
                    {((diff/256)*100).toFixed(1)}% CHANGE
                </div>
            </div>
        </div>
    );
};

// Polyfill for Buffer in browser environment for display
const Buffer = {
    from: (arr: Uint8Array) => ({
        toString: (type: string) => Array.from(arr).map(b => b.toString(16).padStart(2,'0')).join('')
    })
};

export default PremiumServices;