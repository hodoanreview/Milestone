'use client';

interface NotesPanelProps {
  note: string;
  noteSavedAt: string | null;
  onChange: (val: string) => void;
}

export function NotesPanel({ note, noteSavedAt, onChange }: NotesPanelProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="mb-2 flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span>Ghi chú cá nhân (tự động lưu)</span>
        {noteSavedAt && <span className="font-mono">Đã lưu lúc {noteSavedAt}</span>}
      </div>
      <textarea
        value={note}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ghi lại điểm cần nhớ, câu hỏi hoặc ví dụ của riêng bạn..."
        className="min-h-[300px] w-full flex-1 resize-none rounded-md border border-[var(--border)] bg-[var(--surface)] p-3 text-base text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none sm:text-sm"
      />
    </div>
  );
}
