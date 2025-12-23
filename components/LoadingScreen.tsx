
import React, { useEffect, useState } from 'react';

const MESSAGES = [
  "Reading your report with precision...",
  "Analyzing test values and parameters...",
  "Comparing with standard reference ranges...",
  "Preparing friendly Roman English explanations...",
  "Finalizing your health snapshot..."
];

const LoadingScreen: React.FC = () => {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx((prev) => (prev + 1) % MESSAGES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
      <div className="w-24 h-24 mb-8 relative">
        <div className="absolute inset-0 border-4 border-teal-100 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-teal-600 rounded-full border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-teal-600 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>
      <h3 className="text-2xl font-bold text-gray-800 mb-2">Analyzing Report</h3>
      <p className="text-gray-600 animate-fade-in text-lg max-w-sm mx-auto">{MESSAGES[msgIdx]}</p>
      
      <div className="mt-12 max-w-md w-full bg-gray-100 h-2 rounded-full overflow-hidden">
        <div className="h-full bg-teal-600 animate-[loading_10s_ease-in-out_infinite]" style={{ width: '60%' }}></div>
      </div>
    </div>
  );
};

export default LoadingScreen;
