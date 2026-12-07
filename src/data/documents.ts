export const documents = [
  {
    category: 'Requirement · Tài liệu yêu cầu',
    icon: 'requirement',
    items: [
      ['Yêu cầu nghiệp vụ', 'Mục tiêu, vấn đề và phạm vi nghiệp vụ cần được xác nhận.'],
      ['Yêu cầu chức năng', 'Khung yêu cầu chức năng cho hành trình mua sách.'],
      ['Yêu cầu phi chức năng', 'Các tiêu chí chất lượng cần thảo luận và đo lường.'],
      ['Quy tắc nghiệp vụ', 'Danh sách quy tắc cần được làm rõ với các bên liên quan.'],
    ],
  },
  {
    category: 'Modeling · Mô hình hóa',
    icon: 'modeling',
    items: [
      ['Use Case Diagram', 'Sơ đồ tương tác giữa tác nhân và các mục tiêu hệ thống.'],
      ['Activity Diagram', 'Luồng hoạt động mua sách ở mức đề xuất.'],
      ['Sequence Diagram', 'Khung mô hình trao đổi cần được bổ sung từ dự án thực tế.'],
    ],
  },
  {
    category: 'Process · Quy trình',
    icon: 'process',
    items: [
      ['BPMN', 'Vị trí khung quy trình nghiệp vụ; chưa có file thực tế đính kèm.'],
      ['Flowchart', 'Khung lưu đồ cần được hoàn thiện và xác nhận theo dự án.'],
      ['Process Modeling', 'Mẫu trình bày quy trình; chưa phải tài liệu đã xác nhận.'],
    ],
  },
  {
    category: 'Design · Thiết kế',
    icon: 'design',
    items: [
      ['Wireframe', 'Vị trí xem trước wireframe; chưa có file thiết kế thực tế.'],
      ['User Flow', 'Khung hành trình người dùng cần được bổ sung từ sản phẩm thực tế.'],
    ],
  },
  {
    category: 'Specification · Đặc tả',
    icon: 'specification',
    items: [
      ['User Story', 'Mẫu câu chuyện người dùng theo vai trò và mục tiêu.'],
      ['Acceptance Criteria', 'Điều kiện chấp nhận cần thống nhất cho từng User Story.'],
      ['Product Backlog', 'Backlog mẫu, chưa phải backlog đã được nhóm triển khai.'],
      ['Test Case', 'Khung kiểm thử với dữ liệu và các bước thực hiện.'],
      ['Kết quả mong đợi', 'Kết quả cần xác nhận với yêu cầu đã thống nhất.'],
    ],
  },
  {
    category: 'Database · Cơ sở dữ liệu',
    icon: 'database',
    items: [
      ['ERD', 'Mô hình dữ liệu khái niệm cần đối chiếu với thiết kế dự án.'],
      ['Data Dictionary', 'Vị trí danh mục dữ liệu; cần bổ sung theo mô hình thực tế.'],
    ],
  },
] as const
