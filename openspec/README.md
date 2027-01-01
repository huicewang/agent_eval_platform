# OpenSpec

本目录由 Architect bot 维护，存放平台的 OpenSpec 设计内容，是研发流程中「design → ready」阶段的核心载体。

## 目录结构

- `changes/` — **进行中的变更**。每个 change 一个独立目录，包含提案、设计与任务清单，随 issue/PR 的生命周期流转，经 owner 批准（`design:ok` 标签）后进入开发。
- `specs/` — **已批准的规范**。change 完成并合入后，其规范沉淀到此处，作为平台当前行为的权威描述。

## 流程约定

1. Product/Architect 在 `changes/` 下起草变更，随设计提交人工闸（`design:ok`）。
2. 批准后转 `ready`，Developer 按 change 实现。
3. 合并后由 Architect 将定稿规范归档至 `specs/`。

详见 [7-bot 团队设计文档](../docs/process/7bot-team-design-v1.md)。
