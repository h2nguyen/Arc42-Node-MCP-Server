/**
 * Vietnamese Templates - Markdown Format
 *
 * Contains all arc42 section templates in Vietnamese using Markdown syntax.
 * Titles and terms follow the official arc42 template, see
 * vendor/arc42-template/VI/translation/terms.adoc.
 *
 * @module templates/locales/vi/templates-markdown
 */

import type { Arc42Section } from '../../../types.js';

/**
 * Get the Vietnamese Markdown template for a specific section
 */
export function getTemplate(section: Arc42Section): string {
  const templates: Record<Arc42Section, () => string> = {
    '01_introduction_and_goals': getIntroductionAndGoalsTemplate,
    '02_architecture_constraints': getArchitectureConstraintsTemplate,
    '03_context_and_scope': getContextAndScopeTemplate,
    '04_solution_strategy': getSolutionStrategyTemplate,
    '05_building_block_view': getBuildingBlockViewTemplate,
    '06_runtime_view': getRuntimeViewTemplate,
    '07_deployment_view': getDeploymentViewTemplate,
    '08_concepts': getConceptsTemplate,
    '09_architecture_decisions': getArchitectureDecisionsTemplate,
    '10_quality_requirements': getQualityRequirementsTemplate,
    '11_technical_risks': getTechnicalRisksTemplate,
    '12_glossary': getGlossaryTemplate
  };

  return templates[section]();
}

function getIntroductionAndGoalsTemplate(): string {
  return `# 1. Giới thiệu và mục tiêu

## Tổng quan về yêu cầu

**Mục đích**: Mô tả các yêu cầu có liên quan và các yếu tố chi phối mà kiến trúc sư phần mềm và nhóm phát triển phải tính đến.

### Các yêu cầu chính

<!-- Liệt kê 3-5 yêu cầu chức năng quan trọng nhất -->

| Mã | Yêu cầu | Mức ưu tiên |
|----|---------|-------------|
| REQ-1 | [Mô tả ngắn gọn] | Cao |
| REQ-2 | [Mô tả ngắn gọn] | Trung bình |

### Tính năng

<!-- Các tính năng thiết yếu của hệ thống -->

- Tính năng 1: [Mô tả]
- Tính năng 2: [Mô tả]

## Mục tiêu chất lượng

**Mục đích**: Xác định 3-5 mục tiêu chất lượng quan trọng nhất đối với các bên liên quan.

<!-- Dựa trên ISO 25010:2023, hãy xếp thứ tự ưu tiên cho các đặc tính chất lượng như: -->
<!-- hiệu năng, tính bảo mật, độ tin cậy, khả năng bảo trì, tính dễ sử dụng, v.v. -->

| Mức ưu tiên | Mục tiêu chất lượng | Lý do |
|-------------|---------------------|-------|
| 1 | [ví dụ: hiệu năng] | [Vì sao mục tiêu này rất quan trọng] |
| 2 | [ví dụ: tính bảo mật] | [Vì sao mục tiêu này rất quan trọng] |
| 3 | [ví dụ: khả năng bảo trì] | [Vì sao mục tiêu này rất quan trọng] |

## Các bên liên quan

**Mục đích**: Xác định tất cả những người nên nắm được kiến trúc.

Nêu rõ từng bên cần gì ở tài liệu này. Đừng lặp lại yêu cầu của họ đối với hệ thống.

| Vai trò/tên | Liên hệ | Kỳ vọng |
|-------------|---------|---------|
| Product Owner | [Tên/email] | [ví dụ: tổng quan về yêu cầu và mục tiêu chất lượng (phần 1)] |
| Nhóm phát triển | [Tên nhóm] | [ví dụ: các khối xây dựng và kịch bản runtime (phần 5 và 6)] |
| Vận hành | [Nhóm/người phụ trách] | [ví dụ: khung nhìn triển khai, các khái niệm về giám sát và ghi log (phần 7 và 8)] |
| Ban lãnh đạo | [Tên/email] | [ví dụ: lý do của các quyết định và các rủi ro (phần 9 và 11)] |

**Tham khảo thêm**

Xem [Giới thiệu và mục tiêu](https://docs.arc42.org/section-1/) trong tài liệu hướng dẫn arc42.
`;
}

