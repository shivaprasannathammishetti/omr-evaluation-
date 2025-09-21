import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import AnswerKeys from './components/AnswerKeys';
import OMRProcessing from './components/OMRProcessing';
import { ArrowLeft } from 'lucide-react';

const AppContent: React.FC = () => {
  const { faculty, isLoading } = useAuth();
  const [currentView, setCurrentView] = useState('dashboard');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading OMR System...</p>
        </div>
      </div>
    );
  }

  if (!faculty) {
    return <Login />;
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
      case 'profile':
        return <Dashboard currentView={currentView} setCurrentView={setCurrentView} />;
      case 'answer-key':
        return (
          <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow-sm border-b border-gray-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                  <div className="flex items-center">
                    <button
                      onClick={() => setCurrentView('dashboard')}
                      className="flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200"
                    >
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Back to Dashboard
                    </button>
                  </div>
                  <div className="flex items-center">
                    <span className="text-sm text-gray-600">Faculty: {faculty.name}</span>
                  </div>
                </div>
              </div>
            </nav>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <AnswerKeys />
            </div>
          </div>
        );
      case 'omr-processing':
        return (
          <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow-sm border-b border-gray-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                  <div className="flex items-center">
                    <button
                      onClick={() => setCurrentView('dashboard')}
                      className="flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200"
                    >
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Back to Dashboard
                    </button>
                  </div>
                  <div className="flex items-center">
                    <span className="text-sm text-gray-600">Faculty: {faculty.name}</span>
                  </div>
                </div>
              </div>
            </nav>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <OMRProcessing />
            </div>
          </div>
        );
      default:
        return <Dashboard currentView={currentView} setCurrentView={setCurrentView} />;
    }
  };

  return renderCurrentView();
};

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </AuthProvider>
  );
}

export default App;