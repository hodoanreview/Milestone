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
  progress: Record<string, LessonProgress>; // key: `${track_slug}:${lesson_id}`
  savedCode: Record<string, SavedCode>;     // key: `${track_slug}:${lesson_id}`
  notes: Record<string, LessonNote>;        // key: `${track_slug}:${lesson_id}`
  quizAttempts: QuizAttempt[];
}

const STORAGE_KEY = 'devstudy_learning_data_v1';

export function makeKey(trackSlug: string, lessonId: string): string {
  return `${trackSlug}:${lessonId}`;
}

export function emptyStoreData(): LearningStoreData {
  return {
    progress: {},
    savedCode: {},
    notes: {},
    quizAttempts: [],
  };
}

export function readLocalStore(): LearningStoreData {
  if (typeof window === 'undefined') return emptyStoreData();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStoreData();
    const parsed = JSON.parse(raw) as Partial<LearningStoreData>;
    return {
      progress: parsed.progress ?? {},
      savedCode: parsed.savedCode ?? {},
      notes: parsed.notes ?? {},
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
    };
  } catch {
    return emptyStoreData();
  }
}

export function writeLocalStore(data: LearningStoreData): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getLessonProgress(
  trackSlug: string,
  lessonId: string
): LessonProgress {
  const store = readLocalStore();
  const key = makeKey(trackSlug, lessonId);
  return (
    store.progress[key] ?? {
      track_slug: trackSlug,
      lesson_id: lessonId,
      status: 'not_started',
      theory_completed: false,
      exercise_passed: false,
      best_quiz_score: null,
      latest_quiz_score: null,
      updated_at: new Date(0).toISOString(),
    }
  );
}

export function saveLessonProgress(next: LessonProgress): LessonProgress {
  const store = readLocalStore();
  const key = makeKey(next.track_slug, next.lesson_id);
  const updated: LessonProgress = {
    ...next,
    updated_at: new Date().toISOString(),
  };
  store.progress[key] = updated;
  writeLocalStore(store);
  return updated;
}

export function markLessonQuickComplete(
  trackSlug: string,
  lessonId: string
): LessonProgress {
  const current = getLessonProgress(trackSlug, lessonId);
  return saveLessonProgress({
    ...current,
    status: 'completed',
    theory_completed: true,
    best_quiz_score: current.best_quiz_score ?? null,
    latest_quiz_score: current.latest_quiz_score ?? null,
  });
}

export function toggleNeedsReview(
  trackSlug: string,
  lessonId: string
): LessonProgress {
  const current = getLessonProgress(trackSlug, lessonId);
  const nextStatus: LessonStatus =
    current.status === 'needs_review' ? 'completed' : 'needs_review';
  return saveLessonProgress({
    ...current,
    status: nextStatus,
  });
}

export function getSavedCode(trackSlug: string, lessonId: string): SavedCode | null {
  const store = readLocalStore();
  return store.savedCode[makeKey(trackSlug, lessonId)] ?? null;
}

export function saveCodeDraft(
  trackSlug: string,
  lessonId: string,
  code: string,
  passed = false
): SavedCode {
  const store = readLocalStore();
  const key = makeKey(trackSlug, lessonId);
  const existing = store.savedCode[key];
  const updated: SavedCode = {
    track_slug: trackSlug,
    lesson_id: lessonId,
    code,
    passed: passed || Boolean(existing?.passed),
    updated_at: new Date().toISOString(),
  };
  store.savedCode[key] = updated;
  writeLocalStore(store);
  return updated;
}

export function getLessonNote(trackSlug: string, lessonId: string): string {
  const store = readLocalStore();
  return store.notes[makeKey(trackSlug, lessonId)]?.content ?? '';
}

export function saveLessonNote(
  trackSlug: string,
  lessonId: string,
  content: string
): LessonNote {
  const store = readLocalStore();
  const key = makeKey(trackSlug, lessonId);
  const updated: LessonNote = {
    track_slug: trackSlug,
    lesson_id: lessonId,
    content,
    updated_at: new Date().toISOString(),
  };
  store.notes[key] = updated;
  writeLocalStore(store);
  return updated;
}

export function addQuizAttempt(
  trackSlug: string,
  lessonId: string,
  score: number,
  answers: Record<string, number>,
  hasExercise: boolean
): { attempt: QuizAttempt; progress: LessonProgress } {
  const store = readLocalStore();
  const attempt: QuizAttempt = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    track_slug: trackSlug,
    lesson_id: lessonId,
    score,
    answers,
    completed_at: new Date().toISOString(),
  };
  store.quizAttempts.push(attempt);

  const key = makeKey(trackSlug, lessonId);
  const prev = getLessonProgress(trackSlug, lessonId);
  const bestScore =
    prev.best_quiz_score === null ? score : Math.max(prev.best_quiz_score, score);

  let nextStatus: LessonStatus = prev.status;
  const exerciseOk = !hasExercise || prev.exercise_passed;
  if (score < 80 && prev.status !== 'completed') {
    nextStatus = 'needs_review';
  } else if (prev.theory_completed && exerciseOk && bestScore >= 80) {
    nextStatus = 'completed';
  } else if (prev.status === 'not_started') {
    nextStatus = 'in_progress';
  }

  const updatedProgress: LessonProgress = {
    ...prev,
    best_quiz_score: bestScore,
    latest_quiz_score: score,
    status: nextStatus,
    updated_at: new Date().toISOString(),
  };
  store.progress[key] = updatedProgress;
  writeLocalStore(store);
  return { attempt, progress: updatedProgress };
}