function getArchitectureConstraintsTemplate(): string {
  return `# 2. Ràng buộc kiến trúc

**Mục đích**: Ghi lại mọi yêu cầu làm hạn chế quyền tự do của kiến trúc sư phần mềm khi quyết định về thiết kế và hiện thực (implementation).

## Ràng buộc kỹ thuật

| Ràng buộc | Giải thích |
|-----------|------------|
| [ví dụ: phải chạy trên Linux] | [Vì sao có ràng buộc này] |
| [ví dụ: tối thiểu Java 17] | [Yêu cầu của tổ chức] |

## Ràng buộc về tổ chức

| Ràng buộc | Giải thích |
|-----------|------------|
| [ví dụ: nhóm có 5 lập trình viên] | [Ảnh hưởng đến kiến trúc] |
| [ví dụ: thời hạn 6 tháng] | [Ràng buộc về việc bàn giao] |

## Quy ước

| Quy ước | Giải thích |
|---------|------------|
| [ví dụ: viết mã theo Google Java Style] | [Liên kết đến hướng dẫn lập trình] |
| [ví dụ: viết tài liệu theo arc42] | [Yêu cầu về tài liệu] |

**Tham khảo thêm**

Xem [Ràng buộc kiến trúc](https://docs.arc42.org/section-2/) trong tài liệu hướng dẫn arc42.
`;
}

function getContextAndScopeTemplate(): string {
  return `# 3. Ngữ cảnh và phạm vi

**Mục đích**: Phân định ranh giới giữa hệ thống của bạn và các tác nhân bên ngoài (hệ thống bên ngoài và người dùng).

## Ngữ cảnh nghiệp vụ

**Mục đích**: Đặc tả tất cả các tác nhân bên ngoài (người dùng, hệ thống CNTT, ...) kèm giải thích về đầu vào và đầu ra nghiệp vụ.

<!-- Thêm sơ đồ ngữ cảnh tại đây (PlantUML, Mermaid hoặc hình ảnh) -->

\`\`\`plantuml
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Context.puml

Person(user, "Người dùng", "Người dùng hệ thống")
System(system, "Hệ thống của bạn", "Mô tả")
System_Ext(external, "Hệ thống bên ngoài", "Mô tả")

Rel(user, system, "Sử dụng")
Rel(system, external, "Gọi")
@enduml
\`\`\`

| Tác nhân bên ngoài | Đầu vào | Đầu ra |
|--------------------|---------|--------|
| [Tên người dùng/hệ thống] | [Tác nhân này gửi gì] | [Tác nhân này nhận gì] |

## Ngữ cảnh kỹ thuật

**Mục đích**: Đặc tả các kênh kỹ thuật và giao thức giữa hệ thống và môi trường xung quanh.

<!-- Hạ tầng kỹ thuật kèm các giao thức -->

| Tác nhân bên ngoài | Kênh | Giao thức |
|--------------------|------|-----------|
| [Tên hệ thống] | [ví dụ: REST API] | [ví dụ: HTTPS, JSON] |
| [Tên hệ thống] | [ví dụ: message queue] | [ví dụ: AMQP] |

**Tham khảo thêm**

Xem [Ngữ cảnh và phạm vi](https://docs.arc42.org/section-3/) trong tài liệu hướng dẫn arc42.
`;
}

function getSolutionStrategyTemplate(): string {
  return `# 4. Chiến lược giải pháp

**Mục đích**: Tóm tắt các quyết định mang tính nền tảng và các chiến lược giải pháp định hình kiến trúc.

## Quyết định về công nghệ

| Quyết định | Lựa chọn | Lý do |
|------------|----------|-------|
| Ngôn ngữ lập trình | [ví dụ: TypeScript] | [Vì sao chọn phương án này] |
| Framework | [ví dụ: NestJS] | [Vì sao chọn phương án này] |
| Cơ sở dữ liệu | [ví dụ: PostgreSQL] | [Vì sao chọn phương án này] |

## Phân rã hệ thống ở mức cao nhất

Mô tả cấu trúc tổng thể của hệ thống:

- [ví dụ: kiến trúc phân tầng]
- [ví dụ: microservices]
- [ví dụ: kiến trúc hướng sự kiện]

## Chiến lược đạt mục tiêu chất lượng

| Mục tiêu chất lượng | Cách đạt được |
|---------------------|---------------|
| [Hiệu năng] | [ví dụ: dùng cache, xử lý bất đồng bộ] |
| [Tính bảo mật] | [ví dụ: OAuth2, mã hóa dữ liệu lưu trữ] |
| [Khả năng bảo trì] | [ví dụ: Clean Architecture, kiểm thử đầy đủ] |

**Tham khảo thêm**

Xem [Chiến lược giải pháp](https://docs.arc42.org/section-4/) trong tài liệu hướng dẫn arc42.
`;
}

