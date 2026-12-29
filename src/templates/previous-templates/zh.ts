/** Chinese templates of earlier versions; see index.ts. */

import type { PreviousTemplates } from './index.js';

export const previous: PreviousTemplates = {
  '01_introduction_and_goals': {
    asciidoc: [
      `|产品负责人 |[姓名/邮箱] |[他们对架构的期望]
|开发团队 |[团队名称] |[他们需要了解什么]
|运维团队 |[团队/人员] |[部署和运维关注点]
|最终用户 |[类型] |[用户体验期望]`
    ],
    markdown: [
      `| 产品负责人 | [姓名/邮箱] | [他们对架构的期望] |
| 开发团队 | [团队名称] | [他们需要了解什么] |
| 运维团队 | [团队/人员] | [部署和运维关注点] |
| 最终用户 | [类型] | [用户体验期望] |`
    ]
  },
  '06_runtime_view': {
    asciidoc: [
      `[描述步骤和交互]`
    ],
    markdown: [
      `[描述步骤和交互]`
    ]
  },
  '07_deployment_view': {
    asciidoc: [
      `[为什么选择这种部署架构]
[此部署如何支持质量目标]`
    ],
    markdown: [
      `[为什么选择这种部署架构]
[此部署如何支持质量目标]`
    ]
  },
  '08_concepts': {
    asciidoc: [
      `[描述认证方法：JWT、OAuth2 等]
[描述授权方法：RBAC、ABAC 等]
[描述系统如何处理错误]`
    ],
    markdown: [
      `[描述认证方法：JWT、OAuth2 等]
[描述授权方法：RBAC、ABAC 等]
[描述系统如何处理错误]`
    ]
  },
  '09_architecture_decisions': {
    asciidoc: [
      `[提议 | 已接受 | 已弃用 | 已取代]
[描述促使做出此决策的问题]
[描述做出的决策]`
    ],
    markdown: [
      `[提议 | 已接受 | 已弃用 | 已取代]
[描述促使做出此决策的问题]
[描述做出的决策]`
    ]
  },
  '11_technical_risks': {
    asciidoc: [
      `[描述如何监控和审查风险]`
    ],
    markdown: [
      `[描述如何监控和审查风险]`
    ]
  }
};
