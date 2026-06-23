// src/components/Filters.jsx
import React, { useMemo } from 'react';

export default function Filters({ 
  metadata, 
  instrument, setInstrument, 
  expiry, setExpiry, 
  strike, setStrike, 
  onApply, loading 
}) {
  
  const availableExpiries = useMemo(() => {
    if (!metadata || !instrument) return [];
    return metadata.expiries_by_instrument[instrument] || [];
  }, [metadata, instrument]);

  const handleInstrumentChange = (e) => {
    setInstrument(e.target.value);
    setExpiry('');
    setStrike('');
  };

  if (!metadata) return null;

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs mb-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1 h-5 bg-blue-600 rounded-full"></div>
        <h2 className="text-base font-bold text-slate-800">3. Parameters & Strategy Filters</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 items-end">
        {/* Instrument Type */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Instrument Type</label>
          <select 
            value={instrument} 
            onChange={handleInstrumentChange}
            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-semibold text-slate-700 transition-all cursor-pointer"
          >
            <option value="">Select Instrument</option>
            {metadata.instruments.map(inst => <option key={inst} value={inst}>{inst}</option>)}
          </select>
        </div>

        {/* Dependent Expiry */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Expiry Date</label>
          <select 
            value={expiry} 
            disabled={!instrument}
            onChange={(e) => setExpiry(e.target.value)}
            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium text-slate-700 disabled:opacity-50 disabled:bg-slate-100 disabled:cursor-not-allowed transition-all"
          >
            <option value="">Select Expiry</option>
            {availableExpiries.map(exp => <option key={exp} value={exp}>{exp}</option>)}
          </select>
        </div>

        {/* Strike Price */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Strike Price</label>
          <select 
            value={strike} 
            disabled={!instrument || instrument === 'FUT'}
            onChange={(e) => setStrike(e.target.value)}
            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium text-slate-700 disabled:opacity-50 disabled:bg-slate-100 disabled:cursor-not-allowed transition-all"
          >
            <option value="">Select Strike</option>
            {metadata.strikes.map(stk => <option key={stk} value={stk}>{stk}</option>)}
          </select>
        </div>

        {/* Apply Trigger */}
        <button
          onClick={onApply}
          disabled={!instrument || loading}
          className="w-full py-2.5 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-slate-300 disabled:to-slate-400 text-white font-bold rounded-xl shadow-md hover:shadow-lg disabled:shadow-none transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer h-[46px]"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Processing...
            </>
          ) : 'Fetch Market Data'}
        </button>
      </div>
    </div>
  );
}