function getBuildingBlockViewTemplate(): string {
  return `# 5. Khung nhìn khối xây dựng

**Mục đích**: Thể hiện sự phân rã tĩnh của hệ thống thành các khối xây dựng và các phụ thuộc giữa chúng.

## Mức 1: Hộp trắng toàn hệ thống

**Mục đích**: Mô tả hộp trắng cho thấy cấu trúc bên trong của toàn hệ thống.

### Mô tả hộp trắng

<!-- Thêm sơ đồ thành phần tại đây -->

\`\`\`plantuml
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Container.puml

Container(web, "Ứng dụng web", "React", "Giao diện người dùng")
Container(api, "Máy chủ API", "Node.js", "Logic nghiệp vụ")
ContainerDb(db, "Cơ sở dữ liệu", "PostgreSQL", "Lưu trữ dữ liệu")

Rel(web, api, "Gọi", "REST/JSON")
Rel(api, db, "Đọc/ghi", "SQL")
@enduml
\`\`\`

### Các khối xây dựng bên trong

| Khối xây dựng | Mô tả |
|---------------|-------|
| [Thành phần A] | [Trách nhiệm và mục đích] |
| [Thành phần B] | [Trách nhiệm và mục đích] |

## Mức 2: [Tên hệ thống con]

**Mục đích**: Phân rã các thành phần chính thành những khối xây dựng nhỏ hơn.

### Hộp trắng [Thành phần A]

<!-- Mô tả cấu trúc bên trong của thành phần A -->

| Khối xây dựng | Mô tả |
|---------------|-------|
| [Thành phần con A.1] | [Trách nhiệm] |
| [Thành phần con A.2] | [Trách nhiệm] |

**Tham khảo thêm**

Xem [Khung nhìn khối xây dựng](https://docs.arc42.org/section-5/) trong tài liệu hướng dẫn arc42.
`;
}

function getRuntimeViewTemplate(): string {
  return `# 6. Khung nhìn runtime

**Mục đích**: Mô tả hành vi và tương tác của các khối xây dựng lúc runtime.

## Kịch bản 1: [ví dụ: người dùng đăng nhập]

<!-- Mô tả hành vi lúc runtime của một kịch bản quan trọng -->

\`\`\`plantuml
@startuml
actor "Người dùng" as User
participant "Ứng dụng web" as Web
participant "Máy chủ API" as API
participant "Dịch vụ xác thực" as Auth
database "CSDL người dùng" as DB

User -> Web: Nhập thông tin đăng nhập
Web -> API: POST /auth/login
API -> Auth: Kiểm tra thông tin đăng nhập
Auth -> DB: Truy vấn người dùng
DB --> Auth: Dữ liệu người dùng
Auth --> API: Token JWT
API --> Web: Thành công + token
Web --> User: Trang tổng quan
@enduml
\`\`\`

### Mô tả

1. Người dùng nhập thông tin đăng nhập trong ứng dụng web
2. Ứng dụng web gửi request đăng nhập đến máy chủ API
3. Máy chủ API kiểm tra thông tin đăng nhập qua dịch vụ xác thực
4. Nếu thành công, token JWT được trả về

## Kịch bản 2: [ví dụ: xử lý dữ liệu]

<!-- Mô tả một kịch bản runtime quan trọng khác -->

### Mô tả

_[Mô tả các bước và tương tác]_

**Tham khảo thêm**

Xem [Khung nhìn runtime](https://docs.arc42.org/section-6/) trong tài liệu hướng dẫn arc42.
`;
}

