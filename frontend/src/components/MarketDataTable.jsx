// src/components/MarketDataTable.jsx
import React, { useMemo } from 'react';

// Naye AG-Grid v35+ ke imports
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';

// CSS Files (New structural way)
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';

// 1. SABSE IMPORTANT: Module registry mein saare community modules register karo
ModuleRegistry.registerModules([AllCommunityModule]);

export default function MarketDataTable({ rowData, totalRecords }) {
  const columnDefs = useMemo(() => [
    { field: 'date', headerName: 'Timestamp / Date', sortable: true, filter: true, width: 220 },
    { field: 'symbol', headerName: 'Symbol', sortable: true, filter: true, width: 140 },
    { field: 'instrument_type', headerName: 'Instrument', sortable: true, filter: true, width: 130 },
    { field: 'expiry', headerName: 'Expiry', sortable: true, filter: true, width: 140 },
    { field: 'strike', headerName: 'Strike', sortable: true, filter: true, width: 120 },
    { field: 'open', headerName: 'Open', sortable: true, width: 110 },
    { field: 'high', headerName: 'High', sortable: true, width: 110 },
    { field: 'low', headerName: 'Low', sortable: true, width: 110 },
    { field: 'close', headerName: 'Close', sortable: true, width: 110 },
    { field: 'volume', headerName: 'Volume', sortable: true, width: 130 },
    { field: 'oi', headerName: 'Open Interest (OI)', sortable: true, width: 150 },
  ], []);

  if (!rowData || rowData.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl border border-slate-100 text-center text-slate-500 mt-6">
        No records found. Please apply filters to view data.
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-xs border border-slate-100 mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-slate-800">4. Filtered Results</h2>
        <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
          Showing {rowData.length} of {totalRecords?.toLocaleString()} records
        </span>
      </div>

      {/* Grid Container wrapped with proper theme class */}
      <div className="ag-theme-alpine w-full border border-slate-200 rounded-lg overflow-hidden" style={{ height: '500px' }}>
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={20}
          theme="legacy" // Agar tailwind build naya hai, toh theme override safely chalta hai
        />
      </div>
    </div>
  );
}