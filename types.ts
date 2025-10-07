export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface GameStats {
  taps: number;
  hits: number;
  misses: number;
  accuracy: number;
  avgReactionTime: number;
}

export interface User {
  name: string;
  email: string;
  picture: string;
}