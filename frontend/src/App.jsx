// src/App.jsx
import React, { useState, useEffect } from 'react';
import { fetchMetadata, fetchFilteredData } from './services/api';
import FileUpload from './components/FileUpload';
import ContractSummary from './components/ContractSummary';
import Filters from './components/Filters';
import MarketDataTable from './components/MarketDataTable';
import Loader from './components/Loader'; // Newly Integrated

export default function App() {
  const [metadata, setMetadata] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const [instrument, setInstrument] = useState('');
  const [expiry, setExpiry] = useState('');
  const [strike, setStrike] = useState('');
  
  const [rowData, setRowData] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);

  const loadMetadata = async () => {
    try {
      const data = await fetchMetadata();
      setMetadata(data);
    } catch (err) {
      console.error('Metadata setup deferred until initial data payload injection.');
    }
  };

  useEffect(() => {
    loadMetadata();
  }, []);

  const handleApplyFilters = async () => {
    setLoading(true); // Triggers full-screen layout freezing loader
    try {
      const payload = {
        instrument,
        expiry: expiry || null,
        strike: strike ? parseFloat(strike) : null
      };
      const result = await fetchFilteredData(payload);
      setRowData(result.data);
      setTotalRecords(result.total_records);
    } catch (err) {
      console.error('Filtering failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/70 py-8 px-4 sm:px-6 lg:px-8 font-sans antialiased text-slate-900 selection:bg-blue-500/10">
      
      {/* Conditionally render premium full-page loader */}
      {loading && <Loader message={`Slicing through ${metadata?.summary?.total_rows?.toLocaleString() || '600,000+'} high-frequency rows...`} />}

      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Main Branding Header */}
        <header className="flex flex-col items-center text-center pb-4 border-b border-slate-200/60">
          <div className="px-3 py-1 bg-blue-50 border border-blue-200/60 rounded-full text-xs font-bold text-blue-700 uppercase tracking-widest mb-2">
            Institutional Core
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight bg-linear-to-r from-slate-900 to-indigo-950 bg-clip-text text-transparent">
            Market Data Explorer
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-500 max-w-md">
            Interactive analytical data platform for option logs, future indexes, and high-frequency arrays.
          </p>
        </header>

        {/* Dashboard Panels */}
        <FileUpload onUploadSuccess={loadMetadata} />
        <ContractSummary summary={metadata?.summary} />
        <Filters 
          metadata={metadata}
          instrument={instrument} setInstrument={setInstrument}
          expiry={expiry} setExpiry={setExpiry}
          strike={strike} setStrike={setStrike}
          onApply={handleApplyFilters}
          loading={loading}
        />
        <MarketDataTable rowData={rowData} totalRecords={totalRecords} />
        
      </div>
    </div>
  );
}