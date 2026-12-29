/** Vietnamese templates of earlier versions; see index.ts. A table needs its header, because the first row does not count as an example. */

import type { PreviousTemplates } from './index.js';

export const previous: PreviousTemplates = {
  '10_quality_requirements': {
    asciidoc: [
      `|Mã |Kịch bản |Phản hồi mong đợi |Mức ưu tiên
|PERF-1 |Người dùng mở trang tổng quan khi tải ở mức bình thường |< 200 ms |Cao
|MAINT-2 |Cập nhật phiên bản của một thư viện |< 4 giờ, gồm cả kiểm thử |Trung bình`
    ],
    markdown: [
      `| Mã | Kịch bản | Phản hồi mong đợi | Mức ưu tiên |
| PERF-1 | Người dùng mở trang tổng quan khi tải ở mức bình thường | < 200 ms | Cao |
| MAINT-2 | Cập nhật phiên bản của một thư viện | < 4 giờ, gồm cả kiểm thử | Trung bình |`
    ]
  }
};
