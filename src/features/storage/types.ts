export type LessonStatus = 'not_started' | 'in_progress' | 'needs_review' | 'completed';

export interface LessonProgress {
  track_slug: string;
  lesson_id: string;
  status: LessonStatus;
  theory_completed: boolean;
  exercise_passed: boolean;
  best_quiz_score: number | null;
  latest_quiz_score: number | null;
  updated_at: string;
}

export interface SavedCode {
  track_slug: string;
  lesson_id: string;
  code: string;
  passed: boolean;
  updated_at: string;
}

export interface QuizAttempt {
  id: string;
  track_slug: string;
  lesson_id: string;
  score: number;
  answers: Record<string, number>;
  completed_at: string;
}

export interface LessonNote {
  track_slug: string;
  lesson_id: string;
  content: string;
  updated_at: string;
}

export interface LearningStoreData {
  progress: Record<string, LessonProgress>;
  savedCode: Record<string, SavedCode>;
  notes: Record<string, LessonNote>;
  quizAttempts: QuizAttempt[];
}