function getDeploymentViewTemplate(): string {
  return `# 7. Khung nhìn triển khai

**Mục đích**: Mô tả hạ tầng kỹ thuật với các môi trường, máy tính, bộ xử lý và topology.

## Hạ tầng mức 1

**Mục đích**: Tổng quan về hạ tầng triển khai.

\`\`\`plantuml
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Deployment.puml

Deployment_Node(cloud, "Nhà cung cấp đám mây", "AWS/Azure/GCP") {
    Deployment_Node(web_tier, "Tier web") {
        Container(web, "Máy chủ web", "nginx", "File tĩnh + reverse proxy")
    }
    Deployment_Node(app_tier, "Tier ứng dụng") {
        Container(api, "Máy chủ API", "Node.js", "Logic nghiệp vụ")
    }
    Deployment_Node(data_tier, "Tier dữ liệu") {
        ContainerDb(db, "Cơ sở dữ liệu", "PostgreSQL", "Nơi lưu trữ chính")
    }
}
@enduml
\`\`\`

### Lý do

_[Vì sao chọn kiến trúc triển khai này]_

### Đặc tính chất lượng và/hoặc hiệu năng

_[Cách triển khai này hỗ trợ các mục tiêu chất lượng như thế nào]_

### Ánh xạ các khối xây dựng vào hạ tầng

_[Khối xây dựng nào chạy trên phần tử hạ tầng nào]_

## Hạ tầng mức 2

**Mục đích**: Mô tả chi tiết một số node triển khai.

### [Tên node]

| Khía cạnh | Mô tả |
|-----------|-------|
| Phần cứng | [ví dụ: 4 vCPU, 16 GB RAM] |
| Phần mềm | [ví dụ: Ubuntu 22.04, Docker 24.x] |
| Mạng | [ví dụ: VPC, security group] |

**Tham khảo thêm**

Xem [Khung nhìn triển khai](https://docs.arc42.org/section-7/) trong tài liệu hướng dẫn arc42.
`;
}

function getConceptsTemplate(): string {
  return `# 8. Khái niệm xuyên suốt

**Mục đích**: Mô tả các quy định chung và ý tưởng giải pháp liên quan đến nhiều khối xây dựng.

## Mô hình nghiệp vụ (domain model)

<!-- Các khái niệm nghiệp vụ cốt lõi và mối quan hệ giữa chúng -->

\`\`\`plantuml
@startuml
class "Người dùng" as User {
  +id: UUID
  +email: String
  +name: String
}
class "Đơn hàng" as Order {
  +id: UUID
  +status: OrderStatus
  +createdAt: DateTime
}
User "1" -- "*" Order : đặt
@enduml
\`\`\`

## Khái niệm bảo mật

### Xác thực

_[Mô tả cách xác thực: JWT, OAuth2, v.v.]_

### Phân quyền

_[Mô tả cách phân quyền: RBAC, ABAC, v.v.]_

## Xử lý lỗi

_[Mô tả cách xử lý lỗi trong toàn hệ thống]_

- [ví dụ: bộ xử lý lỗi dùng chung]
- [ví dụ: phản hồi lỗi có cấu trúc]
- [ví dụ: chiến lược ghi log lỗi]

## Ghi log và giám sát

| Khía cạnh | Cách tiếp cận |
|-----------|---------------|
| Ghi log | [ví dụ: log JSON có cấu trúc, ELK stack] |
| Chỉ số | [ví dụ: Prometheus, Grafana] |
| Tracing (truy vết) | [ví dụ: OpenTelemetry, Jaeger] |

## Chiến lược kiểm thử

| Loại | Phạm vi | Mục tiêu về độ bao phủ |
|------|---------|------------------------|
| Kiểm thử đơn vị | Từng hàm/lớp riêng lẻ | 80% |
| Kiểm thử tích hợp | Tương tác giữa các thành phần | Các luồng chính |
| Kiểm thử đầu cuối (E2E) | Toàn bộ hành trình của người dùng | Các luồng trọng yếu |

**Tham khảo thêm**

Xem [Khái niệm xuyên suốt](https://docs.arc42.org/section-8/) trong tài liệu hướng dẫn arc42.
`;
}

function getArchitectureDecisionsTemplate(): string {
  return `# 9. Quyết định kiến trúc

**Mục đích**: Ghi lại các quyết định kiến trúc quan trọng, tốn kém, có quy mô lớn hoặc nhiều rủi ro.

## ADR-001: [Tên quyết định]

### Trạng thái

_[Đề xuất | Đã chấp nhận | Đã lỗi thời | Đã được thay thế]_

### Bối cảnh

_[Mô tả vấn đề dẫn đến quyết định này]_

### Quyết định

_[Mô tả quyết định đã được đưa ra]_

### Hệ quả

**Tích cực:**

- [Lợi ích 1]
- [Lợi ích 2]

**Tiêu cực:**

- [Hạn chế 1]
- [Hạn chế 2]

### Các phương án đã cân nhắc

| Phương án | Ưu điểm | Nhược điểm |
|-----------|---------|------------|
| [Phương án A] | [Lợi ích] | [Hạn chế] |
| [Phương án B] | [Lợi ích] | [Hạn chế] |

---

## ADR-002: [Tên quyết định]

<!-- Dùng cùng mẫu này cho các quyết định khác -->

**Tham khảo thêm**

Xem [Quyết định kiến trúc](https://docs.arc42.org/section-9/) trong tài liệu hướng dẫn arc42.
`;
}

