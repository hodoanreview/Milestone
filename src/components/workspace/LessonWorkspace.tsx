'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Code2,
  Menu,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import { Group, Panel, Separator } from 'react-resizable-panels';
import { Lesson, PracticeMode, TrackMeta } from '@/content/types';
import {
  addQuizAttempt,
  getLessonNote,
  getLessonProgress,
  getSavedCode,
  LessonProgress,
  markLessonQuickComplete,
  saveCodeDraft,
  saveLessonNote,
  saveLessonProgress,
  toggleNeedsReview,
} from '@/lib/storage/learning-repository';
import { StatusIcon } from '../roadmap/StatusIcon';

interface LessonWorkspaceProps {
  track: TrackMeta;
  lesson: Lesson;
  practiceMode: PracticeMode;
  highlightedSnippets: Record<string, string>;
  prevLessonId: string | null;
  nextLessonId: string | null;
  totalLessons: number;
}

export function LessonWorkspace({
  track,
  lesson,
  practiceMode,
  highlightedSnippets,
  prevLessonId,
  nextLessonId,
  totalLessons,
}: LessonWorkspaceProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [progress, setProgress] = useState<LessonProgress | null>(null);
  const [leftTab, setLeftTab] = useState<'lesson' | 'notes'>('lesson');
  const [rightTab, setRightTab] = useState<'code' | 'quiz'>('code');
  const [mobileTab, setMobileTab] = useState<'lesson' | 'code' | 'quiz'>('lesson');
  const [readingTab, setReadingTab] = useState<'lesson' | 'notes' | 'quiz'>('lesson');

  const [note, setNote] = useState('');
  const [noteSavedAt, setNoteSavedAt] = useState<string | null>(null);
  const noteTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [code, setCode] = useState(lesson.exercise?.starterCode ?? '');
  const [outputTab, setOutputTab] = useState<'console' | 'errors' | 'tests'>('console');

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);

  useEffect(() => {
    const p = getLessonProgress(track.slug, lesson.id);
    setProgress(p);
    setNote(getLessonNote(track.slug, lesson.id));
    const saved = getSavedCode(track.slug, lesson.id);
    if (saved?.code) {
      setCode(saved.code);
    } else {
      setCode(lesson.exercise?.starterCode ?? '');
    }
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(null);
  }, [track.slug, lesson.id, lesson.exercise?.starterCode]);

  const handleNoteChange = (val: string) => {
    setNote(val);
    if (noteTimerRef.current) clearTimeout(noteTimerRef.current);
    noteTimerRef.current = setTimeout(() => {
      saveLessonNote(track.slug, lesson.id, val);
      setNoteSavedAt(new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }));
    }, 800);
  };

  const handleCodeChange = (val: string) => {
    setCode(val);
    saveCodeDraft(track.slug, lesson.id, val, false);
  };

  const handleLoadSnippetToEditor = (snippet: string) => {
    setCode(snippet);
    saveCodeDraft(track.slug, lesson.id, snippet, false);
    setRightTab('code');
    setMobileTab('code');
  };

  const handleMarkTheoryRead = () => {
    if (!progress) return;
    const hasExercise = Boolean(lesson.exercise);
    const exerciseOk = !hasExercise || progress.exercise_passed;
    const quizOk = progress.best_quiz_score !== null && progress.best_quiz_score >= 80;
    const nextStatus =
      progress.status === 'completed' || (exerciseOk && quizOk)
        ? 'completed'
        : progress.status === 'not_started'
          ? 'in_progress'
          : progress.status;

    const updated = saveLessonProgress({
      ...progress,
      theory_completed: true,
      status: nextStatus,
    });
    setProgress(updated);
  };

  const handleQuickMark = () => {
    const updated = markLessonQuickComplete(track.slug, lesson.id);
    setProgress(updated);
  };

  const handleToggleReview = () => {
    const updated = toggleNeedsReview(track.slug, lesson.id);
    setProgress(updated);
  };

  const handleSubmitQuiz = () => {
    const total = lesson.quiz.length;
    if (total === 0) return;
    let correct = 0;
    for (const q of lesson.quiz) {
      if (quizAnswers[q.id] === q.correctIndex) correct++;
    }
    const score = Math.round((correct / total) * 100);
    setQuizScore(score);
    setQuizSubmitted(true);
    const res = addQuizAttempt(
      track.slug,
      lesson.id,
      score,
      quizAnswers,
      Boolean(lesson.exercise)
    );
    setProgress(res.progress);
  };

  const renderLessonContent = () => (
    <div className="mx-auto max-w-[65ch] space-y-6 pb-10 leading-7">
      <div>
        <p className="font-mono text-xs text-[var(--text-muted)]">
          Ngày {lesson.orderLabel} · {lesson.estimatedMinutes} phút · {lesson.quiz.length} câu hỏi
        </p>
        <h1 className="mt-1 text-xl font-semibold text-[var(--text)]">{lesson.title}</h1>
      </div>

      {/* Mục tiêu */}
      <div>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Mục tiêu bài học
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--text)]">
          {lesson.objectives.map((obj, idx) => (
            <li key={idx}>{obj}</li>
          ))}
        </ul>
      </div>

      {/* Các phần kiến thức */}
      {lesson.sections.map((sec) => (
        <section key={sec.id} className="space-y-3">
          <h2 className="text-base font-semibold text-[var(--text)]">{sec.title}</h2>
          <p className="text-sm text-[var(--text)]">{sec.content}</p>

          {sec.codeExample && (
            <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[#0d1117]">
              <div className="flex items-center justify-between border-b border-[#262C36] px-3 py-1.5">
                <span className="font-mono text-xs text-[#8B949E]">example.ts</span>
                {practiceMode === 'ts-sandbox' && (
                  <button
                    type="button"
                    onClick={() => handleLoadSnippetToEditor(sec.codeExample!)}
                    className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium text-[#58A6FF] hover:bg-[#1F242C]"
                  >
                    <Code2 size={13} strokeWidth={1.5} />
                    <span>Thử trong Editor</span>
                  </button>
                )}
              </div>
              <div
                className="overflow-x-auto p-3 text-xs leading-relaxed [&>pre]:!bg-transparent [&>pre]:!m-0"
                dangerouslySetInnerHTML={{
                  __html: highlightedSnippets[sec.id] ?? `<pre><code>${sec.codeExample}</code></pre>`,
                }}
              />
            </div>
          )}

          {sec.explanation && (
            <p className="text-xs text-[var(--text-muted)]">{sec.explanation}</p>
          )}

          {sec.goodBadExample && (
            <div className="space-y-2.5 text-xs">
              <div className="border-l-2 border-[var(--success)] bg-[var(--surface)] py-2 pl-3 pr-2">
                <p className="mb-1 font-medium text-[var(--success)]">Nên dùng</p>
                <pre className="overflow-x-auto font-mono text-[var(--text)]">
                  {sec.goodBadExample.good}
                </pre>
              </div>
              <div className="border-l-2 border-[var(--error)] bg-[var(--surface)] py-2 pl-3 pr-2">
                <p className="mb-1 font-medium text-[var(--error)]">Tránh</p>
                <pre className="overflow-x-auto font-mono text-[var(--text)]">
                  {sec.goodBadExample.bad}
                </pre>
              </div>
              {sec.goodBadExample.note && (
                <p className="text-[var(--text-muted)]">{sec.goodBadExample.note}</p>
              )}
            </div>
          )}
        </section>
      ))}

      {/* Gợi ý bài tập */}
      {lesson.exercise && (
        <section className="space-y-2 border-t border-[var(--border)] pt-4">
          <h2 className="text-base font-semibold text-[var(--text)]">
            Bài tập: {lesson.exercise.title}
          </h2>
          <p className="text-sm text-[var(--text)]">{lesson.exercise.instructions}</p>
          {lesson.exercise.hints.length > 0 && (
            <details className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs">
              <summary className="cursor-pointer font-medium text-[var(--text-muted)]">
                Xem gợi ý ({lesson.exercise.hints.length})
              </summary>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[var(--text)]">
                {lesson.exercise.hints.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </details>
          )}
        </section>
      )}

      {/* Điều hướng cuối bài */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
        {prevLessonId ? (
          <Link
            href={`/tracks/${track.slug}/${prevLessonId}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border)] px-3 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            <span>Bài trước</span>
          </Link>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-2">
          {lesson.allowQuickMark && progress?.status !== 'completed' && (
            <button
              type="button"
              onClick={handleQuickMark}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border)] px-3 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
            >
              <CheckCircle2 size={14} strokeWidth={1.5} />
              <span>Đã nắm</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleMarkTheoryRead}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3 text-xs font-medium ${
              progress?.theory_completed
                ? 'border border-[var(--success)] text-[var(--success)]'
                : 'bg-[var(--accent)] text-white hover:opacity-90'
            }`}
          >
            <Check size={14} strokeWidth={1.5} />
            <span>{progress?.theory_completed ? 'Đã đọc lý thuyết' : 'Đánh dấu đã đọc'}</span>
          </button>
        </div>

        {nextLessonId ? (
          <Link
            href={`/tracks/${track.slug}/${nextLessonId}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border)] px-3 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
          >
            <span>Bài tiếp</span>
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );

  const renderNotesTab = () => (
    <div className="flex h-full flex-col">
      <div className="mb-2 flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span>Ghi chú cá nhân (tự động lưu)</span>
        {noteSavedAt && <span className="font-mono">Đã lưu lúc {noteSavedAt}</span>}
      </div>
      <textarea
        value={note}
        onChange={(e) => handleNoteChange(e.target.value)}
        placeholder="Ghi lại điểm cần nhớ, câu hỏi hoặc ví dụ của riêng bạn..."
        className="min-h-[300px] w-full flex-1 resize-none rounded-md border border-[var(--border)] bg-[var(--surface)] p-3 text-base text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:text-sm"
      />
    </div>
  );

  const renderQuizTab = () => (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[var(--text)]">
          Kiểm tra nhanh ({lesson.quiz.length} câu · Cần ≥ 80%)
        </h3>
        {quizSubmitted && quizScore !== null && (
          <span
            className={`font-mono text-sm font-semibold tabular-nums ${
              quizScore >= 80 ? 'text-[var(--success)]' : 'text-[var(--error)]'
            }`}
          >
            {quizScore}%
          </span>
        )}
      </div>

      <div className="space-y-5">
        {lesson.quiz.map((q, idx) => {
          const selected = quizAnswers[q.id];
          return (
            <div
              key={q.id}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
            >
              <p className="text-sm font-medium text-[var(--text)]">
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  0{idx + 1}.{' '}
                </span>
                {q.question}
              </p>
              <div className="mt-3 space-y-2">
                {q.options.map((opt, oIdx) => {
                  const isSelected = selected === oIdx;
                  const isCorrect = q.correctIndex === oIdx;
                  let optStyle = 'border-[var(--border)] hover:bg-[var(--surface-hover)]';
                  if (quizSubmitted) {
                    if (isCorrect) optStyle = 'border-[var(--success)] bg-[var(--success)]/10';
                    else if (isSelected) optStyle = 'border-[var(--error)] bg-[var(--error)]/10';
                  } else if (isSelected) {
                    optStyle = 'border-[var(--accent)] bg-[var(--accent)]/10';
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={quizSubmitted}
                      onClick={() =>
                        setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                      }
                      className={`flex min-h-[40px] w-full items-center rounded-md border px-3 py-2 text-left text-sm text-[var(--text)] transition-colors ${optStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {quizSubmitted && (
                <p className="mt-3 text-xs text-[var(--text-muted)]">
                  Giải thích: {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        {!quizSubmitted ? (
          <button
            type="button"
            onClick={handleSubmitQuiz}
            disabled={Object.keys(quizAnswers).length < lesson.quiz.length}
            className="min-h-[40px] rounded-md bg-[var(--accent)] px-4 text-xs font-medium text-white hover:opacity-90 disabled:opacity-40"
          >
            Nộp bài Quiz
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setQuizAnswers({});
              setQuizSubmitted(false);
              setQuizScore(null);
            }}
            className="min-h-[40px] rounded-md border border-[var(--border)] px-4 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
          >
            Làm lại Quiz
          </button>
        )}
      </div>
    </div>
  );

  const renderEditorPlaceholder = () => (
    <div className="flex h-full flex-col">
      {/* Toolbar */}
      <div className="flex h-10 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-3">
        <span className="font-mono text-xs text-[var(--text-muted)]">index.ts</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleCodeChange(lesson.exercise?.starterCode ?? '')}
            className="rounded px-2 py-1 text-xs text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
          >
            Đặt lại
          </button>
          <button
            type="button"
            title="Sẽ chạy trong iframe sandbox ở Milestone 2"
            className="inline-flex items-center gap-1 rounded bg-[var(--accent)] px-2.5 py-1 text-xs font-medium text-white hover:opacity-90"
          >
            <Play size={12} strokeWidth={1.5} />
            <span>Chạy code</span>
          </button>
        </div>
      </div>

      {/* Editor area (Milestone 2 sẽ thay bằng Monaco Editor) */}
      <div className="flex-1 bg-[var(--editor-bg)] p-3">
        <textarea
          value={code}
          onChange={(e) => handleCodeChange(e.target.value)}
          spellCheck={false}
          className="h-full min-h-[220px] w-full resize-none bg-transparent font-mono text-sm leading-relaxed text-[#E6EDF3] focus:outline-none"
        />
      </div>

      {/* Output Panel */}
      <div className="h-44 border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="flex items-center gap-4 border-b border-[var(--border)] px-3 text-xs">
          {(['console', 'errors', 'tests'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setOutputTab(t)}
              className={`border-b-2 py-2 ${
                outputTab === t
                  ? 'border-[var(--accent)] font-medium text-[var(--accent)]'
                  : 'border-transparent text-[var(--text-muted)]'
              }`}
            >
              {t === 'console'
                ? 'Console'
                : t === 'errors'
                  ? 'Lỗi TypeScript (0)'
                  : `Test Cases (${lesson.exercise?.testCases.length ?? 0})`}
            </button>
          ))}
        </div>
        <div className="p-3 font-mono text-xs text-[var(--text-muted)]">
          {outputTab === 'console' && 'Sẵn sàng chạy code (Monaco + Sandbox ở Milestone 2).'}
          {outputTab === 'errors' && 'Không có lỗi TypeScript.'}
          {outputTab === 'tests' && (
            <ul className="space-y-1">
              {lesson.exercise?.testCases.map((tc) => (
                <li key={tc.id}>• {tc.description}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen flex-col bg-[var(--bg)]">
      {/* Header trang học (h-[48px]) */}
      <header className="flex h-[48px] shrink-0 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border)] px-2.5 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-hover)]"
          >
            <Menu size={14} strokeWidth={1.5} />
            <span className="font-mono tabular-nums">
              Ngày {lesson.orderLabel} / {totalLessons}
            </span>
          </button>
          <span className="hidden truncate text-sm font-medium text-[var(--text)] sm:inline">
            {lesson.title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 text-xs text-[var(--text-muted)] md:flex">
            <span className={progress?.theory_completed ? 'text-[var(--success)]' : ''}>
              Lý thuyết
            </span>
            <span>·</span>
            {lesson.exercise && (
              <>
                <span className={progress?.exercise_passed ? 'text-[var(--success)]' : ''}>
                  Thực hành
                </span>
                <span>·</span>
              </>
            )}
            <span
              className={
                progress?.best_quiz_score !== null &&
                progress?.best_quiz_score !== undefined &&
                progress.best_quiz_score >= 80
                  ? 'text-[var(--success)]'
                  : ''
              }
            >
              Quiz
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleReview}
            title="Đánh dấu Cần ôn lại"
            className={`inline-flex h-8 items-center gap-1 rounded-md border px-2.5 text-xs ${
              progress?.status === 'needs_review'
                ? 'border-amber-500 text-amber-500'
                : 'border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            <RotateCcw size={13} strokeWidth={1.5} />
            <span className="hidden sm:inline">Ôn lại</span>
          </button>
        </div>
      </header>

      {/* Drawer danh sách bài */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col border-r border-[var(--border)] bg-[var(--surface)]">
            <div className="flex h-[48px] items-center justify-between border-b border-[var(--border)] px-4">
              <Link
                href={`/tracks/${track.slug}`}
                className="text-sm font-semibold text-[var(--text)] hover:underline"
              >
                {track.title}
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-1 text-[var(--text-muted)] hover:text-[var(--text)]"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3">
              {track.modules.map((mod) => (
                <div key={mod.id} className="mb-4">
                  <p className="mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {mod.title}
                  </p>
                  <div className="space-y-0.5">
                    {mod.lessonIds.map((id) => {
                      const active = id === lesson.id;
                      return (
                        <Link
                          key={id}
                          href={`/tracks/${track.slug}/${id}`}
                          onClick={() => setDrawerOpen(false)}
                          className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-xs ${
                            active
                              ? 'bg-[var(--accent)]/10 font-medium text-[var(--accent)]'
                              : 'text-[var(--text)] hover:bg-[var(--surface-hover)]'
                          }`}
                        >
                          <StatusIcon
                            status={
                              id === lesson.id
                                ? progress?.status ?? 'not_started'
                                : getLessonProgress(track.slug, id).status
                            }
                          />
                          <span className="font-mono">{id}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}

      {/* Desktop >= 1024px */}
      <div className="hidden flex-1 overflow-hidden lg:block">
        {practiceMode === 'ts-sandbox' ? (
          <Group orientation="horizontal" className="h-full">
            <Panel defaultSize={45} minSize={30} className="flex flex-col border-r border-[var(--border)]">
              <div className="flex h-10 shrink-0 items-center gap-4 border-b border-[var(--border)] bg-[var(--surface)] px-4 text-xs">
                <button
                  type="button"
                  onClick={() => setLeftTab('lesson')}
                  className={`border-b-2 py-2.5 ${
                    leftTab === 'lesson'
                      ? 'border-[var(--accent)] font-medium text-[var(--accent)]'
                      : 'border-transparent text-[var(--text-muted)]'
                  }`}
                >
                  Bài học
                </button>
                <button
                  type="button"
                  onClick={() => setLeftTab('notes')}
                  className={`border-b-2 py-2.5 ${
                    leftTab === 'notes'
                      ? 'border-[var(--accent)] font-medium text-[var(--accent)]'
                      : 'border-transparent text-[var(--text-muted)]'
                  }`}
                >
                  Ghi chú của tôi
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                {leftTab === 'lesson' ? renderLessonContent() : renderNotesTab()}
              </div>
            </Panel>

            <Separator className="w-1 bg-[var(--border)] transition-colors hover:bg-[var(--accent)]" />

            <Panel defaultSize={55} minSize={35} className="flex flex-col">
              <div className="flex h-10 shrink-0 items-center gap-4 border-b border-[var(--border)] bg-[var(--surface)] px-4 text-xs">
                <button
                  type="button"
                  onClick={() => setRightTab('code')}
                  className={`border-b-2 py-2.5 ${
                    rightTab === 'code'
                      ? 'border-[var(--accent)] font-medium text-[var(--accent)]'
                      : 'border-transparent text-[var(--text-muted)]'
                  }`}
                >
                  Thực hành (Code)
                </button>
                <button
                  type="button"
                  onClick={() => setRightTab('quiz')}
                  className={`border-b-2 py-2.5 ${
                    rightTab === 'quiz'
                      ? 'border-[var(--accent)] font-medium text-[var(--accent)]'
                      : 'border-transparent text-[var(--text-muted)]'
                  }`}
                >
                  Quiz ({lesson.quiz.length})
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                {rightTab === 'code' ? (
                  renderEditorPlaceholder()
                ) : (
                  <div className="p-6">{renderQuizTab()}</div>
                )}
              </div>
            </Panel>
          </Group>
        ) : (
          <div className="h-full overflow-y-auto">
            <div className="mx-auto max-w-3xl px-6 py-6">
              <div className="mb-6 flex items-center gap-6 border-b border-[var(--border)] text-sm">
                {(['lesson', 'notes', 'quiz'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setReadingTab(t)}
                    className={`border-b-2 pb-2.5 ${
                      readingTab === t
                        ? 'border-[var(--accent)] font-medium text-[var(--accent)]'
                        : 'border-transparent text-[var(--text-muted)]'
                    }`}
                  >
                    {t === 'lesson' ? 'Bài học' : t === 'notes' ? 'Ghi chú' : 'Quiz'}
                  </button>
                ))}
              </div>
              {readingTab === 'lesson' && renderLessonContent()}
              {readingTab === 'notes' && renderNotesTab()}
              {readingTab === 'quiz' && renderQuizTab()}
            </div>
          </div>
        )}
      </div>

      {/* Mobile & Tablet < 1024px */}
      <div className="flex flex-1 flex-col overflow-hidden lg:hidden">
        <div className="flex border-b border-[var(--border)] bg-[var(--surface)] px-3 text-xs">
          <button
            type="button"
            onClick={() => setMobileTab('lesson')}
            className={`flex-1 border-b-2 py-2.5 text-center ${
              mobileTab === 'lesson'
                ? 'border-[var(--accent)] font-medium text-[var(--accent)]'
                : 'border-transparent text-[var(--text-muted)]'
            }`}
          >
            Bài học
          </button>
          {practiceMode === 'ts-sandbox' && (
            <button
              type="button"
              onClick={() => setMobileTab('code')}
              className={`flex-1 border-b-2 py-2.5 text-center ${
                mobileTab === 'code'
                  ? 'border-[var(--accent)] font-medium text-[var(--accent)]'
                  : 'border-transparent text-[var(--text-muted)]'
              }`}
            >
              Code
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileTab('quiz')}
            className={`flex-1 border-b-2 py-2.5 text-center ${
              mobileTab === 'quiz'
                ? 'border-[var(--accent)] font-medium text-[var(--accent)]'
                : 'border-transparent text-[var(--text-muted)]'
            }`}
          >
            Quiz
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {mobileTab === 'lesson' && renderLessonContent()}
          {mobileTab === 'code' && renderEditorPlaceholder()}
          {mobileTab === 'quiz' && renderQuizTab()}
        </div>
      </div>
    </div>
  );
}
