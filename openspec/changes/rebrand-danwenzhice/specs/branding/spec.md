# Spec Delta: branding

本 change 新增 `branding`（品牌展示）能力规范。

## ADDED Requirements

### Requirement: 品牌标识展示

前端所有展示品牌标识的位置（含 favicon）SHALL 使用但问智测 logo，SHALL NOT 展示 opik logo。

#### Scenario: 页面品牌 logo

- **WHEN** 用户打开平台任一展示品牌 logo 的页面
- **THEN** 展示的 logo 为但问智测 logo（源自 `logo-danwen.png`），而非 opik logo

#### Scenario: 浏览器 favicon

- **WHEN** 用户在浏览器中打开平台页面
- **THEN** 标签页 favicon 为但问智测 logo

#### Scenario: 构建产物不含旧品牌资源

- **WHEN** 前端完成构建
- **THEN** 构建产物中不存在 opik logo 资源或其引用

### Requirement: 产品名称展示

UI 可见的产品名称 SHALL 为「但问智测」。

#### Scenario: 页面内产品名称

- **WHEN** 用户查看任何展示产品名称的 UI 位置（如页头、登录页、关于信息）
- **THEN** 显示的产品名称为「但问智测」

#### Scenario: 浏览器标签页标题

- **WHEN** 用户打开平台页面
- **THEN** 浏览器标签页标题包含「但问智测」

### Requirement: 技术标识保持不变

品牌替换 SHALL NOT 改动代码标识符、包名、目录名、API 名称等技术标识。

#### Scenario: 技术标识不受品牌变更影响

- **WHEN** 品牌替换完成
- **THEN** 代码标识符、包名、目录名、API 名称与变更前一致

### Requirement: 前端可构建

品牌替换后前端 SHALL 能正常构建。

#### Scenario: 构建成功

- **WHEN** 执行前端构建命令
- **THEN** 构建成功完成，无因品牌替换引入的错误
