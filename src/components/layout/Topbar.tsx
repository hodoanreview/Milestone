'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Moon, Sun, LogIn } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export function Topbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 h-[52px] border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="font-mono text-base font-semibold tracking-tight text-[var(--text)]"
          >
            devstudy.
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link
              href="/tracks/typescript-30"
              className={`transition-colors ${
                pathname.startsWith('/tracks')
                  ? 'font-medium text-[var(--accent)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              Lộ trình
            </Link>
            <Link
              href="/progress"
              className={`transition-colors ${
                pathname === '/progress'
                  ? 'font-medium text-[var(--accent)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              Tiến độ &amp; Ghi chú
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Chuyển giao diện sáng tối"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
          >
            {theme === 'dark' ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
          </button>
          <button
            type="button"
            title="Sẽ kích hoạt ở Milestone 3 (Supabase Auth)"
            className="flex h-8 items-center gap-1.5 rounded-md border border-[var(--border)] px-3 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
          >
            <LogIn size={14} strokeWidth={1.5} />
            <span className="hidden sm:inline">Đăng nhập</span>
          </button>
        </div>
      </div>
    </header>
  );
}
