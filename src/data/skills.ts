export type LearningState = 'Nền tảng' | 'Đã học' | 'Đang học' | 'Dự định học'

export const skillGroups = [
  {
    title: 'Phân tích nghiệp vụ',
    description: 'Các kiến thức đã học và thực hành qua bài tập, dự án học tập.',
    skills: [
      { name: 'Phân tích yêu cầu', state: 'Đã học' },
      { name: 'Yêu cầu chức năng', state: 'Đã học' },
      { name: 'Yêu cầu phi chức năng', state: 'Đã học' },
      { name: 'User Story & Acceptance Criteria', state: 'Đã học' },
      { name: 'Use Case & Activity Diagram', state: 'Đã học' },
      { name: 'Luồng quy trình nghiệp vụ', state: 'Đã học' },
      { name: 'Test Case cơ bản', state: 'Đã học' },
    ],
  },
  {
    title: 'Nền tảng kỹ thuật',
    description: 'Kiến thức nền tảng từ chương trình Kỹ thuật phần mềm; tiếp tục củng cố.',
    skills: [
      { name: 'Vòng đời phát triển phần mềm', state: 'Nền tảng' },
      { name: 'Agile / Scrum cơ bản', state: 'Đã học' },
      { name: 'Khái niệm Frontend & Backend', state: 'Nền tảng' },
      { name: 'Khái niệm REST API', state: 'Đã học' },
      { name: 'Khái niệm cơ sở dữ liệu', state: 'Đã học' },
      { name: 'SQL cơ bản', state: 'Đã học' },
    ],
  },
  {
    title: 'Công cụ',
    description: 'Chưa xác nhận công cụ đã sử dụng; sẽ cập nhật sau khi có trải nghiệm thực tế.',
    skills: [
      { name: 'Công cụ vẽ sơ đồ', state: 'Đã học' },
      { name: 'Figma', state: 'Đã học' },
      { name: 'Git / GitHub', state: 'Đã học' },
      { name: 'Postman', state: 'Đã học' },
      { name: 'Jira / Trello', state: 'Dự định học' },
    ],
  },
  {
    title: 'Kỹ năng mềm',
    description: 'Các năng lực được quan tâm; sẽ bổ sung ví dụ thực tế trước khi tự đánh giá.',
    skills: [
      { name: 'Giao tiếp', state: undefined },
      { name: 'Tư duy phản biện', state: undefined },
      { name: 'Giải quyết vấn đề', state: undefined },
      { name: 'Làm việc nhóm', state: undefined },
    ],
  },
] satisfies {
  title: string
  description: string
  skills: { name: string; state?: LearningState }[]
}[]

export const coreCapabilities = [
  {
    title: 'Requirement Analysis',
    description: 'Thu thập, phân tích, làm rõ và quản lý các yêu cầu nghiệp vụ.',
    icon: 'requirements',
  },
  {
    title: 'Business Process Modeling',
    description: 'Phân tích và mô hình hóa quy trình nghiệp vụ bằng BPMN, Flowchart.',
    icon: 'process',
  },
  {
    title: 'System Analysis',
    description: 'Phân tích chức năng hệ thống qua Use Case, Activity Diagram và UML.',
    icon: 'system',
  },
  {
    title: 'Documentation',
    description: 'Cấu trúc BRD, SRS, User Story, Use Case và Acceptance Criteria.',
    icon: 'documentation',
  },
  {
    title: 'Wireframing & User Flow',
    description: 'Phác thảo giao diện và mô tả luồng tương tác của người dùng.',
    icon: 'wireframe',
  },
  {
    title: 'Requirement Validation',
    description: 'Đối chiếu tính đầy đủ, rõ ràng và nhất quán của yêu cầu.',
    icon: 'validation',
  },
] as const

export const technologyGroups = [
  {
    title: 'Business Analysis',
    label: 'BA',
    note: 'Chưa có công cụ BA cụ thể được xác nhận để hiển thị.',
    items: [],
  },
  {
    title: 'Technical',
    label: 'TECH',
    note: undefined,
    items: [
      { name: 'REST API', state: 'Đang học' },
      { name: 'Cơ sở dữ liệu', state: 'Đang học' },
    ],
  },
  {
    title: 'Development',
    label: 'DEV',
    note: undefined,
    items: [{ name: 'React + TypeScript', state: 'Nền tảng website' }],
  },
] as const

export const foundationTopics = [
  'Phân tích hệ thống',
  'Cơ sở dữ liệu',
  'Vòng đời phát triển phần mềm',
]