function getQualityRequirementsTemplate(): string {
  return `# 10. Yêu cầu chất lượng

**Mục đích**: Cụ thể hóa các yêu cầu chất lượng bằng những kịch bản dùng để đánh giá.

## Tổng quan về yêu cầu chất lượng

<!-- Sơ đồ thể hiện các mục tiêu chất lượng và cách chi tiết hóa các mục tiêu đó -->

\`\`\`plantuml
@startmindmap
* Chất lượng
** Hiệu năng
*** Thời gian phản hồi
*** Thông lượng
** Tính bảo mật
*** Xác thực
*** Phân quyền
** Khả năng bảo trì
*** Tính module
*** Khả năng kiểm thử
@endmindmap
\`\`\`

## Kịch bản chất lượng

### Kịch bản về hiệu năng

| Mã | Kịch bản | Phản hồi mong đợi | Mức ưu tiên |
|----|----------|-------------------|-------------|
| PERF-1 | Người dùng mở trang tổng quan trong điều kiện tải bình thường | < 200 ms | Cao |
| PERF-2 | Hệ thống phục vụ đồng thời 1000 người dùng | Hiệu năng không suy giảm | Trung bình |

### Kịch bản về tính bảo mật

| Mã | Kịch bản | Hành vi mong đợi | Mức ưu tiên |
|----|----------|------------------|-------------|
| SEC-1 | Đăng nhập không hợp lệ | Khóa tài khoản sau 5 lần thử | Cao |
| SEC-2 | Truy cập API trái phép | Trả về mã 401, ghi audit log | Cao |

### Kịch bản về khả năng bảo trì

| Mã | Kịch bản | Công sức dự kiến | Mức ưu tiên |
|----|----------|------------------|-------------|
| MAINT-1 | Thêm một loại thực thể mới | < 2 ngày phát triển | Trung bình |
| MAINT-2 | Cập nhật phiên bản của một thư viện phụ thuộc (dependency) | < 4 giờ, gồm cả kiểm thử | Trung bình |

**Tham khảo thêm**

Xem [Yêu cầu chất lượng](https://docs.arc42.org/section-10/) trong tài liệu hướng dẫn arc42.
`;
}

function getTechnicalRisksTemplate(): string {
  return `# 11. Rủi ro và nợ kỹ thuật

**Mục đích**: Xác định và theo dõi các rủi ro kỹ thuật đã biết và nợ kỹ thuật đã tích tụ.

## Rủi ro kỹ thuật

| Rủi ro | Mô tả | Khả năng xảy ra | Biện pháp giảm nhẹ |
|--------|-------|-----------------|--------------------|
| [ví dụ: API của bên thứ ba gặp sự cố] | [Dịch vụ bên ngoài mà hệ thống phụ thuộc vào] | Trung bình | [Circuit breaker, phương án dự phòng] |
| [ví dụ: mất dữ liệu] | [Cơ sở dữ liệu bị hỏng] | Thấp | [Sao lưu, nhân bản dữ liệu] |

## Nợ kỹ thuật

| Hạng mục | Mô tả | Mức ảnh hưởng | Mức ưu tiên |
|----------|-------|---------------|-------------|
| [ví dụ: cơ chế xác thực cũ] | [Hệ thống xác thực cũ cần được thay thế] | Cao | Trung bình |
| [ví dụ: thiếu kiểm thử] | [Độ bao phủ của module X thấp hơn mục tiêu] | Trung bình | Thấp |

## Theo dõi rủi ro

_[Mô tả cách theo dõi và rà soát rủi ro]_

- [ví dụ: họp rà soát rủi ro hằng tuần]
- [ví dụ: cảnh báo tự động từ hệ thống giám sát]

**Tham khảo thêm**

Xem [Rủi ro và nợ kỹ thuật](https://docs.arc42.org/section-11/) trong tài liệu hướng dẫn arc42.
`;
}

