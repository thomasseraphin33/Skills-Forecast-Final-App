
import React from 'react';

interface ProgressBarProps {
  value: number;
  text: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ value, text }) => {
  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
      <div className="w-full bg-slate-200 rounded-full h-2.5">
        <div 
          className="bg-blue-600 h-2.5 rounded-full transition-all duration-300 ease-linear" 
          style={{ width: `${value}%` }}
        ></div>
      </div>
      <p className="mt-4 text-slate-600 font-medium text-center">{text}</p>
    </div>
  );
};

export default ProgressBar;