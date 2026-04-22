import React, { useState, useCallback } from 'react';
import { Upload, FileText, AlertCircle, CheckCircle, X, ArrowRight, Lock, Sparkles, Building } from 'lucide-react';

const FileUpload = ({ onFileSubmit, isLoading, studentEmail }) => {
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [department, setDepartment] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');

  const departments = ['Computer Science', 'Information Technology', 'Data Science', 'Electronics', 'Mechanical', 'Civil'];

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const droppedFile = e.dataTransfer.files[0];
    validateAndSetFile(droppedFile);
  }, []);

  const validateAndSetFile = (file) => {
    if (!file) {
      setError('No file selected');
      return false;
    }

    if (!file.name.match(/\.(pdf)$/i)) {
      setError('Please upload a PDF file');
      return false;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('File size should be less than 5MB');
      return false;
    }

    setError('');
    setFile(file);
    return true;
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    validateAndSetFile(selectedFile);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a file');
      return;
    }
    onFileSubmit(file, text, department);
  };

  return (
    <div>
      {/* Drag & Drop Area */}
      <div
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer
          ${dragActive ? 'border-indigo-400 bg-indigo-50' : 'border-gray-300 hover:border-indigo-300 hover:bg-gray-50'}
          ${file ? 'bg-green-50 border-green-300' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-upload').click()}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          onChange={handleFileChange}
          accept=".pdf"
          disabled={isLoading}
        />
        
        {!file ? (
          <>
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Upload className="h-8 w-8 text-indigo-600" />
            </div>
            <p className="text-lg font-medium text-gray-700 mb-2">Drag & drop your resume here</p>
            <p className="text-sm text-gray-500 mb-4">or <span className="text-indigo-600 font-medium">browse</span> from your computer</p>
            <div className="flex justify-center gap-2">
              <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">PDF</span>
              <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">Max 5MB</span>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-between bg-white rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <FileText className="h-6 w-6 text-green-600" />
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-800">{file.name}</p>
                <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
              </div>
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setFile(null); }}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-3 flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
          <AlertCircle className="h-4 w-4" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Department Selection */}
      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700 mb-2 items-center gap-2">
          <Building className="h-4 w-4 text-gray-500" />
          Department <span className="text-gray-400 text-xs font-normal">(Auto-detected from resume if not selected)</span>
        </label>
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
        >
          <option value="">Auto-detect from resume</option>
          {departments.map(dept => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
        <p className="text-xs text-gray-400 mt-1">
          💡 Tip: The system will automatically detect your department from your resume if you leave this blank.
        </p>
      </div>

      {/* Additional Info */}
      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Additional Information <span className="text-gray-400">(Optional)</span>
        </label>
        <textarea
          rows="3"
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
          placeholder="Add any additional skills, experience, or specific companies you're targeting..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={isLoading}
        />
      </div>

      {/* Analyze Button */}
      <button
        onClick={handleSubmit}
        disabled={!file || isLoading}
        className={`mt-6 w-full py-4 rounded-xl text-white font-semibold text-lg transition-all flex items-center justify-center gap-2
          ${!file || isLoading ? 'bg-gray-300 cursor-not-allowed' : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg transform hover:scale-[1.02]'}`}
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Analyzing your resume...</span>
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            <span>Analyze Resume</span>
            <ArrowRight className="h-5 w-5" />
          </>
        )}
      </button>

      {/* Security Note */}
      <p className="text-xs text-gray-400 text-center mt-4 flex items-center justify-center gap-1">
        <Lock className="h-3 w-3" />
        Your data is encrypted and never stored
      </p>
    </div>
  );
};

export default FileUpload;