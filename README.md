# agent_eval_platform

Agent 评测平台。本项目由 **7-bot AI 研发团队**（Coordinator / Product / Architect / Developer / QA / Reviewer / Release）按既定流程开发，完整流程与团队设计见 [docs/process/7bot-team-design-v1.md](docs/process/7bot-team-design-v1.md)。

## 工作流

issue/PR 状态由 GitHub 标签驱动：

```
idea → design → [owner: design:ok] → ready → building → check → [owner: approved] → merged → released
```

### 工作流标签

`idea` `design` `ready` `building` `check` `approved` `parked` `size:chore` `size:small` `size:large`

### 两道人工闸

1. **`design:ok`** — 设计批准：owner 批准 PRD + OpenSpec change 后，变更转入 `ready`。
2. **`approved`** — 合并批准：Reviewer check 通过后由 owner 批准，Release 执行合并。

中间环节全自动；check 失败两次进入 `parked` 冻结，需附根因说明解冻。

## 仓库结构

- `openspec/` — OpenSpec 设计内容（`changes/` 进行中的变更，`specs/` 已批准规范）
- `docs/product/` — PRD · `docs/architecture/` — 架构文档 · `docs/process/` — 流程与设计文档
- `src/` — 平台源码（技术栈待定，第一个 design 决策）
- `tests/unit/` `tests/e2e/` — 单元测试与 E2E 用例
- `.github/workflows/ci.yml` — CI 门禁
