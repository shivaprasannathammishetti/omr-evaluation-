import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, BookOpen, Calendar, User as UserIcon, Upload, Camera, Edit3 } from 'lucide-react';

const AnswerKeys: React.FC = () => {
  const { answerKeys, addAnswerKey, deleteAnswerKey } = useData();
  const { faculty } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [inputMethod, setInputMethod] = useState<'manual' | 'upload'>('manual');
  const [formData, setFormData] = useState({
    examName: '',
    subject: '',
    totalQuestions: 100
  });
  const [manualAnswers, setManualAnswers] = useState<Record<string, string>>({});
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const initializeManualAnswers = () => {
    const answers: Record<string, string> = {};
    for (let i = 1; i <= formData.totalQuestions; i++) {
      answers[i.toString()] = '';
    }
    setManualAnswers(answers);
  };

  const handleAnswerChange = (questionNum: string, answer: string) => {
    setManualAnswers(prev => ({
      ...prev,
      [questionNum]: answer
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'image/jpeg') {
      setUploadedFile(file);
      // In a real implementation, this would process the image to extract answers
      // For demo, we'll generate random answers
      const answers: Record<string, string> = {};
      const options = ['A', 'B', 'C', 'D'];
      for (let i = 1; i <= formData.totalQuestions; i++) {
        answers[i.toString()] = options[Math.floor(Math.random() * options.length)];
      }
      setManualAnswers(answers);
    } else {
      alert('Please upload a JPEG image file only.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate that all answers are filled
    const allAnswersFilled = Object.values(manualAnswers).every(answer => answer !== '');
    if (!allAnswersFilled) {
      alert('Please provide answers for all questions.');
      return;
    }

    addAnswerKey({
      ...formData,
      answers: manualAnswers,
      createdBy: faculty?.name || 'Unknown',
      imageUrl: uploadedFile ? URL.createObjectURL(uploadedFile) : undefined
    });

    // Reset form
    setFormData({ examName: '', subject: '', totalQuestions: 100 });
    setManualAnswers({});
    setUploadedFile(null);
    setShowForm(false);
  };

  const renderQuestionGrid = () => {
    const questions = [];
    for (let i = 1; i <= formData.totalQuestions; i++) {
      questions.push(
        <div key={i} className="flex items-center space-x-2 p-2 bg-gray-50 rounded">
          <span className="text-sm font-medium text-gray-700 w-8">Q{i}:</span>
          <div className="flex space-x-1">
            {['A', 'B', 'C', 'D'].map(option => (
              <button
                key={option}
                type="button"
                onClick={() => handleAnswerChange(i.toString(), option)}
                className={`w-8 h-8 rounded text-sm font-medium transition-colors ${
                  manualAnswers[i.toString()] === option
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      );
    }
    return questions;
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Answer Keys Management</h2>
        <button
          onClick={() => {
            setShowForm(true);
            initializeManualAnswers();
          }}
          className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200"
        >
          <Plus className="h-5 w-5 mr-2" />
          Create Answer Key
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Answer Key</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Exam Name
                  </label>
                  <input
                    type="text"
                    value={formData.examName}
                    onChange={(e) => setFormData({ ...formData, examName: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total Questions
                </label>
                <input
                  type="number"
                  value={formData.totalQuestions}
                  onChange={(e) => {
                    const newTotal = parseInt(e.target.value);
                    setFormData({ ...formData, totalQuestions: newTotal });
                    // Reinitialize answers when question count changes
                    const answers: Record<string, string> = {};
                    for (let i = 1; i <= newTotal; i++) {
                      answers[i.toString()] = manualAnswers[i.toString()] || '';
                    }
                    setManualAnswers(answers);
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  min="1"
                  max="100"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Input Method
                </label>
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setInputMethod('manual')}
                    className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                      inputMethod === 'manual'
                        ? 'bg-blue-100 text-blue-700 border-2 border-blue-500'
                        : 'bg-gray-100 text-gray-700 border-2 border-gray-300'
                    }`}
                  >
                    <Edit3 className="h-4 w-4 mr-2" />
                    Manual Entry
                  </button>
                  <button
                    type="button"
                    onClick={() => setInputMethod('upload')}
                    className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                      inputMethod === 'upload'
                        ? 'bg-blue-100 text-blue-700 border-2 border-blue-500'
                        : 'bg-gray-100 text-gray-700 border-2 border-gray-300'
                    }`}
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Image
                  </button>
                </div>
              </div>

              {inputMethod === 'upload' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Upload Answer Key Image (JPEG only)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-2">Upload answer key image</p>
                    <p className="text-sm text-gray-500 mb-4">JPEG format only</p>
                    <input
                      type="file"
                      accept="image/jpeg"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="answer-key-upload"
                    />
                    <label
                      htmlFor="answer-key-upload"
                      className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 cursor-pointer transition-colors duration-200"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Choose File
                    </label>
                    {uploadedFile && (
                      <p className="mt-2 text-sm text-green-600">
                        File uploaded: {uploadedFile.name}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {inputMethod === 'manual' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Answer Key (Select correct option for each question)
                  </label>
                  <div className="max-h-60 overflow-y-auto border border-gray-200 rounded-lg p-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {renderQuestionGrid()}
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Subject Distribution:</strong> Python (Q1-20), Data Analysis (Q21-40), 
                      MySQL (Q41-60), Power BI (Q61-80), Advanced Statistics (Q81-100)
                    </p>
                  </div>
                </div>
              )}

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 px-4 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200"
                >
                  Create Answer Key
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setManualAnswers({});
                    setUploadedFile(null);
                  }}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {answerKeys.map((answerKey) => (
          <div key={answerKey.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <BookOpen className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-3">
                  <h3 className="text-lg font-semibold text-gray-900">{answerKey.examName}</h3>
                  <p className="text-sm text-gray-600">{answerKey.subject}</p>
                </div>
              </div>
              <button
                onClick={() => deleteAnswerKey(answerKey.id)}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center">
                <BookOpen className="h-4 w-4 mr-2" />
                <span>{answerKey.totalQuestions} questions</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                <span>{new Date(answerKey.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center">
                <UserIcon className="h-4 w-4 mr-2" />
                <span>{answerKey.createdBy}</span>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500 mb-2">Sample answers:</p>
              <div className="flex flex-wrap gap-1">
                {Object.entries(answerKey.answers).slice(0, 10).map(([q, a]) => (
                  <span key={q} className="text-xs bg-gray-100 px-2 py-1 rounded">
                    Q{q}:{a}
                  </span>
                ))}
                {Object.keys(answerKey.answers).length > 10 && (
                  <span className="text-xs text-gray-400">...</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {answerKeys.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No answer keys yet</h3>
          <p className="text-gray-600 mb-4">Create your first answer key to get started with OMR evaluation</p>
          <button
            onClick={() => {
              setShowForm(true);
              initializeManualAnswers();
            }}
            className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create Answer Key
          </button>
        </div>
      )}
    </div>
  );
};

export default AnswerKeys;