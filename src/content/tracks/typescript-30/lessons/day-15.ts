import { Lesson } from '@/content/types';

export const day15: Lesson = {
  id: 'day-15',
  orderLabel: '15',
  title: 'Generics cơ bản',
  estimatedMinutes: 30,
  objectives: [
    'Hiểu bài toán tái sử dụng hàm/kiểu dữ liệu mà không làm mất thông tin kiểu.',
    'Biết cách khai báo và sử dụng Generic Type Parameter `<T>`.',
    'Áp dụng ràng buộc `extends` cho Generic.',
  ],
  sections: [
    {
      id: 'sec-1',
      title: 'Tại sao cần Generics?',
      content:
        'Nếu viết hàm trả về phần tử đầu tiên của mảng bằng `any[]`, bạn sẽ mất gợi ý kiểu ở kết quả trả về. Generics `<T>` giữ nguyên kiểu dữ liệu đầu vào cho đầu ra.',
      codeExample: `function getFirst<T>(items: T[]): T | undefined {
  return items[0];
}

const firstNum = getFirst([10, 20, 30]);     // number | undefined
const firstStr = getFirst(["a", "b"]);       // string | undefined`,
      explanation: 'T đóng vai trò như một biến chứa kiểu dữ liệu, được truyền vào lúc gọi hàm.',
    },
    {
      id: 'sec-2',
      title: 'Ràng buộc Generic với extends',
      content:
        'Đôi khi bạn muốn `T` phải có ít nhất một thuộc tính nào đó (ví dụ `length`). Dùng `T extends { length: number }` để giới hạn phạm vi.',
      codeExample: `function logLength<T extends { length: number }>(item: T): number {
  return item.length;
}

logLength("hello");    // OK (5)
logLength([1, 2, 3]);  // OK (3)`,
    },
  ],
  exercise: {
    title: 'Viết hàm wrapInArray<T>',
    instructions:
      'Viết hàm generic `wrapInArray<T>(value: T): T[]` nhận vào một giá trị bất kỳ kiểu `T` và trả về mảng chứa đúng 1 phần tử đó.',
    starterCode: `function wrapInArray<T>(value: T): T[] {
  // Viết code của bạn ở đây
  return [];
}

console.log(wrapInArray(42));
console.log(wrapInArray("TS"));
`,
    hints: ['Chỉ cần trả về `[value]`'],
    testCases: [
      {
        id: 'tc-1',
        description: 'wrapInArray(42) trả về [42]',
        assertion: `const r = wrapInArray(42); if (!Array.isArray(r) || r[0] !== 42 || r.length !== 1) throw new Error("Sai với số");`,
      },
      {
        id: 'tc-2',
        description: 'wrapInArray("TS") trả về ["TS"]',
        assertion: `const r = wrapInArray("TS"); if (!Array.isArray(r) || r[0] !== "TS" || r.length !== 1) throw new Error("Sai với chuỗi");`,
      },
    ],
  },
  quiz: [
    {
      id: 'q1',
      question: 'Ký hiệu `<T>` trong `function identity<T>(arg: T): T` có ý nghĩa gì?',
      options: [
        'Bắt buộc tham số phải là kiểu Text',
        'Khai báo một Type Parameter để giữ nguyên kiểu dữ liệu từ đầu vào đến đầu ra',
        'Chuyển đổi arg sang kiểu Tuple',
        'Tạo một class mới tên T',
      ],
      correctIndex: 1,
      explanation: '<T> là Type Parameter (tham số kiểu), giúp hàm linh hoạt với nhiều kiểu nhưng vẫn an toàn kiểu.',
    },
  ],
  summary: [
    'Generics giúp viết code tái sử dụng mà không phải đánh đổi bằng `any`.',
    'Có thể đặt ràng buộc cho Generic bằng từ khóa `extends`.',
  ],
};
