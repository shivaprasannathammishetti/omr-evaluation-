export interface Faculty {
  id: string;
  facultyId: string;
  name: string;
  email: string;
  department: string;
}

export interface AnswerKey {
  id: string;
  examName: string;
  subject: string;
  answers: Record<string, string>; // question number -> correct answer (A, B, C, D)
  totalQuestions: number;
  createdAt: string;
  createdBy: string;
  imageUrl?: string;
}

export interface OMRResult {
  id: string;
  studentName: string;
  studentId: string;
  examName: string;
  answerKeyId: string;
  studentAnswers: Record<string, string>; // question number -> student answer
  correctAnswers: Record<string, string>; // question number -> correct answer
  scores: {
    total: number;
    python: number; // Questions 1-20
    dataAnalysis: number; // Questions 21-40
    mysql: number; // Questions 41-60
    powerbi: number; // Questions 61-80
    advStats: number; // Questions 81-100
  };
  processedAt: string;
  processedBy: string;
  omrImageUrl?: string;
}

export interface AuthContextType {
  faculty: Faculty | null;
  login: (facultyId: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

export interface DataContextType {
  omrResults: OMRResult[];
  answerKeys: AnswerKey[];
  addOMRResult: (result: Omit<OMRResult, 'id' | 'processedAt'>) => void;
  addAnswerKey: (answerKey: Omit<AnswerKey, 'id' | 'createdAt'>) => void;
  deleteAnswerKey: (id: string) => void;
  getAnswerKeyById: (id: string) => AnswerKey | undefined;
}

export interface ImageProcessingOptions {
  rotation: number;
  cropArea: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}