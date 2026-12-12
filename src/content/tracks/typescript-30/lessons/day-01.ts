import { Lesson } from '@/content/types';

export const day01: Lesson = {
  id: 'day-01',
  orderLabel: '01',
  title: 'Môi trường & console.log',
  estimatedMinutes: 15,
  allowQuickMark: true,
  objectives: [
    'Hiểu cách JavaScript thực thi mã nguồn và vai trò của console.log.',
    'Phân biệt các mức độ log: log, warn, error.',
    'Biết cách kiểm tra nhanh giá trị biến trong quá trình debug.',
  ],
  sections: [
    {
      id: 'sec-1',
      title: 'console.log dùng để làm gì?',
      content:
        'Khi viết chương trình, bạn cần quan sát giá trị của biến tại từng thời điểm. `console.log()` in dữ liệu ra bảng điều khiển (Console) để bạn kiểm chứng logic mà không làm gián đoạn luồng chạy.',
      codeExample: `const language = "TypeScript";
const day = 1;

console.log("Bắt đầu học:", language, "Ngày", day);`,
      explanation: 'Có thể truyền nhiều tham số vào console.log, chúng sẽ được in cách nhau bởi dấu cách.',
    },
    {
      id: 'sec-2',
      title: 'Phân biệt log, warn và error',
      content:
        'Ngoài `console.log`, trình duyệt và Node.js hỗ trợ `console.warn` (cảnh báo) và `console.error` (lỗi) giúp phân loại thông tin khi debug hệ thống lớn.',
      goodBadExample: {
        good: `console.log("Đang tải dữ liệu...");\nconsole.error("Không thể kết nối API:", statusCode);`,
        bad: `console.log("LỖI NGHIÊM TRỌNG: Không thể kết nối API");`,
        note: 'Dùng đúng console.error giúp lọc lỗi nhanh hơn trong Console.',
      },
    },
  ],
  exercise: {
    title: 'In thông tin chào mừng',
    instructions:
      'Viết hàm `greet(name: string): string` trả về chuỗi `"Xin chào, <name>!"`, sau đó gọi `console.log(greet("TypeScript"))`.',
    starterCode: `function greet(name: string): string {
  // Viết code của bạn ở đây
  return "";
}

console.log(greet("TypeScript"));
`,
    hints: [
      'Dùng template literal: `Xin chào, ${name}!`',
      'Đảm bảo có dấu phẩy và dấu chấm than đúng định dạng.',
    ],
    testCases: [
      {
        id: 'tc-1',
        description: 'greet("TypeScript") trả về "Xin chào, TypeScript!"',
        assertion: `if (greet("TypeScript") !== "Xin chào, TypeScript!") throw new Error("Kết quả chưa đúng");`,
      },
      {
        id: 'tc-2',
        description: 'greet("An") trả về "Xin chào, An!"',
        assertion: `if (greet("An") !== "Xin chào, An!") throw new Error("Kết quả chưa đúng với tham số khác");`,
      },
    ],
  },
  quiz: [
    {
      id: 'q1',
      question: 'Phương thức nào dùng để in thông báo lỗi rõ ràng nhất ra Console?',
      options: ['console.log()', 'console.warn()', 'console.error()', 'console.info()'],
      correctIndex: 2,
      explanation: 'console.error() đánh dấu thông điệp là lỗi (thường có màu đỏ và stack trace).',
    },
    {
      id: 'q2',
      question: 'Kết quả của console.log(1 + "2") trong JavaScript là gì?',
      options: ['3', '"12"', 'NaN', 'Lỗi biên dịch'],
      correctIndex: 1,
      explanation: 'Khi cộng số với chuỗi, JavaScript ép kiểu số 1 thành chuỗi "1" rồi nối lại thành "12".',
    },
  ],
  summary: [
    'console.log() là công cụ cơ bản nhất để quan sát dữ liệu khi chạy code.',
    'Nên dùng console.warn() và console.error() đúng ngữ cảnh thay vì chỉ dùng console.log().',
  ],
};
