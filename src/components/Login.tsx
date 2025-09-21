import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FileText, User, LogIn, AlertCircle } from 'lucide-react';

const Login: React.FC = () => {
  const [facultyId, setFacultyId] = useState('');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!facultyId.trim()) {
      setError('Please enter your Faculty ID');
      return;
    }

    const success = await login(facultyId.trim());
    if (!success) {
      setError('Invalid Faculty ID. Please check and try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl mb-6">
              <FileText className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              OMR Evaluation System
            </h1>
            <p className="text-gray-600">
              Automated OMR Evaluation and Scoring
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="facultyId" className="block text-sm font-medium text-gray-700 mb-2">
                Faculty ID
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="facultyId"
                  type="text"
                  value={facultyId}
                  onChange={(e) => setFacultyId(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-center font-mono text-lg"
                  placeholder="Enter Faculty ID"
                  maxLength={10}
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center">
                <AlertCircle className="h-5 w-5 text-red-500 mr-2 flex-shrink-0" />
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center px-4 py-3 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              ) : (
                <LogIn className="h-5 w-5 mr-2" />
              )}
              {isLoading ? 'Authenticating...' : 'Access System'}
            </button>
          </form>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800 font-medium mb-2">Demo Faculty IDs:</p>
            <div className="space-y-1 text-xs text-blue-600">
              <p><span className="font-mono bg-white px-2 py-1 rounded">FAC001</span> - Dr. Sarah Johnson</p>
              <p><span className="font-mono bg-white px-2 py-1 rounded">FAC002</span> - Prof. Michael Chen</p>
              <p><span className="font-mono bg-white px-2 py-1 rounded">FAC003</span> - Dr. Emily Rodriguez</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;