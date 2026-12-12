'use client';

import { useEffect, useState } from 'react';
import { QuizQuestion } from '@/content/types';
import { calculateQuizScore } from './quiz-engine';

interface QuizPanelProps {
  lessonId: string;
  questions: QuizQuestion[];
  onSubmitScore: (score: number, answers: Record<string, number>) => void;
}

export function QuizPanel({ lessonId, questions, onSubmitScore }: QuizPanelProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setScore(null);
  }, [lessonId]);

  const handleSubmit = () => {
    const computed = calculateQuizScore(questions, answers);
    setScore(computed);
    setSubmitted(true);
    onSubmitScore(computed, answers);
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[var(--text)]">
          Kiểm tra nhanh ({questions.length} câu · Cần ≥ 80%)
        </h3>
        {submitted && score !== null && (
          <span
            className={`font-mono text-sm font-semibold tabular-nums ${
              score >= 80 ? 'text-[var(--success)]' : 'text-[var(--error)]'
            }`}
          >
            {score}%
          </span>
        )}
      </div>

      <div className="space-y-5">
        {questions.map((q, idx) => {
          const selected = answers[q.id];
          return (
            <div
              key={q.id}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
            >
              <p className="text-sm font-medium text-[var(--text)]">
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {String(idx + 1).padStart(2, '0')}.{' '}
                </span>
                {q.question}
              </p>
              <div className="mt-3 space-y-2">
                {q.options.map((opt, oIdx) => {
                  const isSelected = selected === oIdx;
                  const isCorrect = q.correctIndex === oIdx;
                  let optStyle = 'border-[var(--border)] hover:bg-[var(--surface-hover)]';
                  if (submitted) {
                    if (isCorrect) optStyle = 'border-[var(--success)] bg-[var(--success)]/10';
                    else if (isSelected) optStyle = 'border-[var(--error)] bg-[var(--error)]/10';
                  } else if (isSelected) {
                    optStyle = 'border-[var(--accent)] bg-[var(--accent)]/10';
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                      className={`flex min-h-[40px] w-full items-center rounded-md border px-3 py-2 text-left text-sm text-[var(--text)] transition-colors ${optStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className="mt-3 text-xs text-[var(--text-muted)]">
                  Giải thích: {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        {!submitted ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={Object.keys(answers).length < questions.length}
            className="min-h-[40px] rounded-md bg-[var(--accent)] px-4 text-xs font-medium text-white hover:opacity-90 disabled:opacity-40"
          >
            Nộp bài Quiz
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setAnswers({});
              setSubmitted(false);
              setScore(null);
            }}
            className="min-h-[40px] rounded-md border border-[var(--border)] px-4 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
          >
            Làm lại Quiz
          </button>
        )}
      </div>
    </div>
  );
}
