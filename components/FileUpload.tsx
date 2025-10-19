import React, { useState, useCallback } from 'react';
import { FileUp } from './icons/FileUp';
import { ShieldCheck } from './icons/StatusIcons';

interface FileUploadProps {
  onFileSelect: (files: File[]) => void;
  error: string | null;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, error }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };
  
  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileSelect(Array.from(e.dataTransfer.files));
      e.dataTransfer.clearData();
    }
  }, [onFileSelect]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(Array.from(e.target.files));
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
      <div 
        className={`relative flex flex-col items-center justify-center w-full p-12 border-2 border-dashed rounded-xl transition-all duration-300 ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-white'}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <FileUp className="w-16 h-16 text-slate-400 mb-4" />
        <p className="text-lg font-semibold text-slate-700">Drag & drop your data files here</p>
        <p className="text-slate-500 mt-1">Supports patent (.xml, .csv) and publication (.json, .xlsx) files</p>
        <div className="my-6 text-slate-400">or</div>
        <label htmlFor="file-upload" className="cursor-pointer px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-semibold transition-colors shadow-sm">
          Browse Files
        </label>
        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".csv,.xlsx,.xls,.json,.xml" multiple />
      </div>
      {error && <p className="mt-4 text-center text-red-600 font-medium">{error}</p>}
       <div className="mt-6 text-center text-xs text-slate-500 flex items-center justify-center space-x-4">
            <div className="flex items-center">
                <ShieldCheck className="w-4 h-4 mr-1.5 text-emerald-500" />
                <span>Enterprise-grade encryption</span>
            </div>
            <div className="flex items-center">
                <ShieldCheck className="w-4 h-4 mr-1.5 text-emerald-500" />
                <span>Secure processing</span>
            </div>
        </div>
    </div>
  );
};

export default FileUpload;