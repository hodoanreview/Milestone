import { TrackMeta, Lesson } from '@/content/types';
import { day01 } from './lessons/day-01';
import { day09 } from './lessons/day-09';
import { day15 } from './lessons/day-15';

export const typescript30Meta: TrackMeta = {
  slug: 'typescript-30',
  title: 'TypeScript 30 Ngày',
  shortDescription: 'Lộ trình từ nền tảng JavaScript đến TypeScript ứng dụng thực tế.',
  defaultPracticeMode: 'ts-sandbox',
  modules: [
    {
      id: 'week-1',
      title: 'TUẦN 1 · NỀN TẢNG JAVASCRIPT',
      lessonIds: ['day-01'],
    },
    {
      id: 'week-2',
      title: 'TUẦN 2 · TYPESCRIPT CƠ BẢN',
      lessonIds: ['day-09'],
    },
    {
      id: 'week-3',
      title: 'TUẦN 3 · TYPESCRIPT ỨNG DỤNG',
      lessonIds: ['day-15'],
    },
  ],
};

export const typescript30Lessons: Record<string, Lesson> = {
  'day-01': day01,
  'day-09': day09,
  'day-15': day15,
};
