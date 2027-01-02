# Virganol 0.0.1 开发路线图

## 版本主线

0.0.1 聚焦 LLM Provider 配置接入。三条主线共享 `ProviderError` 错误体系和 `store` 持久化层。

1. **生命周期** — 启动或手动刷新时读取配置，并发检查健康状态并向前端推送事件。
2. **配置管理** — 支持连接、重置与模型更新（`connect`、`reset`、`update_models`）。
3. **可靠性与可观测性** — 统一错误分类、结构化日志和执行追踪。

## 已完成阶段

- [x] **Phase 1–4** 完成后端生命周期建模、前端事件处理、状态管理和供应商卡片交互的基础实现。
- [x] **Phase 5** 完成 CRUD 链路重构，审查前端交互、持久化、并发、回滚与边界契约。

## 当前功能 · Spirit（`feat/spirit`）

下一步从 `LLMProviders` 入手，逐层审查供应商设置组件及其依赖的 Store 和 Hooks。生命周期事件绑定生成与端到端验证仍待完成。

## Phase 6 可靠性架构与全局收尾（进行中）

### 6.1 RDD 可靠性架构

- [x] 完成 `ProviderError`、`ProviderErrorCode` 和 `ProviderAppError` 分层，统一 CRUD、健康检查与生命周期错误分类，明确 Rust 侧事件载荷、快照与跳过检查的契约。
- [x] Provider 存储锁已迁至 `parking_lot::Mutex`。生命周期检查使用独立的异步锁，重叠请求跳过执行并以各自的 `run_id` 记录日志。
- [ ] 评估同一 Provider 的连接、重置和模型更新是否需要串行执行，明确不同 Provider 之间的存储锁粒度。
- [ ] 排查异步路径中的同步持久化操作，明确需要通过 `tokio::task::spawn_blocking` 隔离的调用。
- [ ] 将 HTTP 客户端构建失败纳入健康检查错误路径，移除初始化时的 `expect`。
- [ ] 将 `ProviderKeyTransaction` 封装在 store 内，由组合持久化服务负责配置和密钥写入及失败补偿。
- [ ] 审计前端对去敏密钥元数据的使用、支持的 Provider 范围和 Tauri 命令暴露面。

### 6.2 Provider 可观测性

- [x] Rust/Tauri 可观测性 v1 已合入 `feat/spirit`（#39）。Provider 与 Settings 已接入上下文传播、错误归因和结构化日志，支持追踪并发健康检查与补偿操作。
- [x] 已验证 Console 的 `RUST_LOG` 过滤。JSONL 采用有界非阻塞写入，每日轮转，启动时清理超过 14 天的文件。日志初始化失败会阻止应用启动。

**已知限制** — 正常退出仍可能丢失尚未写出的 JSONL 尾部日志。

- [ ] 记录日志门面、事件与 span、订阅与输出、过滤、字段稳定性和生命周期契约。
- [ ] 明确前端开发环境的 Console 输出与生产环境上报策略。
- [ ] 核查 Provider 失败日志能否关联 `run_id` 和 `trigger`，评估是否需要显式字段或独立过滤。
- [ ] 实现 Tauri 退出时的 JSONL 限时冲刷，补齐日志容量限制与运行期清理。
- [ ] 对齐前端日志消费后，实机验证成功、失败、并发、过滤、轮转、写入失败及退出场景的日志关联与持久化，补充自动回归测试。
- [ ] 接入 Go Sidecar 的 stdout/stderr，统一日志来源字段与跨进程关联。
- [ ] 对 Console 输出中的控制字符进行转义（低优先级，不阻塞 MVP）。

### 6.3 Provider 状态与 Spirit 交互

- [x] 完成 `SpiritPanel` 外层容器审查，背景与虚线边框通过 `botColorTokens` 引用 Bosquet 主题色。
- [ ] 从 `LLMProviders` 的布局与样式开始，依次审查供应商标题、列表和卡片的职责与交互。
- [ ] 审查 Provider Store 与 Hooks 的状态转换和命令结果处理，明确 `useProviderCollectionStore` 如何处理非法状态转换。
- [ ] 将 `useProviderModelUpdate` 的局部并发控制与 Store 的 `isPending` 对齐。
- [ ] 单独审查 `SpiritView` 的职责与交互。
- [ ] 补齐 URL 格式和必填项校验，提供字段级错误提示。
- [ ] 根据生成的 `ProviderAppError` 与 `ProviderErrorCode` 选择行内反馈或 Toast。
- [ ] 明确请求取消与组件卸载后的结果处理，评估 `AbortController` 的适用范围。

### 6.4 测试与发布验证

- [x] CRUD 已完成真实后端与前端 Hook 验证。
- [ ] 在桌面端重新加载应用，验证已保存且可连接的 Provider 能否恢复连接指示和已启用的模型列表。
- [ ] 验证生命周期启动、手动刷新、重叠请求与失败事件的端到端行为。
- [ ] 为 Provider 命令和事件补齐自动化回归，覆盖成功、失败、错误传播与序列化。
- [ ] 补齐 0.0.1 单元测试。
- [ ] 正式发布前清理占位标题和图标。
- [ ] 明确支持的 OS/WebView 版本，验证 Windows、Linux、较旧 WebView 和签名打包。当前原生打包验证仅覆盖 macOS arm64 debug。
- [ ] 首次发布前明确应用标识符（`com.virganol.app` → `com.virganol`）与密钥命名空间（`com.virganol.app.provider` → `com.virganol.provider`）变更后的配置和密钥迁移或重置策略。已有开发安装暂不要求自动迁移。

### 6.5 前端壳层与样式

