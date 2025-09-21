import React, { createContext, useContext, useState, useEffect } from 'react';
import { OMRResult, AnswerKey, DataContextType } from '../types';

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [omrResults, setOMRResults] = useState<OMRResult[]>([]);
  const [answerKeys, setAnswerKeys] = useState<AnswerKey[]>([]);

  useEffect(() => {
    // Load data from localStorage
    const savedOMRResults = localStorage.getItem('omrResults');
    const savedAnswerKeys = localStorage.getItem('answerKeys');

    if (savedOMRResults) {
      setOMRResults(JSON.parse(savedOMRResults));
    }
    if (savedAnswerKeys) {
      setAnswerKeys(JSON.parse(savedAnswerKeys));
    }
  }, []);

  const addOMRResult = (result: Omit<OMRResult, 'id' | 'processedAt'>) => {
    const newResult: OMRResult = {
      ...result,
      id: Date.now().toString(),
      processedAt: new Date().toISOString()
    };
    
    const updatedResults = [...omrResults, newResult];
    setOMRResults(updatedResults);
    localStorage.setItem('omrResults', JSON.stringify(updatedResults));
  };

  const addAnswerKey = (answerKey: Omit<AnswerKey, 'id' | 'createdAt'>) => {
    const newAnswerKey: AnswerKey = {
      ...answerKey,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    
    const updatedKeys = [...answerKeys, newAnswerKey];
    setAnswerKeys(updatedKeys);
    localStorage.setItem('answerKeys', JSON.stringify(updatedKeys));
  };

  const deleteAnswerKey = (id: string) => {
    const updatedKeys = answerKeys.filter(key => key.id !== id);
    setAnswerKeys(updatedKeys);
    localStorage.setItem('answerKeys', JSON.stringify(updatedKeys));
  };

  const getAnswerKeyById = (id: string): AnswerKey | undefined => {
    return answerKeys.find(key => key.id === id);
  };

  return (
    <DataContext.Provider value={{
      omrResults,
      answerKeys,
      addOMRResult,
      addAnswerKey,
      deleteAnswerKey,
      getAnswerKeyById
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};