import React, { useState } from 'react';
import { X, Download, FileJson, FileSpreadsheet, FileText } from 'lucide-react';
import { exportData } from '../services/adminApi';

const ExportDataModal = ({ isOpen, onClose }) => {
  const [exporting, setExporting] = useState(false);

  if (!isOpen) return null;

  const handleExport = async (format) => {
    setExporting(true);
    try {
      const blob = await exportData(format);
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `students_export_${new Date().toISOString().slice(0, 19)}.${format === 'json' ? 'json' : 'csv'}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      onClose();
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
        
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-xl font-bold text-gray-800">Export Data</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-3">
          <button
            onClick={() => handleExport('json')}
            disabled={exporting}
            className="w-full p-4 border border-gray-200 rounded-xl hover:bg-gray-50 flex items-center gap-3 transition-colors"
          >
            <FileJson className="h-6 w-6 text-yellow-600" />
            <div className="text-left">
              <p className="font-medium text-gray-800">Export as JSON</p>
              <p className="text-xs text-gray-500">Download as JSON file for developers</p>
            </div>
            <Download className="h-5 w-5 text-gray-400 ml-auto" />
          </button>

          <button
            onClick={() => handleExport('csv')}
            disabled={exporting}
            className="w-full p-4 border border-gray-200 rounded-xl hover:bg-gray-50 flex items-center gap-3 transition-colors"
          >
            <FileSpreadsheet className="h-6 w-6 text-green-600" />
            <div className="text-left">
              <p className="font-medium text-gray-800">Export as CSV</p>
              <p className="text-xs text-gray-500">Download as CSV for Excel/Sheets</p>
            </div>
            <Download className="h-5 w-5 text-gray-400 ml-auto" />
          </button>
        </div>

        {exporting && (
          <div className="p-4 text-center text-gray-500">
            <div className="inline-block animate-spin rounded-full h-5 w-5 border-2 border-indigo-600 border-t-transparent"></div>
            <span className="ml-2">Exporting...</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExportDataModal;