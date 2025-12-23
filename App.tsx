
import React, { useState, useEffect, useRef } from 'react';
import { analyzeReport } from './services/geminiService.ts';
import { ReportAnalysis, LabTest } from './types.ts';

// --- UI COMPONENTS (Internal for simplicity) ---

const LoadingOverlay: React.FC = () => {
  const [step, setStep] = useState(0);
  const steps = [
    "Scanning document pixels...",
    "Identifying test names...",
    "Extracting laboratory values...",
    "Translating terms to Roman Urdu...",
    "Formatting health insights..."
  ];

  useEffect(() => {
    const timer = setInterval(() => setStep(s => (s + 1) % steps.length), 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-white/90 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center">
      <div className="relative w-24 h-24 mb-8">
        <div className="absolute inset-0 border-4 border-teal-100 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-teal-600 rounded-full border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <i className="fas fa-microscope text-2xl text-teal-600 animate-pulse"></i>
        </div>
      </div>
      <h2 className="text-2xl font-black text-slate-800 mb-2">Analyzing Report</h2>
      <p className="text-teal-600 font-medium tracking-wide animate-bounce">{steps[step]}</p>
    </div>
  );
};

const TestResultCard: React.FC<{ test: LabTest; lang: 'en' | 'ru' }> = ({ test, lang }) => {
  const statusConfig = {
    'Normal': { color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100', icon: 'fa-check-circle' },
    'Slightly Abnormal': { color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100', icon: 'fa-info-circle' },
    'Critically Abnormal': { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100', icon: 'fa-exclamation-triangle' }
  };

  const config = statusConfig[test.status as keyof typeof statusConfig] || { color: 'text-slate-500', bg: 'bg-slate-50', border: 'border-slate-100', icon: 'fa-question-circle' };

  return (
    <div className={`p-6 rounded-3xl border ${config.bg} ${config.border} shadow-sm transition-all hover:shadow-md`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="font-extrabold text-slate-800 text-lg">{test.fullName || test.name}</h4>
          <div className="flex items-baseline gap-2 mt-1">
            <span className={`text-3xl font-black ${config.color}`}>{test.value}</span>
            <span className="text-slate-400 font-medium">{test.unit}</span>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${config.bg} ${config.color} border ${config.border}`}>
          <i className={`fas ${config.icon} mr-1`}></i> {test.status}
        </div>
      </div>

      <div className="bg-white/50 p-3 rounded-2xl mb-4 text-xs font-bold text-slate-500 border border-white">
        NORMAL RANGE: <span className="text-slate-800 ml-1">{test.referenceRange || 'N/A'}</span>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{lang === 'en' ? 'Description' : 'Iska Matlab'}</p>
          <p className="text-sm text-slate-700 leading-relaxed">{lang === 'en' ? test.whatItIsEn : test.whatItIsRu}</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-white/60 rounded-2xl border border-white">
            <p className="text-[10px] font-bold text-teal-500 uppercase mb-1">{lang === 'en' ? 'Reason' : 'Wajah'}</p>
            <p className="text-[11px] text-slate-600 leading-tight">{lang === 'en' ? test.reasonsEn : test.reasonsRu}</p>
          </div>
          <div className="p-3 bg-white/60 rounded-2xl border border-white">
            <p className="text-[10px] font-bold text-orange-500 uppercase mb-1">{lang === 'en' ? 'Advice' : 'Mashwara'}</p>
            <p className="text-[11px] text-slate-600 leading-tight">{lang === 'en' ? test.actionEn : test.actionRu}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MAIN APPLICATION ---

export default function App() {
  const [report, setReport] = useState<ReportAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState<'en' | 'ru'>('en');
  const [error, setError] = useState<string | null>(null);
  const [pName, setPName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = async (file: File) => {
    setLoading(true);
    setError(null);
    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const base64 = (reader.result as string).split(',')[1];
        const result = await analyzeReport({ base64, mimeType: file.type });
        setReport(result);
        if (result.patientName) setPName(result.patientName);
        setLoading(false);
      };
    } catch (e) {
      setError("Analysis failed. Please try a clearer picture of the report.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {loading && <LoadingOverlay />}

      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-slate-100 py-4 px-6 no-print">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-teal-200">
              <i className="fas fa-stethoscope text-xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-800 tracking-tight">AGHA <span className="text-teal-600">AI</span></h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Medical Insights</p>
            </div>
          </div>
          {report && (
            <div className="flex gap-2 bg-slate-100 p-1 rounded-xl">
              <button onClick={() => setLang('en')} className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${lang === 'en' ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>ENGLISH</button>
              <button onClick={() => setLang('ru')} className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${lang === 'ru' ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>ROMAN URDU</button>
            </div>
          )}
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center px-4 py-12">
        {!report ? (
          <div className="max-w-2xl w-full text-center">
            <div className="mb-12">
              <h2 className="text-5xl font-black text-slate-900 mb-6 leading-tight tracking-tight">
                Understand Your Lab <br /> <span className="text-teal-600 underline decoration-teal-100 underline-offset-8">Reports Simply.</span>
              </h2>
              <p className="text-lg text-slate-500 leading-relaxed font-medium">
                Upload your medical report and get a detailed breakdown in English or Roman Urdu. No medical jargon, just clear insights.
              </p>
            </div>

            <div 
              onClick={() => fileInputRef.current?.click()}
              className="group relative bg-white border-4 border-dashed border-slate-200 rounded-[2.5rem] p-16 cursor-pointer hover:border-teal-400 hover:bg-teal-50/30 transition-all duration-500"
            >
              <input type="file" ref={fileInputRef} hidden onChange={(e) => e.target.files?.[0] && processFile(e.target.files[0])} accept="image/*,application/pdf" />
              <div className="w-24 h-24 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                <i className="fas fa-file-medical text-4xl"></i>
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-2">Upload Lab Report</h3>
              <p className="text-slate-400 font-medium">Click here to select an image or PDF</p>
              
              <div className="mt-8 flex flex-wrap justify-center gap-2 opacity-60">
                {['CBC', 'HbA1c', 'LFT/KFT', 'Lipids', 'Urine', 'Biopsy'].map(t => (
                  <span key={t} className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold text-slate-500 uppercase">{t}</span>
                ))}
              </div>
            </div>

            {error && (
              <div className="mt-8 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl flex items-center justify-center gap-3 font-bold">
                <i className="fas fa-exclamation-circle"></i> {error}
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-4xl w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between no-print">
              <button onClick={() => setReport(null)} className="flex items-center gap-2 text-teal-600 font-black text-sm uppercase tracking-widest bg-white px-6 py-3 rounded-2xl shadow-sm hover:shadow-md transition-all">
                <i className="fas fa-arrow-left"></i> Analyze Another
              </button>
              <button onClick={() => window.print()} className="bg-slate-800 text-white px-8 py-3 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl hover:bg-slate-900 transition-all">
                <i className="fas fa-print mr-2"></i> Save PDF / Print
              </button>
            </div>

            <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 overflow-hidden border border-slate-100">
              <div className={`p-10 md:p-14 text-white relative ${report.isCritical ? 'bg-red-600' : 'bg-teal-600'}`}>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                  <div className="flex-1">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-80 mb-4">Patient Health Summary</p>
                    <input 
                      type="text" 
                      value={pName} 
                      onChange={(e) => setPName(e.target.value)} 
                      placeholder="Enter Patient Name"
                      className="bg-transparent text-4xl md:text-5xl font-black placeholder:text-white/40 border-none outline-none w-full p-0 mb-6"
                    />
                    <div className="flex items-start gap-4 p-6 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 italic">
                      <i className="fas fa-quote-left text-2xl opacity-50"></i>
                      <p className="text-xl font-medium leading-relaxed">
                        {lang === 'en' ? report.overallSummaryEn : report.overallSummaryRu}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold opacity-70 uppercase tracking-widest mb-1">Report Date</p>
                    <p className="text-2xl font-black">{report.reportDate || new Date().toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              <div className="p-10 md:p-14">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
                  {report.tests.map((test, i) => (
                    <TestResultCard key={i} test={test} lang={lang} />
                  ))}
                </div>

                <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-teal-500"></div>
                  <div className="relative z-10">
                    <h3 className="text-2xl font-black text-teal-400 mb-6 flex items-center gap-3">
                      <i className="fas fa-clipboard-check"></i> 
                      {lang === 'en' ? 'Professional Guidance' : 'Agli Karwayi'}
                    </h3>
                    <p className="text-lg text-slate-300 leading-relaxed font-medium">
                      {lang === 'en' ? report.nextStepsEn : report.nextStepsRu}
                    </p>
                    <div className="mt-8 pt-8 border-t border-white/10 flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                        <i className="fas fa-heartbeat text-teal-500"></i>
                      </div>
                      <p className="text-xs text-slate-400 italic">
                        "Your health is your greatest wealth. Stay consistent with your routine and consult a professional for medical treatment."
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 text-center max-w-2xl mx-auto">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mb-4">Medical Disclaimer</p>
                  <p className="text-slate-400 text-[10px] leading-relaxed">
                    AGHA AI provides educational insights only. This is not a diagnosis or professional medical advice. Always verify with a certified doctor before taking any medication or changing treatments.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="py-12 px-6 border-t border-slate-100 bg-white no-print">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 bg-slate-200 rounded flex items-center justify-center text-[10px] font-black">A</span>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">AGHA AI Report Checker © 2025</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-slate-400 hover:text-teal-600 transition-colors"><i className="fab fa-twitter"></i></a>
            <a href="#" className="text-slate-400 hover:text-teal-600 transition-colors"><i className="fab fa-facebook"></i></a>
            <a href="#" className="text-slate-400 hover:text-teal-600 transition-colors"><i className="fab fa-linkedin"></i></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
