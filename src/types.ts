export interface Flashcard {
  id: string;
  word: string;
  translation: string;
  category: 'family' | 'community-helper' | 'sport' | 'grammar-verb' | 'adverb-frequency' | 'school-places';
  example: string;
  unit: 1;
  imageUrl?: string;
}

export interface MatchPair {
  id: string;
  sentence: string;
  purpose: string;
  verb: string;
}

export interface PrepositionQuestion {
  id: string;
  feeling: string;
  correctPreposition: 'in' | 'of' | 'about';
  example: string;
}

export interface SentenceArrangeQuestion {
  id: string;
  scrambled: string[];
  correct: string;
}

export type QuestionCategory = 
  | 'listening'
  | 'vocabulary' 
  | 'reading' 
  | 'grammar-verbs' 
  | 'writing';

export interface SATQuestion {
  id: number;
  number: number;
  category: QuestionCategory;
  question: string;
  options?: string[]; // Multiple choice options
  correctAnswer: string | boolean; // Option text or true/false
  explanation: string;
  hint: string;
}

export interface StudentProgress {
  unit7VocabReviewed: string[]; // Set of Flashcard IDs (unit 1)
  unit8VocabReviewed: string[]; // Set of Flashcard IDs (unit 1 sports/helpers)
  grammarAccuracy: { [key: string]: number }; // Practice category -> percentage
  mockExamScore: number | null;
  mockExamCompleted: boolean;
  gamesPlayed: string[]; // Set of game keys
  unlockedBadges: string[];
}

export interface ClassroomScores {
  teamA: number;
  teamB: number;
}

