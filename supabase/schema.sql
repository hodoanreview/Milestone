-- 1. Tiến độ từng bài học (hỗ trợ đa lộ trình)
create table public.lesson_progress (
  user_id uuid references auth.users(id) on delete cascade not null,
  track_slug text not null,
  lesson_id text not null,
  status text not null default 'not_started'
    check (status in ('not_started', 'in_progress', 'needs_review', 'completed')),
  theory_completed boolean not null default false,
  exercise_passed boolean not null default false,
  best_quiz_score smallint,
  latest_quiz_score smallint,
  updated_at timestamptz not null default now(),
  primary key (user_id, track_slug, lesson_id)
);

-- 2. Code nháp / bài làm của người học theo từng bài
create table public.saved_code (
  user_id uuid references auth.users(id) on delete cascade not null,
  track_slug text not null,
  lesson_id text not null,
  code text not null default '',
  passed boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, track_slug, lesson_id)
);

-- 3. Lịch sử làm Quiz
create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  track_slug text not null,
  lesson_id text not null,
  score smallint not null check (score between 0 and 100),
  answers jsonb not null default '{}'::jsonb,
  completed_at timestamptz not null default now()
);

-- 4. Ghi chú cá nhân theo từng bài
create table public.lesson_notes (
  user_id uuid references auth.users(id) on delete cascade not null,
  track_slug text not null,
  lesson_id text not null,
  content text not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, track_slug, lesson_id)
);

-- Index hỗ trợ truy vấn nhanh theo khóa học
create index idx_quiz_attempts_user_track on public.quiz_attempts (user_id, track_slug, lesson_id);

-- Bật Row Level Security (RLS) cho cả 4 bảng
alter table public.lesson_progress enable row level security;
alter table public.saved_code enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.lesson_notes enable row level security;

-- Policy: Chỉ chủ sở hữu dữ liệu mới được đọc/ghi dữ liệu của chính mình
create policy "Users manage own progress" on public.lesson_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own saved_code" on public.saved_code
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own quiz_attempts" on public.quiz_attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own lesson_notes" on public.lesson_notes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
