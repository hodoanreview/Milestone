import { Lesson } from '@/content/types';

export const day09: Lesson = {
  id: 'day-09',
  orderLabel: '09',
  title: 'Type Annotation & Inference (any / unknown)',
  estimatedMinutes: 25,
  objectives: [
    'Phân biệt khi nào nên khai báo kiểu tường minh (Type Annotation) và khi nào để TypeScript tự suy luận (Type Inference).',
    'Hiểu sự khác biệt sống còn giữa any và unknown.',
    'Biết cách thu hẹp kiểu (narrowing) trước khi sử dụng biến kiểu unknown.',
  ],
  sections: [
    {
      id: 'sec-1',
      title: 'Type Inference (Tự suy luận kiểu)',
      content:
        'TypeScript đủ thông minh để tự suy luận kiểu dựa trên giá trị khởi tạo. Bạn không cần viết kiểu ở mọi nơi nếu giá trị ban đầu đã rõ ràng.',
      codeExample: `let count = 10;        // TypeScript tự hiểu là number
let title = "Day 09";  // Tự hiểu là string

// Chỉ cần annotation khi chưa gán giá trị ngay:
let userId: number;
userId = 42;`,
      explanation: 'Viết code gọn hơn nhưng vẫn giữ nguyên độ an toàn kiểu.',
    },
    {
      id: 'sec-2',
      title: 'Tại sao nên tránh any và ưu tiên unknown?',
      content:
        '`any` tắt hoàn toàn cơ chế kiểm tra kiểu của TypeScript. Ngược lại, `unknown` cho phép nhận mọi giá trị nhưng **bắt buộc** bạn phải kiểm tra kiểu trước khi thao tác.',
      goodBadExample: {
        good: `function parseInput(val: unknown): string {\n  if (typeof val === "string") {\n    return val.toUpperCase();\n  }\n  return "";\n}`,
        bad: `function parseInput(val: any): string {\n  return val.toUpperCase(); // Dễ crash runtime nếu val là số!\n}`,
        note: 'unknown ép bạn xử lý trường hợp ngoại lệ ngay lúc viết code.',
      },
    },
  ],
  exercise: {
    title: 'Xử lý dữ liệu unknown an toàn',
    instructions:
      'Viết hàm `formatPrice(input: unknown): string`. Nếu `input` là `number`, trả về chuỗi `"<input> VND"`. Nếu là `string`, trả về `input.trim()`. Các trường hợp khác trả về `"0 VND"`.',
    starterCode: `function formatPrice(input: unknown): string {
  // Kiểm tra typeof input trước khi xử lý
  return "0 VND";
}

console.log(formatPrice(50000));
console.log(formatPrice("  100k  "));
`,
    hints: [
      'Dùng `if (typeof input === "number") return `${input} VND`;`',
      'Dùng `if (typeof input === "string") return input.trim();`',
    ],
    testCases: [
      {
        id: 'tc-1',
        description: 'formatPrice(50000) trả về "50000 VND"',
        assertion: `if (formatPrice(50000) !== "50000 VND") throw new Error("Sai với kiểu number");`,
      },
      {
        id: 'tc-2',
        description: 'formatPrice("  100k  ") trả về "100k"',
        assertion: `if (formatPrice("  100k  ") !== "100k") throw new Error("Sai với kiểu string");`,
      },
      {
        id: 'tc-3',
        description: 'formatPrice(null) trả về "0 VND"',
        assertion: `if (formatPrice(null) !== "0 VND") throw new Error("Sai với kiểu khác");`,
      },
    ],
  },
  quiz: [
    {
      id: 'q1',
      question: 'Điểm khác biệt chính giữa `any` và `unknown` là gì?',
      options: [
        'Không có sự khác biệt, chỉ là tên gọi khác nhau',
        'unknown bắt buộc phải kiểm tra kiểu trước khi sử dụng, còn any thì không',
        'any chỉ dùng cho object, unknown dùng cho primitive',
        'unknown không thể gán giá trị số',
      ],
      correctIndex: 1,
      explanation: 'unknown là phiên bản an toàn kiểu của any: bạn phải narrow kiểu (ví dụ dùng typeof) trước khi gọi method.',
    },
    {
      id: 'q2',
      question: 'Với `let score = 100;`, TypeScript suy luận `score` có kiểu gì?',
      options: ['any', 'unknown', 'number', '100'],
      correctIndex: 2,
      explanation: 'Vì khai báo bằng `let`, TypeScript suy luận kiểu tổng quát là `number` để có thể gán lại số khác.',
    },
  ],
  summary: [
    'Tận dụng Type Inference cho biến có giá trị khởi tạo rõ ràng.',
    'Ưu tiên `unknown` thay cho `any` khi nhận dữ liệu chưa rõ kiểu từ API hoặc người dùng.',
  ],
};
