
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-100 py-6 px-4 no-print">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">AGHA <span className="text-teal-600">Medical</span></h1>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">Report Checker</p>
          </div>
        </div>
        <div className="hidden md:block">
          <span className="text-sm text-gray-400 font-medium">Empowering health through awareness</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
