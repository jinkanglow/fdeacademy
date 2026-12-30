# M8.6 运行与验证记录

## 基线和范围

M8.5 的 15 个 Python 测试通过。首次在受限环境中运行时，Python 临时目录访问失败，Vitest 启动 esbuild 时收到 EPERM。允许本地临时目录和子进程后，两套基线均通过。原运行器按任务表指定目标，完整注册表模式只接受 payment-idempotency。原报告保留版本、归因、消融和独立测试输出，重试依赖目录和报告文件。M8.6 使用独立入口，保留原命令。

## 复现

从仓库根目录执行。需要 Python 3.10+、Node、已安装的 npm 依赖、Docker 和本地 python:3.11-slim 镜像。

```powershell
npm.cmd run validate:judgments
node agent/skills/fde-engineering/runtime.mjs select benchmarks/challenges/payment "payment gateway durably deduplicates by key"
python -m unittest discover benchmarks -v
npm.cmd run build
npm.cmd test
npm.cmd run test:e2e -- --workers=4
```

浏览器测试使用 127.0.0.1:4321。若预览启动较慢，先在单独终端执行 `npm.cmd run preview -- --host 127.0.0.1`，待站点就绪后运行测试。

本次提供的实现保存在本地 .m86 目录。运行标识必须在同一数据库中唯一。复用同一标识和配置可恢复已有任务，换用新前缀可开始新实验。

```powershell
foreach ($case in "payment","inventory","jobs","migration","tools","consistency") {
  python benchmarks/m86.py "repeat-$case" $case --patch ".m86/$case.py"
}
python benchmarks/compare86.py repeat-
python benchmarks/compare86.py final-
python benchmarks/control86.py final-payment verify
python benchmarks/recovery86.py .m86/payment.py
```

移除 --patch 参数后会调用原有隔离 Codex 适配器。需要 fde-codex:0.180.0 和已登录的容器认证卷。当前环境的容器返回登录要求，原始失败保留在 m86-payment2.log。测试使用本会话编写的实现，支付任务也单独重放了历史补丁。两份支付实现均通过 10 项独立测试。

## 本地证据

.m86/ledger.sqlite 中的 runs、events、artifacts 分别保存配置和状态、状态变更和不可重复写入的阶段快照。每个快照都有 SHA-256，报告再次记录前序快照哈希。比较脚本检查历史挑战版本、评测器和补丁哈希，生成按内容寻址的独立比较文件。原始日志、源代码和待审核建议只供本地检查。网站继续使用已批准的 public-evidence.json。

本次比较使用 final- 前缀和 M8.5 每个挑战的首个 full 记录。六个审核案例中，两组都命中 6/6，误选和漏选为零，证据覆盖率为 6/6。覆盖率只衡量谓词能否定位到代码行。两组均通过六项任务，回归和关键违规为零。M8.5 记录 137.00 秒，M8.6 记录 43.85 秒，后者排除了生成时间。成本未知。六个预设案例不足以推断跨项目表现或模型效果。

八个故障注入点使用独立进程强制退出。七个场景自动恢复，一个执行中断场景等待人工对账后恢复。每个场景只有一次外部动作记录。测试覆盖同一标识竞争、非法转换、取消、超时和损坏检测。故障注入使用本地文件记录动作，真实容器、网络和远端服务仍需单独验证。

## 限制和 M8.7

- 文件哈希代表扫描范围的内容快照。框架、服务和事务等信息来自启发式匹配，部署和网关契约未知时应补充核验。词法规则可能漏掉别名、跨文件实现和其他语言表达。
- 单机 SQLite 锁按任务标识隔离。取消和总时限在阶段边界检查。执行中的进程有独立超时，崩溃后需核对外部状态。恢复前检查容器和网络资源，人工确认结果后调用 Ledger.reconcile。数据库中的哈希用于检测意外修改。
- M8.7 应在未参与规则设计的开源仓库中盲评，增加负样本、多个标注者、跨语言任务和相同模型预算的重复试验。补齐真实容器中断、版本迁移和长期运行验证后再评估发布资格。