function getGlossaryTemplate(): string {
  return `# 12. Bảng thuật ngữ

**Mục đích**: Định nghĩa các thuật ngữ nghiệp vụ và kỹ thuật quan trọng được dùng trong tài liệu kiến trúc.

## Thuật ngữ nghiệp vụ

| Thuật ngữ | Định nghĩa |
|-----------|------------|
| [Thuật ngữ nghiệp vụ 1] | [Định nghĩa rõ ràng, ngắn gọn] |
| [Thuật ngữ nghiệp vụ 2] | [Định nghĩa rõ ràng, ngắn gọn] |

## Thuật ngữ kỹ thuật

| Thuật ngữ | Định nghĩa |
|-----------|------------|
| [Thuật ngữ kỹ thuật 1] | [Định nghĩa rõ ràng, ngắn gọn] |
| [Thuật ngữ kỹ thuật 2] | [Định nghĩa rõ ràng, ngắn gọn] |

## Từ viết tắt

| Từ viết tắt | Nghĩa đầy đủ |
|-------------|--------------|
| API | Application Programming Interface |
| JWT | JSON Web Token |
| REST | Representational State Transfer |

**Tham khảo thêm**

Xem [Bảng thuật ngữ](https://docs.arc42.org/section-12/) trong tài liệu hướng dẫn arc42.
`;
}

/**
 * Get the Vietnamese workflow guide in Markdown format
 */
export function getWorkflowGuide(): string {
  return `# Hướng dẫn quy trình lập tài liệu kiến trúc với arc42

## Tổng quan

Hướng dẫn này giúp bạn lập tài liệu kiến trúc phần mềm theo mẫu arc42. arc42 là một mẫu thiết thực, đã được kiểm chứng, dùng để lập tài liệu cho kiến trúc phần mềm và hệ thống.

## Các ngôn ngữ được hỗ trợ

arc42 MCP Server hỗ trợ nhiều ngôn ngữ cho tài liệu:

| Mã | Ngôn ngữ | Tên bản ngữ |
|----|----------|-------------|
| EN | Tiếng Anh | English |
| DE | Tiếng Đức | Deutsch |
| CZ | Tiếng Séc | Čeština |
| ES | Tiếng Tây Ban Nha | Español |
| FR | Tiếng Pháp | Français |
| IT | Tiếng Ý | Italiano |
| NL | Tiếng Hà Lan | Nederlands |
| PT | Tiếng Bồ Đào Nha | Português |
| RU | Tiếng Nga | Русский |
| UKR | Tiếng Ukraina | Українська |
| ZH | Tiếng Trung | 中文 |
| VI | Tiếng Việt | Tiếng Việt |

## Bắt đầu

### Bước 1: Khởi tạo workspace

Dùng công cụ \`arc42-init\` để tạo workspace cho tài liệu của bạn:

\`\`\`
arc42-init(projectName: "Dự án của tôi", language: "VI")
\`\`\`

Bạn có thể chọn ngôn ngữ khác bằng mã trong bảng trên.

### Bước 2: Kiểm tra trạng thái

Dùng \`arc42-status\` để xem trạng thái hiện tại của tài liệu:

\`\`\`
arc42-status()
\`\`\`

### Bước 3: Tạo mẫu cho từng phần

Dùng \`generate-template\` để tạo mẫu chi tiết cho từng phần:

\`\`\`
generate-template(section: "01_introduction_and_goals", language: "VI")
\`\`\`

## 12 phần của arc42

1. **Giới thiệu và mục tiêu** - Bắt đầu tại đây! Xác định bạn đang xây dựng gì và vì sao.
2. **Ràng buộc kiến trúc** - Bạn KHÔNG được phép làm gì?
3. **Ngữ cảnh và phạm vi** - Điều gì thuộc phạm vi hệ thống và điều gì không?
4. **Chiến lược giải pháp** - Cách tiếp cận tổng thể để giải quyết bài toán.
5. **Khung nhìn khối xây dựng** - Cấu trúc tĩnh của hệ thống.
6. **Khung nhìn runtime** - Hành vi động và các kịch bản.
7. **Khung nhìn triển khai** - Hệ thống được triển khai và vận hành như thế nào?
8. **Khái niệm xuyên suốt** - Các pattern được dùng trong toàn hệ thống.
9. **Quyết định kiến trúc** - Các quyết định quan trọng, kèm theo lý do.
10. **Yêu cầu chất lượng** - Các kịch bản chất lượng cụ thể.
11. **Rủi ro và nợ kỹ thuật** - Những vấn đề nào có thể xảy ra?
12. **Bảng thuật ngữ** - Định nghĩa các thuật ngữ của bạn.

## Thông lệ nên áp dụng

1. **Bắt đầu với phần 1** - Hiểu rõ mục tiêu là điều cốt lõi
2. **Viết ngắn gọn** - arc42 thiết thực, không nặng thủ tục
3. **Dùng sơ đồ** - Một hình ảnh đáng giá hơn ngàn lời nói
4. **Ghi lại các quyết định** - Sau này bạn sẽ cảm ơn chính mình
5. **Hoàn thiện từng bước** - Tài liệu kiến trúc không bao giờ “xong hẳn”

## Các công cụ

- \`arc42-init\` - Khởi tạo workspace cho tài liệu
- \`arc42-status\` - Kiểm tra trạng thái của tài liệu
- \`generate-template\` - Tạo mẫu cho các phần
- \`update-section\` - Cập nhật nội dung của một phần
- \`edit-section\` - Sửa một số đoạn trong một phần
- \`add-decision\` - Thêm một quyết định kiến trúc (ADR)
- \`get-section\` - Đọc nội dung của một phần
- \`arc42-check\` - Tìm những chỗ còn thiếu hoặc mâu thuẫn
- \`arc42-workflow-guide\` - Hiển thị hướng dẫn này

## Tài liệu tham khảo

- [Trang web arc42](https://arc42.org/)
- [Tài liệu hướng dẫn arc42](https://docs.arc42.org/)
- [Các ví dụ về arc42](https://arc42.org/examples)
`;
}

