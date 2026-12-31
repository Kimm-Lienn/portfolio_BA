export type LearningState = 'Nền tảng' | 'Đã học' | 'Đang học' | 'Dự định học'

export type SkillToolId = 'figma' | 'drawio' | 'word' | 'postman' | 'github'

export type SkillGroup = {
  title: string
  description: string
  variant: 'featured' | 'tools' | 'knowledge' | 'soft'
  skills: { name: string; tool?: SkillToolId }[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Kỹ năng phân tích nghiệp vụ',
    description: 'Các kỹ năng cốt lõi trong việc làm rõ yêu cầu và mô tả giải pháp.',
    variant: 'featured',
    skills: [
      { name: 'Phân tích yêu cầu' },
      { name: 'Xác định yêu cầu chức năng và phi chức năng' },
      { name: 'User Story & Acceptance Criteria' },
      { name: 'Use Case Diagram' },
      { name: 'Activity Diagram' },
      { name: 'Phân tích quy trình nghiệp vụ' },
      { name: 'Viết Test Case cơ bản' },
    ],
  },
  {
    title: 'Công cụ hỗ trợ BA',
    description: 'Công cụ hỗ trợ thiết kế, mô hình hóa, kiểm thử và cộng tác.',
    variant: 'tools',
    skills: [
      { name: 'Figma', tool: 'figma' },
      { name: 'Draw.io', tool: 'drawio' },
      { name: 'Microsoft Word', tool: 'word' },
      { name: 'Postman', tool: 'postman' },
      { name: 'GitHub', tool: 'github' },
    ],
  },
  {
    title: 'Kỹ năng bổ trợ',
    description: 'Năng lực hỗ trợ làm việc hiệu quả với nhóm và các bên liên quan.',
    variant: 'soft',
    skills: [
      { name: 'Giao tiếp' },
      { name: 'Làm việc nhóm' },
      { name: 'Tư duy phân tích' },
      { name: 'Giải quyết vấn đề' },
      { name: 'Tự học và nghiên cứu' },
    ],
  },
]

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
    note: undefined,
    items: [
      { name: 'Figma', state: undefined, tool: 'figma' },
      { name: 'Draw.io', state: undefined, tool: 'drawio' },
      { name: 'Microsoft Word', state: undefined, tool: 'word' },
      { name: 'Postman', state: undefined, tool: 'postman' },
      { name: 'GitHub', state: undefined, tool: 'github' },
    ],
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


