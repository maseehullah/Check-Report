
import React, { useState, useRef } from 'react';

interface UploaderProps {
  onFileSelect: (file: File) => void;
  isLoading: boolean;
}

const Uploader: React.FC<UploaderProps> = ({ onFileSelect, isLoading }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto py-12 px-4 no-print">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Check Your Medical Reports</h2>
        <p className="text-gray-600 text-lg">Upload an image or PDF of your lab report for an AI-powered summary in Roman English.</p>
      </div>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !isLoading && fileInputRef.current?.click()}
        className={`
          relative border-3 border-dashed rounded-2xl p-12 transition-all duration-300 cursor-pointer text-center
          ${isDragging ? 'border-teal-500 bg-teal-50' : 'border-gray-200 bg-white hover:border-teal-300 hover:bg-gray-50'}
          ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*,application/pdf"
          className="hidden"
          disabled={isLoading}
        />
        
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            {isLoading ? 'Processing Report...' : 'Drop your report here or Click to upload'}
          </h3>
          <p className="text-gray-500 text-sm mb-4">Supported: JPG, PNG, PDF (Up to 10MB)</p>
          <div className="flex space-x-2">
            <span className="px-3 py-1 bg-gray-100 text-gray-500 text-xs rounded-full">CBC</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-500 text-xs rounded-full">HbA1c</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-500 text-xs rounded-full">LFT/KFT</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-500 text-xs rounded-full">Lipid Profile</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Uploader;
