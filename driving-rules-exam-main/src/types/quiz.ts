export interface User {
  id: string;
  username: string;
  currentCategory: 'rules' | 'symbols' | 'emergency';
  currentLevel: number;
  totalPoints: number;
  completedLevels: string[];
  lastAccessed: string;
}

export interface Question {
  id: string;
  category: 'rules' | 'symbols' | 'emergency';
  level: number;
  type: 'multiple-choice' | 'fill-blank';
  question: string;
  options?: string[];
  correctAnswer: string;
  hint: string;
  hintPenalty: number;
  points: number;
  imageUrl?: string;
}

export interface QuizProgress {
  currentQuestionIndex: number;
  answers: Record<string, string>;
  hintsUsed: string[];
  levelPoints: number;
}