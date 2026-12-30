import type { Copy } from './tools.ts'
type Tool = [string,string,string,string]
type Group = [number,string,string,string,string,string,Tool[]]
const groups: Group[] = [
 [0,'data-systems/platform-tooling','Developer workflow','开发流程','Try it in a disposable checkout and document the commands your team needs.','在临时副本中试用并记录团队所需命令。',[
 ['Git','git/git','Track changes and review history.','跟踪变更并审查历史。'],
 ['GitHub CLI','cli/cli','Manage pull requests from the terminal.','在终端管理拉取请求。'],
 ['Lazygit','jesseduffield/lazygit','Stage and inspect changes interactively.','交互式暂存和检查变更。'],
 ['delta','dandavison/delta','Read syntax-highlighted diffs.','阅读带语法高亮的差异。'],
 ['ripgrep','BurntSushi/ripgrep','Find references across a codebase.','在代码库中查找引用。'],
 ['fd','sharkdp/fd','Locate files by name and extension.','按名称和扩展名定位文件。'],
 ['fzf','junegunn/fzf','Select files using fuzzy matching.','通过模糊匹配选择文件。'],
 ['bat','sharkdp/bat','Inspect source files with line numbers.','带行号查看源文件。'],
 ['jq','jqlang/jq','Extract fields from JSON responses.','提取 JSON 响应字段。'],
 ['yq','mikefarah/yq','Transform YAML configuration.','转换 YAML 配置。']
 ]],
 [0,'ai-engineering/agent-execution-and-harness','Agent workflows','智能体工作流','Use a small sample repository and inspect proposed edits before applying them.','使用小型示例仓库，应用前检查拟议修改。',[
 ['Claude Code','anthropics/claude-code','Delegate code changes in a terminal.','在终端委派代码修改。'],
 ['Codex','openai/codex','Run coding tasks with a CLI agent.','用命令行智能体执行编程任务。'],
 ['Gemini CLI','google-gemini/gemini-cli','Explore a project through natural-language queries.','通过自然语言查询探索项目。'],
 ['SWE-agent','SWE-agent/SWE-agent','Investigate issue resolution workflows.','研究问题修复流程。'],
 ['Open Interpreter','openinterpreter/openinterpreter','Prototype local code execution workflows.','制作本地代码执行流程原型。'],
 ['GPT Pilot','Pythagora-io/gpt-pilot','Explore agent-led application development.','探索智能体驱动的应用开发。'],
 ['Smol Developer','smol-ai/developer','Experiment with specification-driven scaffolding.','试验基于规格的项目脚手架。'],
 ['GPT Engineer','AntonOsika/gpt-engineer','Generate a project from a specification.','探索上下文感知的代码编辑。'],
 ['RepoMix','yamadashy/repomix','Package selected source files for model context.','将选定源文件打包为模型上下文。'],
 ['Gitingest','coderamp-labs/gitingest','Create text summaries of project trees.','为项目目录树生成文本摘要。']
 ]],
 [1,'architecture/solution-design','Design systems','设计系统','Build a sample form and check focus order, contrast and screen-reader labels.','构建示例表单并检查焦点顺序、对比度和屏幕阅读器标签。',[
 ['Bootstrap','twbs/bootstrap','Build responsive grids and common controls.','构建响应式网格和常用控件。'],
 ['Bulma','jgthms/bulma','Style layouts with CSS classes.','用 CSS 类设置布局样式。'],
 ['Mantine','mantinedev/mantine','Compose React controls and hooks.','组合 React 控件和钩子。'],
 ['Fluent UI','microsoft/fluentui','Design Microsoft-style enterprise interfaces.','设计微软风格的企业界面。'],
 ['Carbon','carbon-design-system/carbon','Apply IBM design patterns.','应用 IBM 设计模式。'],
 ['Vuetify','vuetifyjs/vuetify','Build Material interfaces for Vue.','为 Vue 创建 Material 界面。'],
 ['PrimeVue','primefaces/primevue','Add data-heavy Vue components.','添加用于复杂数据的 Vue 组件。'],
 ['Quasar','quasarframework/quasar','Build cross-platform Vue applications.','构建跨平台 Vue 应用。'],
 ['Element Plus','element-plus/element-plus','Build Vue dashboards with tables and forms.','用表格和表单构建 Vue 仪表盘。'],
 ['Naive UI','tusen-ai/naive-ui','Theme Vue 3 components.','定制 Vue 3 组件主题。']
 ]],
 [1,'architecture/solution-design','Interaction','交互设计','Prototype the interaction on a phone and verify keyboard behavior on desktop.','在手机上制作交互原型并验证桌面键盘操作。',[
 ['Floating UI','floating-ui/floating-ui','Position popovers near their triggers.','在触发控件附近定位浮层。'],
 ['Swiper','nolimits4web/swiper','Build touch-friendly carousels.','构建适合触控的轮播组件。'],
 ['SortableJS','SortableJS/Sortable','Reorder lists using drag and drop.','通过拖放重新排列列表。'],
 ['FullCalendar','fullcalendar/fullcalendar','Display schedules and appointments.','显示日程和预约。'],
 ['Tiptap','ueberdosis/tiptap','Build rich-text editors.','构建富文本编辑器。'],
 ['Lexical','meta/lexical','Create extensible editing experiences.','创建可扩展的编辑体验。'],
 ['CodeMirror','codemirror/dev','Embed a browser code editor.','嵌入浏览器代码编辑器。'],
 ['Monaco Editor','microsoft/monaco-editor','Add IDE-style editing to a web app.','为网页添加 IDE 风格编辑功能。'],
 ['React Flow','xyflow/xyflow','Build interactive node diagrams.','构建交互式节点图。'],
 ['Embla Carousel','davidjerleke/embla-carousel','Create custom scrolling galleries.','创建定制滚动图库。']
 ]],
 [2,'architecture/solution-design','Web frameworks','Web 框架','Build one representative page and compare load time and deployment requirements.','搭建代表性页面并比较加载时间和部署需求。',[
 ['Nuxt','nuxt/nuxt','Render Vue pages on the server.','在服务端渲染 Vue 页面。'],
 ['SvelteKit','sveltejs/kit','Add routing and server data to Svelte.','为 Svelte 添加路由和服务端数据。'],
 ['Angular','angular/angular','Structure large TypeScript applications.','组织大型 TypeScript 应用。'],
 ['Solid','solidjs/solid','Update interfaces with fine-grained reactivity.','通过细粒度响应更新界面。'],
 ['Preact','preactjs/preact','Build lightweight component interfaces.','构建轻量组件界面。'],
 ['Lit','lit/lit','Create interoperable web components.','创建可互操作的 Web 组件。'],
 ['Qwik','QwikDev/qwik','Explore resumable web applications.','探索可恢复执行的网页应用。'],
 ['Gatsby','gatsbyjs/gatsby','Generate content-driven React sites.','生成内容驱动的 React 网站。'],
 ['Jekyll','jekyll/jekyll','Compile templates into static sites.','将模板编译为静态网站。'],
 ['Hugo','gohugoio/hugo','Generate static documentation quickly.','快速生成静态文档。']
 ]],
 [2,'fde-thinking/knowledge-transfer','Technical communication','技术沟通','Publish a small example with source files and verify the output in a clean build.','发布带源文件的示例并在干净构建中验证输出。',[
 ['VitePress','vuejs/vitepress','Build Markdown documentation with Vue.','使用 Vue 构建 Markdown 文档。'],
 ['MkDocs','mkdocs/mkdocs','Publish Python project documentation.','发布 Python 项目文档。'],
 ['Sphinx','sphinx-doc/sphinx','Generate reference manuals from source.','从源码生成参考手册。'],
 ['Doxygen','doxygen/doxygen','Generate C++ API documentation.','生成 C++ API 文档。'],
 ['TypeDoc','TypeStrong/typedoc','Generate TypeScript reference pages.','生成 TypeScript 参考页面。'],
 ['Pandoc','jgm/pandoc','Convert documents across formats.','转换不同格式的文档。'],
 ['Marp','marp-team/marp-cli','Turn Markdown into slides.','将 Markdown 转换为幻灯片。'],
 ['Slidev','slidevjs/slidev','Create interactive technical presentations.','制作交互式技术演示。'],
 ['Graphviz','rossbar/graphviz','Lay out dependency graphs.','布局依赖关系图。'],
 ['D2','d2lang/d2','Describe architecture diagrams in text.','用文本描述架构图。']
 ]],
 [3,'delivery/devops-automated-testing-and-ci','Testing','测试', 'Add one failing regression case and run it in CI against a known fix.','添加失败的回归用例并在 CI 中验证已知修复。',[
 ['Selenium','SeleniumHQ/selenium','Automate browser interactions.','自动化浏览器交互。'],
 ['Puppeteer','puppeteer/puppeteer','Exercise browser flows from Node.js.','从 Node.js 执行浏览器流程。'],
 ['WebdriverIO','webdriverio/webdriverio','Test browser and mobile workflows.','测试浏览器和移动端流程。'],
 ['Appium','appium/appium','Automate native mobile apps.','自动化原生移动应用。'],
 ['Robot Framework','robotframework/robotframework','Write keyword-driven acceptance tests.','编写关键字驱动的验收测试。'],
 ['JUnit','junit-team/junit-framework','Test Java components.','测试 Java 组件。'],
 ['Mockito','mockito/mockito','Isolate Java dependencies in tests.','在测试中隔离 Java 依赖。'],
 ['Hypothesis','HypothesisWorks/hypothesis','Generate property-based Python tests.','生成基于属性的 Python 测试。'],
 ['Mocha','mochajs/mocha','Organize JavaScript test suites.','组织 JavaScript 测试套件。'],
 ['Chai','chaijs/chai','Express test assertions in JavaScript.','用 JavaScript 编写测试断言。']
 ]],
 [3,'delivery/devops-automated-testing-and-ci','Code quality','代码质量','Run checks on a sample change and document which failures should block merges.','对示例变更运行检查并记录需要阻止合并的问题。',[
 ['Biome','biomejs/biome','Format and lint JavaScript projects.','格式化并检查 JavaScript 项目。'],
 ['Stylelint','stylelint/stylelint','Enforce CSS conventions.','执行 CSS 规范检查。'],
 ['Black','psf/black','Format Python source consistently.','统一 Python 源码格式。'],
 ['mypy','python/mypy','Check Python type annotations.','检查 Python 类型注解。'],
 ['Pyright','microsoft/pyright','Analyze Python types in editors.','在编辑器中分析 Python 类型。'],
 ['ShellCheck','koalaman/shellcheck','Detect errors in shell scripts.','检测 Shell 脚本错误。'],
 ['Hadolint','hadolint/hadolint','Review Dockerfile conventions.','审查 Dockerfile 规范。'],
 ['pre-commit','pre-commit/pre-commit','Run checks before commits.','提交前执行检查。'],
 ['Commitlint','conventional-changelog/commitlint','Validate commit messages.','校验提交信息。'],
 ['Husky','typicode/husky','Manage Git hooks for Node projects.','管理 Node 项目的 Git 钩子。']
 ]],
 [4,'ai-engineering/agent-protocols-and-state','MCP integration','MCP 集成','Run a local read-only example and verify which tools and resources the client can access.','运行本地只读示例并验证客户端可访问的工具和资源。',[
 ['MCP Java SDK','modelcontextprotocol/java-sdk','Integrate Java applications with MCP.','将 Java 应用与 MCP 集成。'],
 ['MCP C# SDK','modelcontextprotocol/csharp-sdk','Build .NET tool servers.','构建 .NET 工具服务。'],
 ['MCP Rust SDK','modelcontextprotocol/rust-sdk','Build MCP applications in Rust.','用 Rust 构建 MCP 应用。'],
 ['MCP Kotlin SDK','modelcontextprotocol/kotlin-sdk','Add tool interfaces to Kotlin applications.','为 Kotlin 应用添加工具接口。'],
 ['MCP Swift SDK','modelcontextprotocol/swift-sdk','Connect Swift clients to MCP servers.','连接 Swift 客户端和 MCP 服务。'],
 ['MCP PHP SDK','modelcontextprotocol/php-sdk','Expose PHP services through MCP.','通过 MCP 提供 PHP 服务。'],
 ['MCP Ruby SDK','modelcontextprotocol/ruby-sdk','Build Ruby tool integrations.','构建 Ruby 工具集成。'],
 ['MCP Specification','modelcontextprotocol/modelcontextprotocol','Review protocol messages and compatibility.','审查协议消息和兼容性。'],
 ['MCP Registry','modelcontextprotocol/registry','Look up published server metadata.','查询已发布的服务元数据。'],
 ['MCP Adapter','langchain-ai/langchain-mcp-adapters','Connect MCP tools to LangChain.','将 MCP 工具连接到 LangChain。']
 ]],
 [5,'ai-engineering/model-deployment','Model serving','模型服务','Benchmark a representative request and record latency, memory use and output quality.','测试典型请求并记录延迟、内存使用和输出质量。',[
 ['llama.cpp','ggml-org/llama.cpp','Run local inference on commodity hardware.','在常见硬件上运行本地推理。'],
 ['Transformers','huggingface/transformers','Load pretrained models for experiments.','加载预训练模型进行实验。'],
 ['Text Generation Inference','huggingface/text-generation-inference','Serve text generation models.','提供文本生成模型服务。'],
 ['SGLang','sgl-project/sglang','Serve structured model workloads.','提供结构化模型工作负载服务。'],
 ['ONNX Runtime','microsoft/onnxruntime','Run portable model inference.','运行可移植模型推理。'],
 ['BentoML','bentoml/BentoML','Package inference services.','打包推理服务。'],
 ['KServe','kserve/kserve','Deploy models on Kubernetes.','在 Kubernetes 上部署模型。'],
 ['Ray','ray-project/ray','Distribute model workloads.','分布式执行模型任务。'],
 ['Triton','triton-inference-server/server','Serve models across frameworks.','跨框架提供模型服务。'],
 ['LiteLLM','BerriAI/litellm','Route requests to multiple model providers.','将请求路由到多个模型供应商。']
 ]],

 [5,'ai-engineering/search-index-and-evidence-design','Retrieval','检索','Index a small document set and measure recall against labeled queries.','索引小型文档集并用标注查询测量召回率。',[
 ['Qdrant','qdrant/qdrant','Filter vector search by metadata.','按元数据过滤向量搜索。'],
 ['Milvus','milvus-io/milvus','Scale similarity search.','扩展相似度搜索。'],
 ['Weaviate','weaviate/weaviate','Combine keyword and semantic retrieval.','结合关键词和语义检索。'],
 ['Chroma','chroma-core/chroma','Prototype embedding collections.','制作嵌入集合原型。'],
 ['FAISS','facebookresearch/faiss','Benchmark nearest-neighbor indexes.','测试近邻索引性能。'],
 ['pgvector','pgvector/pgvector','Store embeddings in PostgreSQL.','在 PostgreSQL 中存储嵌入。'],
 ['LanceDB','lancedb/lancedb','Query multimodal data.','查询多模态数据。'],
 ['Vespa','vespa-engine/vespa','Tune ranking features for search.','调整搜索排序特征。'],
 ['OpenSearch','opensearch-project/OpenSearch','Index searchable documents.','建立可搜索的文档索引。'],
 ['Meilisearch','meilisearch/meilisearch','Add typo-tolerant search.','添加容错搜索。']
 ]],
 [6,'delivery/devops-telemetry-analysis-and-reliability','Performance','性能', 'Capture a baseline in staging and compare it with the same workload after a change.','在预发布环境记录基线并使用相同负载比较变更后的结果。',[
 ['Locust','locustio/locust','Model user load in Python.','用 Python 模拟用户负载。'],
 ['JMeter','apache/jmeter','Exercise service throughput.','测试服务吞吐量。'],
 ['Artillery','artilleryio/artillery','Measure API latency under load.','测量负载下的 API 延迟。'],
 ['Gatling','gatling/gatling','Simulate concurrent journeys.','模拟并发用户流程。'],
 ['wrk','wg/wrk','Benchmark HTTP endpoints.','测试 HTTP 接口性能。'],
 ['hey','rakyll/hey','Measure HTTP response times.','测量 HTTP 响应时间。'],
 ['Vegeta','tsenart/vegeta','Test sustained request rates.','测试持续请求速率。'],
 ['Autocannon','mcollina/autocannon','Profile Node HTTP throughput.','分析 Node HTTP 吞吐量。'],
 ['py-spy','benfred/py-spy','Sample Python execution stacks.','采样 Python 执行栈。'],
 ['Scalene','plasma-umass/scalene','Profile Python CPU and memory.','分析 Python CPU 和内存。']
 ]],
 [6,'data-systems/observability-monitoring','Reliability','可靠性','Run a controlled test in staging and check that the resulting signal identifies the affected service.','在预发布环境执行受控测试并检查信号能否定位受影响服务。',[
 ['Zipkin','openzipkin/zipkin','Trace service dependencies.','追踪服务依赖。'],
 ['Fluent Bit','fluent/fluent-bit','Collect and route logs.','收集和路由日志。'],
 ['Vector','vectordotdev/vector','Transform telemetry streams.','转换遥测数据流。'],
 ['Fluentd','fluent/fluentd','Aggregate structured log events.','聚合结构化日志事件。'],
 ['Grafana Alloy','grafana/alloy','Collect metrics, logs and traces.','收集指标、日志和追踪数据。'],
 ['Thanos','thanos-io/thanos','Query long-term Prometheus metrics.','查询长期 Prometheus 指标。'],
 ['Mimir','grafana/mimir','Store metrics across tenants.','跨租户存储指标。'],
 ['SigNoz','SigNoz/signoz','Correlate application telemetry.','关联应用遥测数据。'],
 ['Skaffold','GoogleContainerTools/skaffold','Inspect local Kubernetes build loops.','检查本地 Kubernetes 构建流程。'],
 ['Pyroscope','grafana/pyroscope','Compare continuous profiles.','比较持续性能剖析结果。']
 ]],
 [7,'delivery/devops-reproducible-environments','Containers','容器','Rebuild the same service on a clean machine and compare the resulting configuration.','在干净机器上重建服务并比较配置。',[
 ['Podman','podman-container-tools/podman','Run containers locally.','在本地运行容器。'],
 ['Buildah','podman-container-tools/buildah','Create OCI images.','创建 OCI 镜像。'],
 ['BuildKit','moby/buildkit','Cache container build steps.','缓存容器构建步骤。'],
 ['containerd','containerd/containerd','Manage container runtime operations.','管理容器运行时操作。'],
 ['kind','kubernetes-sigs/kind','Run Kubernetes clusters in containers.','在容器中运行 Kubernetes 集群。'],
 ['Minikube','kubernetes/minikube','Prototype Kubernetes deployments locally.','在本地试验 Kubernetes 部署。'],
 ['k3s','k3s-io/k3s','Deploy lightweight Kubernetes clusters.','部署轻量 Kubernetes 集群。'],
 ['Kustomize','kubernetes-sigs/kustomize','Maintain environment-specific overlays.','维护不同环境的配置覆盖。'],
 ['Tilt','tilt-dev/tilt','Automate local service rebuilds.','自动化本地服务重建。'],
 ['Dev Containers','devcontainers/cli','Standardize development environments.','标准化开发环境。']
 ]],
 [7,'delivery/devops-automated-testing-and-ci','CI/CD','持续集成与交付','Run a test build and verify that a failed check prevents publishing the artifact.','运行测试构建并验证检查失败时阻止发布产物。',[
 ['Tekton','tektoncd/pipeline','Run cloud-native build pipelines.','运行云原生构建管道。'],
 ['Argo Workflows','argoproj/argo-workflows','Orchestrate container jobs.','编排容器任务。'],
 ['Dagger','dagger/dagger','Build portable CI pipelines.','构建可移植 CI 管道。'],
 ['Woodpecker','woodpecker-ci/woodpecker','Host automated build workflows.','托管自动化构建流程。'],
 ['CircleCI CLI','CircleCI-Public/circleci-cli','Validate CI configuration locally.','运行基于容器的 CI 任务。'],
 ['act','nektos/act','Test GitHub Actions locally.','在本地测试 GitHub Actions。'],
 ['GoReleaser','goreleaser/goreleaser','Package Go releases.','打包 Go 发布版本。'],
 ['semantic-release','semantic-release/semantic-release','Automate versioning and release notes.','自动化版本管理和发布说明。'],
 ['Changesets','changesets/changesets','Coordinate package releases.','协调软件包发布。'],
 ['Renovate','renovatebot/renovate','Schedule dependency updates.','安排依赖更新。']
 ]],
 [8,'data-systems/api-design-patterns','API development','API 开发','Define a sample request and verify both success and error responses against the contract.','定义示例请求并依据契约验证成功和错误响应。',[
 ['OpenAPI Generator','OpenAPITools/openapi-generator','Generate clients from API contracts.','根据 API 契约生成客户端。'],
 ['Swagger UI','swagger-api/swagger-ui','Explore OpenAPI operations.','探索 OpenAPI 操作。'],
 ['Redoc','Redocly/redoc','Publish API reference pages.','发布 API 参考页面。'],
 ['Bruno','usebruno/bruno','Version API request collections.','管理 API 请求集合版本。'],
 ['Hoppscotch','hoppscotch/hoppscotch','Exercise HTTP and GraphQL APIs.','测试 HTTP 和 GraphQL API。'],
 ['HTTPie','httpie/cli','Inspect HTTP responses from a terminal.','在终端查看 HTTP 响应。'],
 ['gRPC','grpc/grpc','Define service-to-service calls.','定义服务间调用。'],
 ['Protocol Buffers','protocolbuffers/protobuf','Serialize structured messages.','序列化结构化消息。'],
 ['GraphQL Yoga','graphql-hive/graphql-yoga','Build GraphQL endpoints.','构建 GraphQL 接口。'],
 ['tRPC','trpc/trpc','Share TypeScript API types.','共享 TypeScript API 类型。']
 ]],
 [8,'data-systems/data-engineering-fundamentals','Data pipelines','数据管道','Process a small sample twice and verify row counts and duplicate handling.','两次处理小型样本并验证行数和重复处理。',[
 ['Apache Spark','apache/spark','Process large datasets in parallel.','并行处理大型数据集。'],
 ['Apache Flink','apache/flink','Compute streaming aggregates.','计算流式聚合。'],
 ['Apache Beam','apache/beam','Define portable batch and streaming jobs.','定义可移植的批处理和流式任务。'],
 ['Dagster','dagster-io/dagster','Track data asset dependencies.','跟踪数据资产依赖。'],
 ['Prefect','PrefectHQ/prefect','Orchestrate Python data flows.','编排 Python 数据流。'],
 ['Airbyte','airbytehq/airbyte','Sync data between sources and warehouses.','在数据源和仓库之间同步数据。'],
 ['Debezium','debezium/debezium','Stream database changes.','流式传输数据库变更。'],
 ['Polars','pola-rs/polars','Transform columnar data.','转换列式数据。'],
 ['pandas','pandas-dev/pandas','Clean tabular datasets.','清洗表格数据。'],
 ['Great Expectations','fivetran/great_expectations','Validate data quality rules.','验证数据质量规则。']
 ]],
 [9,'delivery/devops-continuous-security-and-supply-chain','Supply chain','供应链', 'Run the check against a sample release and record findings for dependency review.','对示例发布执行检查并记录结果以便依赖审查。',[
 ['Trivy','aquasecurity/trivy','Check container images for known issues.','检查容器镜像中的已知问题。'],
 ['Grype','anchore/grype','Review dependency advisories.','审查依赖安全公告。'],
 ['Syft','anchore/syft','Generate software bills of materials.','生成软件物料清单。'],
 ['Cosign','sigstore/cosign','Sign and verify release artifacts.','签名并验证发布产物。'],
 ['SLSA Generator','slsa-framework/slsa-github-generator','Record build provenance.','记录构建来源。'],
 ['OSV Scanner','google/osv-scanner','Check dependencies against published advisories.','根据公开公告检查依赖。'],
 ['Dependency-Track','DependencyTrack/dependency-track','Track component risk across projects.','跨项目跟踪组件风险。'],
 ['CycloneDX CLI','CycloneDX/cyclonedx-cli','Validate and convert component inventories.','验证和转换组件清单。'],
 ['OpenSSF Scorecard','ossf/scorecard','Review repository maintenance practices.','审查仓库维护实践。'],
 ['Licensee','licensee/licensee','Identify repository licenses.','识别仓库许可证。']
 ]],
 [9,'delivery/enterprise-security','Access control','访问控制','Use test identities to check that each role can access only its assigned resources.','用测试身份检查各角色只能访问分配的资源。',[
 ['Keycloak','keycloak/keycloak','Manage application identities and SSO.','管理应用身份和单点登录。'],
 ['Authentik','goauthentik/authentik','Integrate identity providers.','集成身份提供商。'],
 ['Authelia','authelia/authelia','Apply authentication policies to applications.','为应用配置身份验证策略。'],
 ['Ory Kratos','ory/kratos','Manage registration and account flows.','管理注册与账户流程。'],
 ['Ory Hydra','ory/hydra','Provide OAuth and OpenID Connect services.','提供 OAuth 和 OpenID Connect 服务。'],
 ['Open Policy Agent','open-policy-agent/opa','Evaluate authorization policies.','评估授权策略。'],
 ['Casbin','apache/casbin','Model role-based permissions.','建模基于角色的权限。'],
 ['OpenFGA','openfga/openfga','Model relationship-based access.','建模基于关系的访问控制。'],
 ['SpiceDB','authzed/spicedb','Store permission relationships.','存储权限关系。'],
 ['ZITADEL','zitadel/zitadel','Manage organization-level identities.','管理组织级身份。']
 ]]
]

export const engineeringTools = groups.flatMap(([category,lesson,en,zh,guide,guideZh,items]) =>
 items.map(([name,repo,description,descriptionZh])=>({
  name,repo,category,lesson,level:'Recommended',stage:[en,zh] satisfies Copy,
  description:[description,descriptionZh] satisfies Copy,guide:[guide,guideZh] satisfies Copy
 })))
