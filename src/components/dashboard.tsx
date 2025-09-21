import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { LogOut, FileText, Camera, BarChart3, User, BookOpen } from 'lucide-react';

interface DashboardProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ currentView, setCurrentView }) => {
  const { faculty, logout } = useAuth();
  const { omrResults, answerKeys } = useData();

  // Filter results for current faculty
  const facultyResults = omrResults.filter(result => result.processedBy === faculty?.name);
  
  const totalProcessed = facultyResults.length;
  const avgScore = facultyResults.length > 0 
    ? Math.round(facultyResults.reduce((sum, result) => sum + result.scores.total, 0) / facultyResults.length)
    : 0;

  const subjectAverages = {
    python: facultyResults.length > 0 ? Math.round((facultyResults.reduce((sum, result) => sum + (result.scores.python || 0), 0) / facultyResults.length) * 10) / 10 : 0,
    dataAnalysis: facultyResults.length > 0 ? Math.round((facultyResults.reduce((sum, result) => sum + (result.scores.dataAnalysis || 0), 0) / facultyResults.length) * 10) / 10 : 0,
    mysql: facultyResults.length > 0 ? Math.round((facultyResults.reduce((sum, result) => sum + (result.scores.mysql || 0), 0) / facultyResults.length) * 10) / 10 : 0,
    powerbi: facultyResults.length > 0 ? Math.round((facultyResults.reduce((sum, result) => sum + (result.scores.powerbi || 0), 0) / facultyResults.length) * 10) / 10 : 0,
    advStats: facultyResults.length > 0 ? Math.round((facultyResults.reduce((sum, result) => sum + (result.scores.advStats || 0), 0) / facultyResults.length) * 10) / 10 : 0,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <FileText className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="ml-4">
                <h1 className="text-xl font-semibold text-gray-900">OMR Evaluation System</h1>
                <p className="text-xs text-gray-500">Faculty ID: {faculty?.facultyId}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                Welcome, {faculty?.name}
              </div>
              <button
                onClick={logout}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors duration-200"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex space-x-8">
          <aside className="w-64 flex-shrink-0">
            <nav className="space-y-2">
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors duration-200 ${
                  currentView === 'dashboard' 
                    ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-500' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <BarChart3 className="h-5 w-5 mr-3" />
                Dashboard
              </button>
              <button
                onClick={() => setCurrentView('profile')}
                className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors duration-200 ${
                  currentView === 'profile' 
                    ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-500' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <User className="h-5 w-5 mr-3" />
                Faculty Profile
              </button>
              <button
                onClick={() => setCurrentView('answer-key')}
                className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors duration-200 ${
                  currentView === 'answer-key' 
                    ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-500' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <BookOpen className="h-5 w-5 mr-3" />
                Answer Keys
              </button>
              <button
                onClick={() => setCurrentView('omr-processing')}
                className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors duration-200 ${
                  currentView === 'omr-processing' 
                    ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-500' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Camera className="h-5 w-5 mr-3" />
                Process OMR
              </button>
            </nav>
          </aside>

          <main className="flex-1">
            {currentView === 'dashboard' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-8">Dashboard Overview</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex items-center">
                      <div className="p-3 rounded-full bg-blue-100">
                        <FileText className="h-8 w-8 text-blue-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Total OMR Sheets</p>
                        <p className="text-2xl font-bold text-gray-900">{totalProcessed}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex items-center">
                      <div className="p-3 rounded-full bg-green-100">
                        <BarChart3 className="h-8 w-8 text-green-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Average Score</p>
                        <p className="text-2xl font-bold text-gray-900">{avgScore}/100</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex items-center">
                      <div className="p-3 rounded-full bg-purple-100">
                        <BookOpen className="h-8 w-8 text-purple-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Answer Keys</p>
                        <p className="text-2xl font-bold text-gray-900">{answerKeys.length}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Subject-wise Performance</h3>
                  <div className="space-y-4">
                    {[
                      { name: 'Python (Q1-20)', score: subjectAverages.python, color: 'bg-blue-500' },
                      { name: 'Data Analysis (Q21-40)', score: subjectAverages.dataAnalysis, color: 'bg-green-500' },
                      { name: 'MySQL (Q41-60)', score: subjectAverages.mysql, color: 'bg-yellow-500' },
                      { name: 'Power BI (Q61-80)', score: subjectAverages.powerbi, color: 'bg-purple-500' },
                      { name: 'Advanced Statistics (Q81-100)', score: subjectAverages.advStats, color: 'bg-red-500' },
                    ].map((subject) => (
                      <div key={subject.name} className="flex items-center">
                        <div className="w-48 text-sm font-medium text-gray-700">
                          {subject.name}
                        </div>
                        <div className="flex-1 mx-4">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={${subject.color} h-2 rounded-full transition-all duration-500}
                              style={{ width: ${(subject.score / 20) * 100}% }}
                            ></div>
                          </div>
                        </div>
                        <div className="w-16 text-sm font-semibold text-gray-900">
                          {subject.score}/20
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentView === 'profile' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-8">Faculty Profile</h2>
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center mb-6">
                    <div className="h-16 w-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                      <User className="h-8 w-8 text-white" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-semibold text-gray-900">{faculty?.name}</h3>
                      <p className="text-gray-600">{faculty?.department}</p>
                      <p className="text-gray-600">{faculty?.email}</p>
                      <p className="text-sm text-blue-600 font-mono">Faculty ID: {faculty?.facultyId}</p>
                    </div>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">OMR Processing Results</h4>
                    {facultyResults.length > 0 ? (
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Exam</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Python</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data Analysis</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">MySQL</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Power BI</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Adv Stats</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {facultyResults.slice(-10).reverse().map((result) => (
                              <tr key={result.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm font-medium text-gray-900">{result.studentName}</div>
                                  <div className="text-sm text-gray-500">{result.studentId}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                  {result.examName}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                                  {result.scores.python}/20
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                                  {result.scores.dataAnalysis}/20
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                                  {result.scores.mysql}/20
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                                  {result.scores.powerbi}/20
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                                  {result.scores.advStats}/20
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-blue-600">
                                  {result.scores.total}/100
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {new Date(result.processedAt).toLocaleDateString()}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No OMR sheets processed yet</h3>
                        <p className="text-gray-600">Start by creating answer keys and processing OMR sheets</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;