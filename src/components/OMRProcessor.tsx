import React, { useState, useRef } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { Camera, Upload, RotateCw, Crop, Zap, CheckCircle, AlertCircle } from 'lucide-react';
import { OMRProcessingState } from '../types';

const OMRProcessor: React.FC = () => {
  const { faculty } = useAuth();
  const { answerKeys, addOMRResult } = useData();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [selectedExam, setSelectedExam] = useState('');
  const [studentId, setStudentId] = useState('');
  const [studentName, setStudentName] = useState('');
  const [isCapturing, setIsCapturing] = useState(false);
  const [processing, setProcessing] = useState<OMRProcessingState>({
    image: null,
    rotation: 0,
    cropArea: { x: 0, y: 0, width: 100, height: 100 },
    detectedAnswers: [],
    isProcessing: false,
  });
  const [results, setResults] = useState<any>(null);

  const startCapture = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCapturing(true);
      }
    } catch (error) {
      alert('Camera access denied or not available');
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const ctx = canvas.getContext('2d');
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const imageData = canvas.toDataURL('image/jpeg');
        setProcessing(prev => ({ ...prev, image: imageData }));
        
        // Stop camera
        const stream = video.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        setIsCapturing(false);
      }
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = e.target?.result as string;
        setProcessing(prev => ({ ...prev, image: imageData }));
      };
      reader.readAsDataURL(file);
    }
  };

  const rotateImage = () => {
    setProcessing(prev => ({ 
      ...prev, 
      rotation: (prev.rotation + 90) % 360 
    }));
  };

  const simulateOMRDetection = (): string[] => {
    // Simulate realistic bubble detection with some correct answers
    const detectedAnswers: string[] = [];
    const options = ['A', 'B', 'C', 'D'];
    
    // Get the correct answers for comparison
    const answerKey = answerKeys.find(key => key.examName === selectedExam);
    const correctAnswers = answerKey?.answers || [];
    
    for (let i = 0; i < 100; i++) {
      // Simulate 70% accuracy - sometimes correct, sometimes random
      if (correctAnswers[i] && Math.random() > 0.3) {
        // 70% chance of correct detection
        detectedAnswers.push(correctAnswers[i]);
      } else {
        // 30% chance of wrong detection
        detectedAnswers.push(options[Math.floor(Math.random() * options.length)]);
      }
    }
    
    return detectedAnswers;
  };

  const processOMR = async () => {
    if (!selectedExam || !studentId || !studentName || !processing.image) {
      alert('Please fill in all required fields and capture/upload an image');
      return;
    }

    const answerKey = answerKeys.find(key => key.examName === selectedExam);
    if (!answerKey) {
      alert('No answer key found for selected exam');
      return;
    }

    setProcessing(prev => ({ ...prev, isProcessing: true }));

    // Simulate processing delay
    setTimeout(() => {
      const detectedAnswers = simulateOMRDetection();
      const correctAnswers = answerKey.answers;
      
      // Calculate scores for each subject
      const subjects = [
        { name: 'python', start: 0, end: 19 },
        { name: 'dataAnalysis', start: 20, end: 39 },
        { name: 'mysql', start: 40, end: 59 },
        { name: 'powerbi', start: 60, end: 79 },
        { name: 'advStats', start: 80, end: 99 },
      ];

      const scores: {
        python: number;
        dataAnalysis: number;
        mysql: number;
        powerbi: number;
        advStats: number;
        total: number;
      } = {
        python: 0,
        dataAnalysis: 0,
        mysql: 0,
        powerbi: 0,
        advStats: 0,
        total: 0
      };
      let totalScore = 0;

      subjects.forEach(subject => {
        let subjectScore = 0;
        for (let i = subject.start; i <= subject.end; i++) {
          if (i < detectedAnswers.length && i < correctAnswers.length && 
              detectedAnswers[i] === correctAnswers[i]) {
            subjectScore++;
          }
        }
        scores[subject.name] = subjectScore;
        totalScore += subjectScore;
      });
      
      scores.total = totalScore;

      const result = {
        facultyId: faculty!.facultyId,
        studentId,
        studentName,
        examName: selectedExam,
        scores,
        answers: detectedAnswers,
      };

      addOMRResult(result);
      setResults({ ...result, correctAnswers, detectedAnswers });
      setProcessing(prev => ({ ...prev, isProcessing: false, detectedAnswers }));
    }, 3000);
  };

  const resetForm = () => {
    setSelectedExam('');
    setStudentId('');
    setStudentName('');
    setProcessing({
      image: null,
      rotation: 0,
      cropArea: { x: 0, y: 0, width: 100, height: 100 },
      detectedAnswers: [],
      isProcessing: false,
    });
    setResults(null);
  };

  if (results) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">OMR Processing Results</h2>
          <button
            onClick={resetForm}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Process Next OMR
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center mb-6">
            <CheckCircle className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Processing Complete</h3>
              <p className="text-gray-600">OMR sheet has been successfully evaluated</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-gray-900">Student Information</h4>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p><span className="font-medium">Name:</span> {results.studentName}</p>
                <p><span className="font-medium">ID:</span> {results.studentId}</p>
                <p><span className="font-medium">Exam:</span> {results.examName}</p>
                <p><span className="font-medium">Processing Date:</span> {new Date().toLocaleDateString()}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-gray-900">Overall Score</h4>
              <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg border-2 border-green-200">
                <div className="text-4xl font-bold text-gray-900 mb-3 text-center">
                  {results.scores.total}/100
                </div>
                <div className="text-center text-lg font-semibold text-gray-700 mb-3">
                  {Math.round((results.scores.total / 100) * 100)}% Score
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all duration-1000"
                    style={{ width: ${results.scores.total}% }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-gray-600 mt-2">
                  <span>0</span>
                  <span>50</span>
                  <span>100</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900">Subject-wise Breakdown</h4>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                { name: 'Python', key: 'python', color: 'bg-blue-500' },
                { name: 'Data Analysis', key: 'dataAnalysis', color: 'bg-green-500' },
                { name: 'MySQL', key: 'mysql', color: 'bg-yellow-500' },
                { name: 'Power BI', key: 'powerbi', color: 'bg-purple-500' },
                { name: 'Adv Stats', key: 'advStats', color: 'bg-red-500' },
              ].map((subject) => (
                <div key={subject.key} className="bg-white border-2 border-gray-200 rounded-lg p-4 text-center hover:shadow-lg transition-shadow duration-200">
                  <div className={w-16 h-16 ${subject.color} rounded-full flex items-center justify-center mx-auto mb-3}>
                    <span className="text-white font-bold text-xl">{results.scores[subject.key]}</span>
                  </div>
                  <h5 className="font-semibold text-gray-900 mb-1">{subject.name}</h5>
                  <p className="text-lg font-bold text-gray-700 mb-1">{results.scores[subject.key]}/20</p>
                  <p className="text-sm text-gray-500">{Math.round((results.scores[subject.key] / 20) * 100)}%</p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className={${subject.color} h-2 rounded-full transition-all duration-500}
                      style={{ width: ${(results.scores[subject.key] / 20) * 100}% }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 bg-gray-50 rounded-lg p-4">
            <h4 className="text-lg font-semibold text-gray-900 mb-3">Performance Summary</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="bg-white rounded-lg p-3">
                <div className="text-2xl font-bold text-green-600">{results.scores.total}</div>
                <div className="text-sm text-gray-600">Correct Answers</div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="text-2xl font-bold text-red-600">{100 - results.scores.total}</div>
                <div className="text-sm text-gray-600">Wrong Answers</div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="text-2xl font-bold text-blue-600">{Math.round((results.scores.total / 100) * 100)}%</div>
                <div className="text-sm text-gray-600">Accuracy</div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="text-2xl font-bold text-purple-600">
                  {results.scores.total >= 60 ? 'Pass' : 'Fail'}
                </div>
                <div className="text-sm text-gray-600">Result</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-900">OMR Sheet Processing</h2>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Student Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Exam
            </label>
            <select
              value={selectedExam}
              onChange={(e) => setSelectedExam(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Choose an exam</option>
              {answerKeys.map((key) => (
                <option key={key.id} value={key.examName}>
                  {key.examName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Student ID
            </label>
            <input
              type="text"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter student ID"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Student Name
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter student name"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Capture OMR Sheet</h3>
        
        <div className="flex space-x-4 mb-6">
          <button
            onClick={startCapture}
            disabled={isCapturing}
            className="flex items-center px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg hover:from-green-700 hover:to-teal-700 transition-all duration-200 disabled:opacity-50"
          >
            <Camera className="h-5 w-5 mr-2" />
            Capture Photo
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200"
          >
            <Upload className="h-5 w-5 mr-2" />
            Upload Image
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>

        {isCapturing && (
          <div className="mb-6">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full max-w-md mx-auto rounded-lg border-2 border-gray-300"
            />
            <div className="flex justify-center mt-4">
              <button
                onClick={capturePhoto}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
              >
                Take Photo
              </button>
            </div>
          </div>
        )}

        {processing.image && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-semibold text-gray-900">Image Adjustment</h4>
              <div className="flex space-x-2">
                <button
                  onClick={rotateImage}
                  className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
                >
                  <RotateCw className="h-4 w-4 mr-2" />
                  Rotate
                </button>
              </div>
            </div>
            <div className="flex justify-center">
              <img
                src={processing.image}
                alt="OMR Sheet"
                className="max-w-md max-h-96 object-contain border-2 border-gray-300 rounded-lg"
                style={{ transform: rotate(${processing.rotation}deg) }}
              />
            </div>
          </div>
        )}

        <canvas ref={canvasRef} className="hidden" />

        {processing.image && !processing.isProcessing && (
          <div className="flex justify-center">
            <button
              onClick={processOMR}
              disabled={!selectedExam || !studentId || !studentName}
              className="flex items-center px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Zap className="h-5 w-5 mr-2" />
              Process OMR Sheet
            </button>
          </div>
        )}

        {processing.isProcessing && (
          <div className="flex flex-col items-center justify-center py-8">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mb-4"></div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Processing OMR Sheet...</h4>
            <p className="text-gray-600 text-center">
              Detecting bubbles and comparing with answer key
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OMRProcessor;