// src/components/Loader.jsx
import React from 'react';

export default function Loader({ message = "Filtering large market logs..." }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-md transition-all duration-300">
      <div className="bg-white p-8 rounded-2xl shadow-2xl border border-slate-100 flex flex-col items-center max-w-sm text-center mx-4">
        {/* Trading-style Pulsing Double Ring Loader */}
        <div className="relative w-16 h-16 mb-4">
          <div className="absolute inset-0 rounded-full border-4 border-blue-100 animate-pulse-slow"></div>
          <div className="absolute inset-0 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
        </div>
        
        <h3 className="text-lg font-bold text-slate-800 mb-1">Processing Dataset</h3>
        <p className="text-sm text-slate-500 font-medium animate-pulse">{message}</p>
        
        {/* Small descriptive analytics tag */}
        <div className="mt-4 px-3 py-1 bg-slate-50 rounded-lg text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
          Querying Pandas Dataframe
        </div>
      </div>
    </div>
  );
}