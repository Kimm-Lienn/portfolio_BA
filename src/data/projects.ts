export const project = {
  id: 'ecobook',
  name: 'EcoBook',
  type: 'Dự án học tập · Nhà sách trực tuyến',
  summary:
    'Website bán sách trực tuyến với React, Spring Boot và MariaDB. Case Study làm rõ phạm vi, Actor, quy tắc nghiệp vụ, quy trình mua hàng và mô hình hóa hệ thống.',
  tags: ['Business Analysis', 'UML', 'Quy trình mua hàng'],
  challenge:
    'Người đọc cần tìm được cuốn sách phù hợp và hiểu rõ các bước từ lúc chọn sách đến khi hoàn tất yêu cầu mua. Phạm vi và chi tiết chức năng cần được xác nhận cùng các bên liên quan.',
  objective:
    'Làm rõ hành trình mua sách, xác định thông tin đầu vào và các quy tắc cần thảo luận trước khi nhóm thiết kế hoặc triển khai giải pháp.',
  scopeIn: ['Khám phá và chọn sách', 'Xem thông tin sách', 'Luồng mua sách ở mức khái niệm'],
  scopeOut: [
    'Tích hợp thanh toán thực tế',
    'Tự động hóa vận chuyển',
    'Tính năng AI hoặc báo cáo nâng cao',
  ],
  process: [
    'Người dùng duyệt hoặc tìm sách',
    'Xem thông tin và quyết định chọn sách',
    'Cung cấp thông tin cần thiết cho yêu cầu mua',
    'Kiểm tra lại thông tin trước khi gửi yêu cầu',
    'Nhận xác nhận từ hệ thống (cần xác minh theo triển khai thực tế)',
  ],
  questions: [
    'Khách có thể mua sách mà không cần tài khoản không?',
    'Thông tin nào là bắt buộc để tiếp nhận yêu cầu mua?',
    'Điều gì xảy ra khi sách không còn sẵn?',
    'Người dùng nhận được xác nhận bằng cách nào?',
  ],
  stakeholders: [
    { role: 'Người mua tiềm năng', interest: 'Tìm, xem thông tin và chọn sách.', status: 'Vai trò giả định · cần xác nhận' },
    { role: 'Người quản lý danh mục', interest: 'Duy trì thông tin và trạng thái sách.', status: 'Vai trò đề xuất · cần xác nhận' },
  ],
  functionalRequirements: [
    'FR-01 · Hệ thống nên hiển thị danh sách sách với các thông tin cơ bản.',
    'FR-02 · Người dùng nên có cách tìm hoặc lọc sách theo tiêu chí đã thống nhất.',
    'FR-03 · Người dùng nên xem được thông tin chi tiết trước khi quyết định.',
    'FR-04 · Luồng gửi yêu cầu mua cần xác định dữ liệu bắt buộc và cách xử lý lỗi.',
  ],
  qualityQuestions: [
    'Giao diện cần hoạt động tốt trên những kích thước màn hình nào?',
    'Thời gian tải hoặc phản hồi mong đợi là bao lâu?',
    'Dữ liệu cá nhân nào được thu thập và cần được bảo vệ ra sao?',
  ],
  userStory: 'Là người đọc, tôi muốn xem thông tin một cuốn sách để quyết định liệu sách có phù hợp với nhu cầu của mình.',
  acceptanceCriteria: [
    'Khi chọn một sách còn hiển thị trong danh mục, người dùng xem được thông tin đã được nhóm xác nhận.',
    'Nếu không tải được chi tiết sách, giao diện cần báo trạng thái dễ hiểu và cho phép thử lại.',
    'Các trường thông tin bắt buộc cần được thống nhất trước khi viết tiêu chí cuối cùng.',
  ],
  testCases: [
    'Mở chi tiết một sách có trong danh mục → thông tin tương ứng được hiển thị.',
    'Mở đường dẫn tới sách không tồn tại → hiển thị trạng thái không tìm thấy.',
    'Tìm với từ khóa không khớp → hiển thị trạng thái không có kết quả.',
  ],
  note:
    'Hồ sơ phân tích đang ở dạng khung để hoàn thiện. Các luồng và yêu cầu bên dưới là câu hỏi/đề xuất cần đối chiếu với sản phẩm học tập thực tế, không phải xác nhận tất cả chức năng đã được xây dựng.',
}
