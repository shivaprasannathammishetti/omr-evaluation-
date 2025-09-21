import React, { createContext, useContext, useState, useEffect } from 'react';
import { Faculty, AuthContextType } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock faculty database
const mockFaculties: Faculty[] = [
  {
    id: '1',
    facultyId: 'FAC001',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@university.edu',
    department: 'Computer Science & Data Analytics'
  },
  {
    id: '2',
    facultyId: 'FAC002',
    name: 'Prof. Michael Chen',
    email: 'michael.chen@university.edu',
    department: 'Data Science'
  },
  {
    id: '3',
    facultyId: 'FAC003',
    name: 'Dr. Emily Rodriguez',
    email: 'emily.rodriguez@university.edu',
    department: 'Statistics & Analytics'
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [faculty, setFaculty] = useState<Faculty | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const savedFaculty = localStorage.getItem('faculty');
    if (savedFaculty) {
      setFaculty(JSON.parse(savedFaculty));
    }
    setIsLoading(false);
  }, []);

  const login = async (facultyId: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Find faculty by ID
    const foundFaculty = mockFaculties.find(f => f.facultyId === facultyId);
    
    if (foundFaculty) {
      setFaculty(foundFaculty);
      localStorage.setItem('faculty', JSON.stringify(foundFaculty));
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setFaculty(null);
    localStorage.removeItem('faculty');
  };

  return (
    <AuthContext.Provider value={{ faculty, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};