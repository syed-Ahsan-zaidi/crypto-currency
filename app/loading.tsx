import React from 'react';

// Next.js ko "default export" chahiye hota hai, jo humne yahan diya hai
export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] w-full bg-black">
      
      {/* Spinner Area */}
      <div className="relative flex items-center justify-center">
        {/* Glow Effect */}
        <div className="absolute w-20 h-20 bg-emerald-500/20 rounded-full blur-xl animate-pulse"></div>
        
        {/* Grey Background Circle */}
        <div className="w-16 h-16 border-4 border-slate-800 rounded-full"></div>
        
        {/* Green Spinning Circle */}
        <div className="absolute top-0 w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>

      {/* Text Area */}
      <div className="mt-6 text-center">
        <h2 className="text-white text-lg font-semibold tracking-tight">
          Fetching <span className="text-emerald-400">Thick</span> Data
        </h2>
        <p className="text-slate-500 text-xs mt-1 animate-pulse italic">
          Please wait while we sync with the market...
        </p>
      </div>

    </div>
  );
}