# agent_eval_platform · 7-bot AI 研发体系设计 v1

日期：2027-01-01 · 作者：CTO · 状态：待 owner 批准（design:ok）

## 1. 目标与原则

参考 [ngoclinh93qt/orca-bot-factory](https://github.com/ngoclinh93qt/orca-bot-factory) 的架构，自建 7 个 Orca bot，覆盖 agent_eval_platform 从需求到发布的完整研发流程。

四条核心原则（抄自 factory 的硬机制）：

1. **人只卡两道闸**：design 批准（`design:ok`）与合并批准（`approved`），中间全自动。
2. **脚本管账，agent 思考**：状态流转、租约、清理用无 LLM 的脚本/CLI 完成，LLM 只做判断类工作。
3. **没活不花 token**：调度先跑状态检查脚本，确认有活才唤醒 bot。
4. **一次 check，两次失败即冻结**：PR 只允许一次完整 check；失败两次 park，必须带原因说明才能解冻（unstick）。

## 2. Bot 编制

| # | Bot | 角色 | 职责 | 主要工具 | 模型建议 |
|---|-----|------|------|----------|----------|
| 1 | Coordinator | 总协调 | 唯一对话入口；接收需求 → 形成 brief → 拆 issue；汇总各 bot 状态；向 owner 提交审批事项 | Orca items、GitHub issue | Sonnet |
| 2 | Product | 产品需求 | 业务价值分析、需求说明（PRD）、起草 OpenSpec change | GitHub、文档 | Opus |
| 3 | Architect | 架构设计 | 技术方案、接口设计、变更风险评估；维护 `openspec/` 设计内容；代码健康审查 | OpenSpec、代码图 | Opus |
| 4 | Developer | 软件开发 | 按批准的 OpenSpec change 开发代码、编写单元测试、提交 PR | worktree、CI | Sonnet（large 用 Opus） |
| 5 | QA | 测试工程 | 测试用例设计、页面探索、自动化脚本生成（Playwright/web-test）、回归执行、缺陷定位 | playwright-cli、web-test | Sonnet |
| 6 | Reviewer | 质量审查 | 独立代码审查、安全检查、测试覆盖率与变更规范检查；check 门禁执行者 | /code-review、/security-review | Opus |
| 7 | Release | 交付发布 | 检查门禁状态、合并 PR、部署、发布与版本记录 | gh、CI | Sonnet |

分工参考 factory：Coordinator≈Monica，Product≈Erlich（brief→spec），Architect≈Richard，Developer≈Dinesh，Reviewer≈Gilfoyle，Release≈Laurie。差异：我们保留独立 QA（factory 把测试折进 check 门禁），因为本项目涉及页面级 E2E，回归工作量大。Jared（反馈→新 idea）暂不设，由 Coordinator 兼任。

## 3. 工作流与门禁

### 3.1 状态机（issue/PR 标签驱动）

```
idea → design → [owner: design:ok] → ready → building → check → [owner: approved] → merged → released
```

- 状态即 GitHub 标签：`idea` `design` `ready` `building` `check` `approved` `parked` + `size:*`
- 每次状态迁移由 Coordinator 记账（脚本改标签），不烧 token。

### 3.2 两道人工闸

| 闸 | 触发 | 动作 |
|----|------|------|
| `design:ok` | Coordinator 提交设计（PRD + OpenSpec change） | owner 批准后打 `design:ok` 标签 → 转 `ready` |
| `approved` | Reviewer check 通过 | owner 批准 → Release 合并 |

### 3.3 size 标签决定资源投入

| 标签 | 开发模型 | check 深度 |
|------|----------|-----------|
| `size:chore` | Sonnet | CI 绿即可 |
| `size:small` | Sonnet | CI + 代码审查 |
| `size:large` | Opus | CI + 代码审查 + QA E2E 回归 |

### 3.4 冻结与解冻

- check 失败 1 次：Developer 修复后可再 check 1 次。
- check 失败 2 次：PR 打 `parked` 标签冻结。
- 解冻（unstick）：必须附失败根因 + 修复方案说明，由 owner 或 Coordinator 审核后解除。

### 3.5 WIP 上限

同时在 `building`/`check` 状态的 PR ≤ 2（起步值，稳定后可调）。

## 4. 成本机制

1. **无活不唤醒**：Orca automations 定时触发先跑 `gh issue list --label ready` 等纯 CLI 检查，无结果直接退出，不启动任何 LLM。
2. **模型分级**：见 2、3.3；长输出先经 Haiku 压缩再入上下文（squeeze）。
3. **每周 token 预算**：每 bot 设周预算，超额自动降级模型或暂停非紧急任务。
4. **worktree 清理**：合并/放弃的工作区由脚本定期回收，防磁盘膨胀。

## 5. 仓库初始结构

```
agent_eval_platform/
├── openspec/                 # OpenSpec 设计内容（Architect 维护）
│   ├── changes/              # 进行中的变更（每个 change 一个目录）
│   └── specs/                # 已批准的规范
├── docs/
│   ├── product/              # PRD（Product 维护）
│   ├── architecture/         # 架构文档（Architect 维护）
│   └── process/              # 本设计文档及流程说明
├── src/                      # 平台源码（技术栈待定，第一个 design 决策）
├── tests/
│   ├── unit/
│   └── e2e/                  # QA 维护的 Playwright 用例
├── .github/
│   └── workflows/ci.yml      # CI 门禁：lint + 单测 + build
└── bots/                     # 7 个 bot 的 SOUL 与 settings 存档（便于复现/审计）
    ├── coordinator/
    ├── product/
    ├── architect/
    ├── developer/
    ├── qa/
    ├── reviewer/
    └── release/
```

## 6. GitHub 侧配置

- **标签**：`idea` `design` `ready` `building` `check` `approved` `parked` `size:chore` `size:small` `size:large`
- **分支保护（main）**：必须 PR、CI 绿、至少 1 个 review（Reviewer bot）。
- **Project board**：Backlog / Design / Ready / Building / Check / Done / Released。
- **CI**：`.github/workflows/ci.yml`，lint + 单测 + build，作为 check 的自动部分。

## 7. 实施步骤

1. ⬜ owner 批准本设计（design:ok）
2. ⬜ 初始化仓库结构 + 标签 + 分支保护 + CI 骨架
3. ⬜ 创建 7 个 Orca bot，写入各自 SOUL（存档进 `bots/`）
4. ⬜ 配置调度自动化（先手动触发跑通，稳定后接定时轮询）
5. ⬜ 用第一个真实需求（平台技术栈与核心功能定义）走通全流程

## 8. 开放问题（留给第一个 design 决策）

- 平台技术栈（语言/框架/数据库）
- 部署目标（本地 / 服务器 / 云）
- agent_eval_platform 的核心评测对象与指标定义（Product 首个 PRD 的主题）
