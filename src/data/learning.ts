import type { LearningState } from './skills'

export const learningPath: {
  topic: string
  state: LearningState
  note: string
}[] = [
  {
    topic: 'Nền tảng Kỹ thuật phần mềm tại IUH',
    state: 'Nền tảng',
    note: 'Sinh viên năm cuối ngành Kỹ thuật phần mềm.',
  },
  {
    topic: 'Tìm hiểu vai trò IT Business Analyst',
    state: 'Đang học',
    note: 'Quan tâm đến cách lắng nghe, làm rõ nhu cầu và diễn đạt yêu cầu.',
  },
  {
    topic: 'Thực hành qua dự án học tập',
    state: 'Đang học',
    note: 'Tiếp cận quy trình phát triển phần mềm và góc nhìn phân tích nghiệp vụ.',
  },
  {
    topic: 'Mở rộng phương pháp và công cụ',
    state: 'Dự định học',
    note: 'Tiếp tục củng cố mô hình hóa, Agile/Scrum và các công cụ hỗ trợ.',
  },
]
