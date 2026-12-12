import { QuizQuestion } from '@/content/types';

export function calculateQuizScore(
  questions: QuizQuestion[],
  answers: Record<string, number>
): number {
  if (questions.length === 0) return 0;
  let correct = 0;
  for (const q of questions) {
    if (answers[q.id] === q.correctIndex) correct++;
  }
  return Math.round((correct / questions.length) * 100);
}