/**
 * Get the Vietnamese README content in Markdown format
 */
export function getReadmeContent(projectName?: string): string {
  const name = projectName || 'Dự án';
  return `# ${name} - Tài liệu kiến trúc

Thư mục này chứa tài liệu kiến trúc của ${name}, được viết theo mẫu arc42.

## Cấu trúc

- \`sections/\` - Các file Markdown của từng phần (12 phần)
- \`images/\` - Sơ đồ và hình ảnh
- \`arc42-documentation.md\` - Tài liệu chính, tổng hợp tất cả các phần
- \`config.yaml\` - Cấu hình

## 12 phần của arc42

1. **Giới thiệu và mục tiêu** - Yêu cầu, mục tiêu chất lượng, các bên liên quan
2. **Ràng buộc kiến trúc** - Ràng buộc kỹ thuật và ràng buộc về tổ chức
3. **Ngữ cảnh và phạm vi** - Ngữ cảnh nghiệp vụ và ngữ cảnh kỹ thuật
4. **Chiến lược giải pháp** - Các quyết định mang tính nền tảng và các chiến lược
5. **Khung nhìn khối xây dựng** - Phân rã tĩnh
6. **Khung nhìn runtime** - Hành vi động
7. **Khung nhìn triển khai** - Hạ tầng và cách triển khai
8. **Khái niệm xuyên suốt** - Các quy định và cách tiếp cận chung
9. **Quyết định kiến trúc** - Các quyết định quan trọng (ADR)
10. **Yêu cầu chất lượng** - Tổng quan và kịch bản
11. **Rủi ro và nợ kỹ thuật** - Các vấn đề và rủi ro đã biết
12. **Bảng thuật ngữ** - Các thuật ngữ quan trọng

## Bắt đầu

1. Bắt đầu với phần 1: Giới thiệu và mục tiêu
2. Hoàn thiện dần từng phần
3. Dùng sơ đồ để minh họa các khái niệm
4. Tập trung vào các quyết định, không đi sâu vào chi tiết hiện thực (implementation)

## Tạo tài liệu

Dùng các công cụ MCP để:

- Kiểm tra trạng thái: \`arc42-status\`
- Tạo mẫu: \`generate-template\`
- Viết và sửa các phần: \`update-section\`, \`edit-section\`
- Ghi lại các quyết định: \`add-decision\`
- Tìm những chỗ còn thiếu: \`arc42-check\`

## Tài liệu tham khảo

- [Trang web arc42](https://arc42.org/)
- [Tài liệu hướng dẫn arc42](https://docs.arc42.org/)
- [Các ví dụ về arc42](https://arc42.org/examples)
`;
}