export function exportLearningData(): string {
  return JSON.stringify(readLocalStore(), null, 2);
}

export function importLearningData(jsonText: string): boolean {
  try {
    const parsed = JSON.parse(jsonText) as Partial<LearningStoreData>;
    if (!parsed || typeof parsed !== 'object') return false;
    writeLocalStore({
      progress: parsed.progress ?? {},
      savedCode: parsed.savedCode ?? {},
      notes: parsed.notes ?? {},
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
    });
    return true;
  } catch {
    return false;
  }
}

export function resetAllLearningData(): void {
  writeLocalStore(emptyStoreData());
}

const STATUS_RANK: Record<LessonStatus, number> = {
  not_started: 0,
  in_progress: 1,
  needs_review: 2,
  completed: 3,
};

/**
 * Merge localStorage -> Supabase theo quy tắc an toàn đã chốt ở Milestone 1/3
 */
export function mergeLearningStores(
  local: LearningStoreData,
  remote: LearningStoreData
): LearningStoreData {
  const merged = emptyStoreData();

  const progressKeys = new Set([
    ...Object.keys(local.progress),
    ...Object.keys(remote.progress),
  ]);
  for (const key of progressKeys) {
    const l = local.progress[key];
    const r = remote.progress[key];
    if (!l && r) {
      merged.progress[key] = r;
    } else if (l && !r) {
      merged.progress[key] = l;
    } else if (l && r) {
      const lTime = new Date(l.updated_at).getTime();
      const rTime = new Date(r.updated_at).getTime();
      const bestQuiz =
        l.best_quiz_score === null
          ? r.best_quiz_score
          : r.best_quiz_score === null
            ? l.best_quiz_score
            : Math.max(l.best_quiz_score, r.best_quiz_score);

      merged.progress[key] = {
        track_slug: l.track_slug,
        lesson_id: l.lesson_id,
        status: STATUS_RANK[l.status] >= STATUS_RANK[r.status] ? l.status : r.status,
        theory_completed: l.theory_completed || r.theory_completed,
        exercise_passed: l.exercise_passed || r.exercise_passed,
        best_quiz_score: bestQuiz,
        latest_quiz_score: lTime >= rTime ? l.latest_quiz_score : r.latest_quiz_score,
        updated_at: lTime >= rTime ? l.updated_at : r.updated_at,
      };
    }
  }

  const codeKeys = new Set([
    ...Object.keys(local.savedCode),
    ...Object.keys(remote.savedCode),
  ]);
  for (const key of codeKeys) {
    const l = local.savedCode[key];
    const r = remote.savedCode[key];
    if (!l && r) merged.savedCode[key] = r;
    else if (l && !r) merged.savedCode[key] = l;
    else if (l && r) {
      const lEmpty = !l.code.trim();
      const rEmpty = !r.code.trim();
      if (lEmpty && !rEmpty) merged.savedCode[key] = r;
      else if (rEmpty && !lEmpty) merged.savedCode[key] = l;
      else {
        merged.savedCode[key] =
          new Date(l.updated_at).getTime() >= new Date(r.updated_at).getTime() ? l : r;
      }
    }
  }

  const noteKeys = new Set([
    ...Object.keys(local.notes),
    ...Object.keys(remote.notes),
  ]);
  for (const key of noteKeys) {
    const l = local.notes[key];
    const r = remote.notes[key];
    if (!l && r) merged.notes[key] = r;
    else if (l && !r) merged.notes[key] = l;
    else if (l && r) {
      const lEmpty = !l.content.trim();
      const rEmpty = !r.content.trim();
      if (lEmpty && !rEmpty) merged.notes[key] = r;
      else if (rEmpty && !lEmpty) merged.notes[key] = l;
      else {
        merged.notes[key] =
          new Date(l.updated_at).getTime() >= new Date(r.updated_at).getTime() ? l : r;
      }
    }
  }

  const attemptMap = new Map<string, QuizAttempt>();
  for (const a of [...remote.quizAttempts, ...local.quizAttempts]) {
    attemptMap.set(a.id, a);
  }
  merged.quizAttempts = Array.from(attemptMap.values());

  return merged;
}
