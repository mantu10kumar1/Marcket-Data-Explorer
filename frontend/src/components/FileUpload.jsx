// src/components/FileUpload.jsx
import React, { useState } from 'react';
import { uploadFeatherFile } from '../services/api';

export default function FileUpload({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
      setStatus({ type: '', message: '' });
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setStatus({ type: 'info', message: 'Uploading file...' });

    try {
      const data = await uploadFeatherFile(file);
      setStatus({ type: 'success', message: `Successfully loaded ${data.rows.toLocaleString()} rows!` });
      onUploadSuccess(); // Metadata refresh trigger karega
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.error || 'Upload failed. Invalid format.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-xs border border-slate-100 mb-6">
      <h2 className="text-lg font-semibold text-slate-800 mb-3">1. Upload Market Data File</h2>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <label className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg cursor-pointer transition">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
          Select .feather File
          <input type="file" accept=".feather" className="hidden" onChange={handleFileChange} />
        </label>
        
        {file && <span className="text-sm text-slate-600 font-mono truncate max-w-xs">{file.name}</span>}
        
        <button
          onClick={handleUpload}
          disabled={!file || loading}
          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-medium rounded-lg shadow-sm transition flex items-center gap-2"
        >
          {loading ? 'Processing...' : 'Upload Data'}
        </button>
      </div>

      {status.message && (
        <div className={`mt-4 p-3 rounded-lg text-sm font-medium ${
          status.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
          status.type === 'error' ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-blue-50 text-blue-700'
        }`}>
          {status.message}
        </div>
      )}
    </div>
  );
}