- [x] 完成 `MainLayout`、`WindowHeader`、Dock、`ModuleStage` 与 `SettingsModal` 的壳层审查，统一状态订阅、快捷键分发和平台适配。当前由侧栏标识所在模块，聊天界面落地时再评估顶栏信息区。
- [x] 壳层已采用 StyleX，开发期保留 `runtimeInjection`。色板值支持热更新，修改 `defineVars` 映射仍需重新加载。
- [x] 共享组件及工具已归入 `features/shared`，壳层已启用单向依赖检查。
- [ ] 复核设置弹窗的紧凑布局与私有 Hook。
- [ ] 补验 macOS 进出全屏时的窗口按钮让位，确认退出时的短暂重叠是否需要 Rust 提前通知前端。
- [ ] 以 StyleX 逐步统一组件、布局、色板、设计令牌与主题，尽可能用 TypeScript 编写样式，逐步移除 Tailwind CSS。仅在必要场景保留手写 CSS，迁移后根据剩余 CSS 的规模和维护需求决定是否保留 Stylelint。
  - [ ] 根据 CSS 向 TypeScript 的迁移进度，再评估是否将 `styles` 纳入 `moduleDirs` 并调整公共入口规则。
- [ ] 从 `features/` 公共入口审查依赖，扩展 `eslint-plugin-boundaries` 检查，明确相对路径和 `@/` 别名的使用范围。
- [ ] 清理 bot 域内别名与跨目录深层导入，确认启动 Hook 是否继续挂载在 `App`。

### 6.6 工程与质量门禁

- [x] 已清理废弃原型。CI 已拆分 Go、Rust、UI 并行任务并启用 Rust 缓存。
- [x] Rstack `rs fmt` 已覆盖壳层组件与 bot API。Rslint 已启用 TypeScript 推荐规则、`explicit-module-boundary-types`、部分导入与 Hooks 规则、`index.ts` 语法检查及 StyleX 规则。
- [ ] 优先由 Rslint 执行检查。逐条验证规则兼容性，确认检查范围、诊断结果和自动修复行为等价后，停用 ESLint 中的对应规则。尚未验证或无法等价覆盖的规则继续由 ESLint 执行。
  - [ ] 评估剩余 `no-restricted-syntax` 和 `react-hooks/exhaustive-deps` 规则迁移，复核 `ban-ts-comment` 的诊断文案差异。
  - [ ] 复验 Rslint 与 ESLint 对 `no-unsafe-function-type` 和 `no-wrapper-object-types` 的诊断是否等价。
  - 升级 TypeScript 7 前需确认 typescript-eslint 的兼容性。
- [ ] 整理开发文档。
- [x] 已人工校验 Rust 的 `commands`、`core/shared`、`core/bot` 以及 Comments 的 `core`、`cli`、`node` crate，后者已纳入注释检查。
- [x] Rust Comments 已建立 CLI/NAPI 一致性校验、仓库审计与基准测试，重导出可见性检查已接入测试入口。
- [ ] 核实 Core 中尚未人工校验的模块范围，再复核其文档注释、实现顺序与可见性。

### 6.7 前后端契约生成

- [x] 已通过 Tauri Specta 生成并提交 `bindings.ts`，CRUD 已使用生成的命令与结果类型。生成文件不参与 ESLint 和 Rslint 检查，发布构建不含导出逻辑。
- [x] 已生成启动检查与手动刷新命令绑定，前端已接入命令结果处理。
- [x] 前端生命周期事件处理器已按 Rust 载荷结构读取嵌套的 `status` 和 `error` 字段。
- [ ] 生成生命周期事件名与载荷类型，替换监听器中的手写常量和类型，保留 `run_id`、调度与并发语义。
- [ ] 明确前端未收到开始事件时，如何根据 `run_id` 判断失败事件属于哪次检查。
- [ ] 让命令注册与契约导出共用一份命令清单，取代独立的 `generate_handler!` 列表。

## 0.0.1 后续功能与工程计划

以下工作在 0.0.1 内另行安排，不作为 `feat/spirit` 的验收条件。

### 外观与窗口

- [ ] 在设置「外观」中规划 Pine 暗色主题与主题切换，评估语义角色契约与 `createTheme`。
- [ ] 评估按平台精简窗口状态查询，macOS 仅查询全屏状态，Windows 仅查询最大化状态。

### Rust 工程治理

- [ ] 补齐 Rust Comments 测试样本，完成样本与仓库审计的基准测试和跨平台验证，确定生产适配器。
- [ ] 完成 Outer Line Doc、Inner Doc 与 Explanatory Comments 的源码审计、规则实现与文档定稿。
- [ ] 将可见性检查扩展至模块项和关联项，补齐 `syn` 结构检查、测试、仓库审计与文档。

### 测试框架与 CI

- [ ] 建立分层测试框架，将 `pnpm test` 收敛为自动化测试入口。
- [ ] 用 `pnpm verify` 接替当前 `pnpm test` 的综合验证职责，依次执行 `pnpm format:check`、`pnpm lint`、`pnpm test`。静态检查阶段包含类型检查，CI 同步采用这三个阶段。

### 日志持久化

- [ ] 评估 SQLite 日志存储方案，明确写入、保留与清理策略。

## 首版发布后

- 按需完善 [TypeScript 代码规范](rules/typescript-code-style.md) 中的 JSDoc、文件路径头和行内注释细则，明确扫描范围（包含配置文件，排除 HTML/JSON）。
- 在 `dev/scripts/ts/comments/` 建立基于 comment-parser 的注释检查器，接入 `dev/scripts/ts/test.mjs`。仅含中文的文档注释先报告，再逐步纳入强制检查。
- 在 Windows 11 上评估自绘最大化按钮是否值得接入系统贴靠布局（Snap Layouts）。
