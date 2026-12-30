import type { Copy } from './tools.ts'
type Project = [string, string, string, string, string, string]
const groups: [number,string,string,string,Project[]][] = [
 [0,'ai-engineering/agent-execution-and-harness','Coding agents','编程助手',[
 ['Aider','Aider-AI/aider','Edit a repository with a chat assistant.','通过对话修改代码库。','Ask for a small refactor and inspect the resulting commit.','请求小范围重构并检查提交。'],
 ['Continue','continuedev/continue','Connect an editor to a model.','将编辑器连接到模型。','Configure a local model and test completion on a sample file.','配置本地模型并测试代码补全。'],
 ['Cline','cline/cline','Delegate editor tasks to an agent.','将编辑任务交给智能体。','Review the proposed file changes before approving them.','批准前审查拟议的文件变更。'],
 ['OpenHands','OpenHands/OpenHands','Run coding tasks in a workspace.','在工作区运行编程任务。','Reproduce a failing test in an isolated checkout.','在隔离副本中复现失败测试。'],
 ['Goose','aaif-goose/goose','Automate local development tasks.','自动化本地开发任务。','Create a recipe that summarizes a test run.','编写汇总测试结果的工作流。'],
 ['OpenCode','anomalyco/opencode','Work with a terminal coding agent.','在终端中使用编程助手。','Ask for a dependency map before changing a module.','修改模块前生成依赖关系图。'],
 ['Roo Code','RooCodeInc/Roo-Code','Separate planning and implementation modes.','区分规划和实施模式。','Draft acceptance criteria before switching to code mode.','切换到编码模式前拟定验收标准。'],
 ['Tabby','TabbyML/tabby','Host code completion internally.','内部部署代码补全服务。','Measure completion latency on a representative repository.','在代表性代码库中测量补全延迟。']
 ]],
 [1,'architecture/solution-design','Interface design','界面设计',[
 ['Tailwind CSS','tailwindlabs/tailwindcss','Build responsive layouts with utility classes.','用工具类构建响应式布局。','Test a form at phone and desktop widths.','在手机和桌面宽度下测试表单。'],
 ['Material UI','mui/material-ui','Build React forms and navigation.','构建 React 表单和导航。','Apply a shared theme to an account settings page.','为账户设置页应用统一主题。'],
 ['Ant Design','ant-design/ant-design','Build enterprise data screens.','搭建企业数据界面。','Prototype a table with sorting and validation.','制作带排序和校验的表格。'],
 ['Headless UI','tailwindlabs/headlessui','Add accessible unstyled controls.','添加无预设样式的无障碍控件。','Check keyboard navigation in a listbox.','检查列表框的键盘导航。'],
 ['Storybook','storybookjs/storybook','Document component states.','记录组件状态。','Create stories for loading, error and empty states.','展示加载、错误和空状态。'],
 ['Framer Motion','motiondivision/motion','Animate interface transitions.','制作界面过渡动画。','Test an expanding panel with reduced motion enabled.','启用减少动态效果后测试展开面板。'],
 ['Lucide','lucide-icons/lucide','Use consistent interface icons.','使用统一的界面图标。','Label icon-only buttons for screen readers.','为纯图标按钮添加屏幕阅读器标签。'],
 ['React Aria','adobe/react-spectrum','Implement accessible interactions.','实现无障碍交互。','Test a date picker with keyboard and touch input.','用键盘和触屏测试日期选择器。'],
 ['TanStack Table','TanStack/table','Build custom data grids.','构建自定义数据表格。','Connect server pagination to sorting controls.','将服务端分页与排序控件连接。'],
 ['React Hook Form','react-hook-form/react-hook-form','Manage form state and validation.','管理表单状态和校验。','Map server errors to the relevant fields.','将服务端错误映射到对应字段。'],
 ['Zod','colinhacks/zod','Validate typed input at runtime.','在运行时校验输入类型。','Parse form payloads before sending them to an API.','调用 API 前校验表单数据。']
 ]],
 [2,'architecture/solution-design','Web development','Web 开发',[
 ['Astro','withastro/astro','Publish static content with interactive islands.','发布带交互组件的静态内容。','Hydrate only the search widget on a documentation page.','仅在文档页激活搜索组件。'],
 ['Next.js','vercel/next.js','Build full-stack React applications.','构建全栈 React 应用。','Keep data loading on the server and test cache invalidation.','在服务端加载数据并测试缓存失效。'],
 ['Vite','vitejs/vite','Develop and bundle frontend projects.','开发并打包前端项目。','Compare production bundle sizes before adding a dependency.','新增依赖前比较生产包体积。'],
 ['React','react/react','Build stateful interfaces.','构建有状态的界面。','Extract a reusable filter and test empty results.','提取可复用筛选器并测试空结果。'],
 ['Vue','vuejs/core','Build reactive user interfaces.','开发响应式用户界面。','Move shared filter logic into a composable.','将共享筛选逻辑提取为组合函数。'],
 ['Svelte','sveltejs/svelte','Compile interactive components.','编译交互组件。','Build a small dashboard and inspect its output size.','搭建小型仪表盘并检查产物大小。'],
 ['D3','d3/d3','Create bespoke data visualizations.','制作定制数据可视化。','Map latency distributions to a histogram.','将延迟分布绘制为直方图。'],
 ['Chart.js','chartjs/Chart.js','Render standard charts.','绘制常用图表。','Pair a trend chart with an accessible data table.','为趋势图配备无障碍数据表。'],
 ['Excalidraw','excalidraw/excalidraw','Sketch architecture with stakeholders.','与利益相关者绘制架构草图。','Mark service boundaries during a design review.','在设计评审中标注服务边界。'],
 ['PlantUML','plantuml/plantuml','Generate diagrams from text.','通过文本生成图表。','Version a sequence diagram alongside the API contract.','将时序图与 API 契约一起纳入版本管理。'],
 ['Docusaurus','meta/docusaurus','Publish versioned documentation.','发布多版本文档。','Keep migration notes alongside the previous release.','在旧版文档旁保留迁移说明。']
 ]],
 [3,'delivery/devops-automated-testing-and-ci','Test automation','测试自动化',[
 ['Vitest','vitest-dev/vitest','Run unit tests in Vite projects.','运行 Vite 项目的单元测试。','Test a parser against malformed input.','用错误输入测试解析器。'],
 ['Jest','jestjs/jest','Test JavaScript modules.','测试 JavaScript 模块。','Mock a network failure and verify retry behavior.','模拟网络故障并验证重试行为。'],
 ['pytest','pytest-dev/pytest','Test Python applications.','测试 Python 应用。','Use fixtures to isolate database state.','用测试夹具隔离数据库状态。'],
 ['Testing Library','testing-library/react-testing-library','Exercise React components through user actions.','通过用户操作测试 React 组件。','Find a submit button by its accessible name.','通过无障碍名称定位提交按钮。'],
 ['MSW','mswjs/msw','Mock HTTP responses during development.','开发期间模拟 HTTP 响应。','Simulate a timeout and check the recovery screen.','模拟超时并检查恢复界面。'],
 ['k6','grafana/k6','Measure service performance under load.','测量服务负载下的性能。','Set a latency threshold for a staging endpoint.','为预发布接口设置延迟阈值。'],
 ['Lighthouse','GoogleChrome/lighthouse','Audit web performance and accessibility.','审查网页性能与无障碍性。','Compare reports before and after optimizing images.','比较图片优化前后的报告。'],
 ['ESLint','eslint/eslint','Detect JavaScript code issues.','检测 JavaScript 代码问题。','Run lint checks on pull requests.','在拉取请求中运行静态检查。'],
 ['Prettier','prettier/prettier','Standardize code formatting.','统一代码格式。','Check formatting in CI using the shared configuration.','在 CI 中使用共享配置检查格式。'],
 ['Ruff','astral-sh/ruff','Lint and format Python code.','检查并格式化 Python 代码。','Enable unused import checks for a new package.','为新包启用未使用导入检查。'],
 ['Testcontainers','testcontainers/testcontainers-java','Test against disposable services.','使用临时服务执行测试。','Run a migration against a temporary PostgreSQL instance.','在临时 PostgreSQL 实例上运行迁移。']
 ]],

 [4,'ai-engineering/agent-protocols-and-state','Tool integration','工具集成',[
 ['MCP Python SDK','modelcontextprotocol/python-sdk','Expose Python functions through MCP.','通过 MCP 提供 Python 函数。','Wrap a read-only inventory lookup and validate inputs.','封装只读库存查询并校验输入。'],
 ['MCP TypeScript SDK','modelcontextprotocol/typescript-sdk','Build MCP clients and servers in TypeScript.','用 TypeScript 构建 MCP 客户端和服务端。','Test a tool schema with an example request.','用示例请求测试工具结构。'],
 ['MCP Inspector','modelcontextprotocol/inspector','Inspect MCP interactions.','检查 MCP 交互。','Connect to a local server and inspect its tool list.','连接本地服务并检查工具列表。'],
 ['FastMCP','PrefectHQ/fastmcp','Build Python MCP services.','构建 Python MCP 服务。','Expose a sample resource and verify access boundaries.','提供示例资源并验证访问边界。'],
 ['MCP Go SDK','modelcontextprotocol/go-sdk','Integrate Go services with MCP.','将 Go 服务与 MCP 集成。','Test cancellation on a slow tool call.','测试慢速工具调用的取消机制。']
 ]],
 [5,'ai-engineering/agent-execution-and-harness','Agent systems','智能体系统',[
 ['LangGraph','langchain-ai/langgraph','Coordinate stateful agent workflows.','协调有状态的智能体工作流。','Pause before approval and resume from a checkpoint.','在审批前暂停并从检查点恢复。'],
 ['LangChain','langchain-ai/langchain','Compose model and retrieval steps.','组合模型与检索步骤。','Test a retrieval chain against known answers.','用已知答案测试检索链。'],
 ['LlamaIndex','run-llama/llama_index','Index documents for retrieval.','为文档建立检索索引。','Compare retrieval results across chunk sizes.','比较不同分块大小的检索效果。'],
 ['Microsoft Agent Framework','microsoft/agent-framework','Coordinate agents in Python and .NET.','在 Python 和 .NET 中协调智能体。','Prototype a handoff and verify SDK compatibility.','制作交接原型并验证 SDK 兼容性。'],
 ['AutoGen','microsoft/autogen','Study multi-agent conversations.','研究多智能体对话。','Set a turn limit on a reviewer conversation.','为评审对话设置轮次上限。'],
 ['CrewAI','crewAIInc/crewAI','Assign tasks to role-based agents.','向不同角色的智能体分配任务。','Define separate research and review responsibilities.','分别定义研究和评审职责。'],
 ['OpenAI Agents SDK','openai/openai-agents-python','Build agent handoffs and tool calls.','构建智能体交接与工具调用。','Trace a handoff with a mock customer request.','用模拟客户请求跟踪交接。'],
 ['Pydantic AI','pydantic/pydantic-ai','Validate structured agent outputs.','校验智能体结构化输出。','Reject responses missing required fields.','拒绝缺少必填字段的响应。'],
 ['Semantic Kernel','microsoft/semantic-kernel','Connect model calls to application functions.','将模型调用连接到应用函数。','Register a read-only plugin and test invalid inputs.','注册只读插件并测试无效输入。'],
 ['Temporal Python SDK','temporalio/sdk-python','Recover long-running business workflows.','恢复长期运行的业务流程。','Restart a worker and check that writes remain idempotent.','重启工作进程并检查写入幂等性。'],
 ['Ollama','ollama/ollama','Run models locally for prototypes.','本地运行模型以制作原型。','Measure memory use on a representative prompt.','用代表性提示词测量内存占用。'],
 ['vLLM','vllm-project/vllm','Serve models for concurrent requests.','为并发请求提供模型服务。','Benchmark batching with representative request lengths.','用典型请求长度测试批处理性能。']
 ]],
 [6,'data-systems/observability-monitoring','Monitoring','监控',[
 ['Langfuse','langfuse/langfuse','Trace model calls and evaluate outputs.','跟踪模型调用并评估输出。','Redact sensitive fields before recording traces.','记录追踪数据前对敏感字段脱敏。'],
 ['Promptfoo','promptfoo/promptfoo','Compare prompt changes in CI.','在 CI 中比较提示词变更。','Run regression cases before switching models.','切换模型前运行回归用例。'],
 ['Phoenix','Arize-ai/phoenix','Inspect retrieval and model traces.','检查检索和模型追踪。','Trace a wrong answer back to its retrieved context.','追溯错误答案对应的检索上下文。'],
 ['OpenTelemetry','open-telemetry/opentelemetry-python','Instrument Python services.','为 Python 服务添加观测埋点。','Propagate a trace ID across service calls.','在服务调用间传递追踪 ID。'],
 ['Prometheus','prometheus/prometheus','Collect and query service metrics.','采集和查询服务指标。','Track request errors by service over five minutes.','按服务跟踪五分钟内的请求错误。'],
 ['Loki','grafana/loki','Query application logs by labels.','按标签查询应用日志。','Filter deployment errors by service and environment.','按服务和环境筛选部署错误。'],
 ['Tempo','grafana/tempo','Store distributed traces.','存储分布式追踪数据。','Follow a slow request across service boundaries.','跨服务跟踪慢请求。'],
 ['Sentry','getsentry/sentry','Track application failures.','跟踪应用故障。','Associate an exception with its release version.','将异常与发布版本关联。'],
 ['Alertmanager','prometheus/alertmanager','Route and group alerts.','路由并合并告警。','Group repeated alerts for a single incident.','合并同一事件的重复告警。'],
 ['Uptime Kuma','louislam/uptime-kuma','Monitor endpoint availability.','监控接口可用性。','Check a public health endpoint and test notification delivery.','检查健康接口并测试通知投递。']
 ]],
 [7,'delivery/devops-low-risk-release-patterns','Delivery','发布',[
 ['Docker Compose','docker/compose','Run multi-service development environments.','运行多服务开发环境。','Start the app and database with health checks.','启动应用和数据库并配置健康检查。'],
 ['Kubernetes','kubernetes/kubernetes','Manage container workloads.','管理容器工作负载。','Test readiness checks during a rolling update.','滚动更新期间测试就绪检查。'],
 ['Helm','helm/helm','Package Kubernetes deployments.','打包 Kubernetes 部署配置。','Render staging manifests before releasing a chart.','发布前渲染预发布环境清单。'],
 ['OpenTofu','opentofu/opentofu','Manage infrastructure as code.','以代码管理基础设施。','Review the plan for unintended replacements.','审查计划中意外的资源替换。'],
 ['Ansible','ansible/ansible','Automate environment configuration.','自动化环境配置。','Check that a second run makes no changes.','检查再次运行是否产生变更。'],
 ['Flux','fluxcd/flux2','Reconcile cluster state from Git.','根据 Git 同步集群状态。','Test rollback by reverting a staging change.','通过撤销预发布变更测试回滚。'],
 ['Argo Rollouts','argoproj/argo-rollouts','Control progressive releases.','控制渐进式发布。','Pause a canary when error rates exceed a threshold.','错误率超标时暂停灰度发布。'],
 ['Pulumi','pulumi/pulumi','Define infrastructure in application languages.','用应用编程语言定义基础设施。','Preview changes for a separate test stack.','预览独立测试环境的变更。'],
 ['Caddy','caddyserver/caddy','Serve sites and proxy requests.','提供网站服务并代理请求。','Route a staging hostname to the application.','将预发布域名路由至应用。'],
 ['Traefik','traefik/traefik','Route traffic to container services.','将流量路由到容器服务。','Check routing rules for two test services.','检查两个测试服务的路由规则。']
 ]],
 [8,'data-systems/api-design-patterns','Backend & data','后端与数据',[
 ['FastAPI','fastapi/fastapi','Build typed Python APIs.','构建带类型的 Python API。','Test validation errors against the generated schema.','根据生成的结构测试校验错误。'],
 ['NestJS','nestjs/nest','Structure TypeScript services.','组织 TypeScript 服务。','Separate the controller from business logic.','分离控制器与业务逻辑。'],
 ['Express','expressjs/express','Build lightweight HTTP services.','构建轻量级 HTTP 服务。','Add centralized error handling to a sample route.','为示例路由增加集中错误处理。'],
 ['PostgreSQL','postgres/postgres','Store relational business data.','存储关系型业务数据。','Inspect a query plan before adding an index.','添加索引前检查查询计划。'],
 ['Redis','redis/redis','Cache frequently accessed data.','缓存高频访问数据。','Test expiration and cache invalidation on writes.','测试过期和写入时的缓存失效。'],
 ['Prisma','prisma/orm','Manage typed database access.','管理类型化数据库访问。','Review generated migration SQL before applying it.','执行前审查生成的迁移 SQL。'],
 ['DuckDB','duckdb/duckdb','Analyze local analytical datasets.','分析本地数据集。','Query a Parquet sample before building a pipeline.','构建管道前查询 Parquet 样本。'],
 ['Apache Kafka','apache/kafka','Stream events between services.','在服务间传输事件流。','Replay a test event and check duplicate handling.','重放测试事件并检查重复处理。'],
 ['Apache Airflow','apache/airflow','Schedule data pipelines.','调度数据管道。','Backfill a missing partition in a test environment.','在测试环境补齐缺失分区。'],
 ['dbt Core','dbt-labs/dbt','Transform and test warehouse data.','转换和测试数据仓库数据。','Add uniqueness tests to a customer model.','为客户模型添加唯一性测试。']
 ]]
]

export const projectTools = groups.flatMap(([category,lesson,en,zh,projects]) =>
 projects.map(([name,repo,description,descriptionZh,guide,guideZh]) => ({
  name,repo,category,lesson,level:'Recommended',stage:[en,zh] satisfies Copy,
  description:[description,descriptionZh] satisfies Copy,guide:[guide,guideZh] satisfies Copy
 })))
