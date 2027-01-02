# Proposal: rebrand-danwenzhice

关联 issue：huicewang/agent_eval_platform#2

## 为什么（业务价值）

将平台从 opik 默认品牌切换为自有品牌「但问智测」，在对外演示与内部使用中建立统一的产品身份。这是平台对外交付的前置条件。

## 变更内容（范围）

仅品牌展示层变更：

1. **品牌标识**：前端所有展示品牌 logo 的位置（含 favicon）替换为但问智测 logo。源文件为本机 `C:\Users\65132\.orca\bots\cto\assets\logo-danwen.png`，需复制进仓库。
2. **产品名称**：UI 可见的产品名称文案改为「但问智测」，含浏览器标签页标题。

## 明确不做（范围外）

- 不改动代码标识符、包名、目录名、API 名称等技术标识，避免大规模重构。

## 影响面

- 前端静态资源（logo、favicon）与 UI 文案。
- 不涉及后端逻辑、API 契约、数据模型。

## 验收标准（来自 issue #2）

- [ ] 前端构建产物中不再出现 opik logo，替换为新 logo
- [ ] 浏览器标签页标题、favicon 为新品牌
- [ ] UI 可见的产品名称为「但问智测」
- [ ] 前端能正常构建

## 前置工作与依赖

- Architect 先盘点 logo / 产品名在前端代码中的所有出现位置，形成清单（见 tasks.md 任务 1）。
- 本机不运行/测试本项目（opik 依赖 Docker，本机没有也不装）：验证以前端构建通过为准；部署地址由 owner 后续提供，届时 QA 对该地址做 UI 验证（logo、favicon、标题、产品名）。

## Owner 决策（2027-01-02，design:ok 已批准）

1. Ollie 吉祥物：移除，品牌资产只保留但问智测
2. 文档与支持链接：改为指向 https://huice.chat
3. 集成示例 API URL：保留技术示例原样，不做改动
4. onboarding 插画：保留，仅替换含 logo 的部分
