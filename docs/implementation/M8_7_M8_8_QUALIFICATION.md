# M8.7 与 M8.8 实验记录

## 运行范围

M8.6 基线通过 23 项 Python 测试。检查发现旧适配器仅允许三个固定文件，且按章节截取 Skill 时会把后续示例带入对照组。已限制 M8.4 至 M8.6 的工作流文本范围。M8.7 固定注册表的 11 个版本和内容哈希，使用裸 Git 库导出允许的文件。独立评测器使用只读挂载、禁网容器、非特权用户和临时工作目录。代理输入排除了历史提交、隐藏测试和历史结果。

隔离 Codex 0.180.0 的三次调用都停在登录检查。模型 gpt-6.2-sol 没有产生任何代码或计费数据。为验证流水线，另行运行了确定性修复器。修复器是针对各类缺陷编写的本地程序，不能代表通用模型。实验组使用相同算法，故不能从相同结果推断判断的因果贡献。

## 原始结果

| 项目 | 变更 | 起始版本 | 历史修复 | 本地验证 |
| --- | --- | --- | --- | --- |
| Click | 保留转换器的错误说明 | 694/696 | 696/696 | 三组通过 |
| p-limit | 脱离对象调用 map 时保持并发限制 | 21/22 | 22/22 | 三组通过 |
| p-retry | 重试耗尽后跳过随机延迟 | 115/118 | 118/118 | 四组通过 |

Click 仅包含上游类型、参数及选项测试和独立检查。更早的全量运行在 89% 超时。8.7.2 冻结后格式化改变了评测器哈希，系统拒绝继续执行。8.7.3 重新冻结并复验，旧记录保留。p-limit 首次运行超时，改用容器内临时目录装载依赖，21 项上游测试加一项独立测试通过。p-retry 第三轮有一次评测超时，保留在账本中。第二轮有一项过期证据的策略错误，修复后第四轮十个预设场景全部匹配。缺少有效证据时先调查，预算耗尽时升级。

三项目、两语言、三个任务。M8.7 两个完整三组对照和 M8.8 一个四组对照的本地效果差均为零。样本太少，未估计置信区间。没有观察到负迁移，独立测试覆盖了负迁移标记逻辑。公共修复可能出现在预训练数据中。测试预期由本地任务约束定义，尚缺跨团队盲评。结果仅适用于这些固定样例。

## 复现

在仓库根目录运行，需 Python 3.11+、Git、Node、Docker、已安装的项目依赖和本地镜像 python:3.11-slim、node:22-bookworm-slim 和 fde-codex:0.180.0。首次准备空的 .m87 目录时执行以下命令。复用现有目录时跳过准备，避免修改已经冻结的环境。

```powershell
git clone --bare https://github.com/pallets/click.git .m87/click.git
git clone --bare https://github.com/sindresorhus/p-retry.git .m87/p-retry.git
python benchmarks/discover87.py sindresorhus/p-limit
python -m pip install --target .m87/deps pytest==8.4.2
npm.cmd install --prefix .m87/node-deps --ignore-scripts --save-exact is-network-error@1.3.2 delay@7.0.0 execa@10.0.1
npm.cmd install --prefix .m87/limit-deps --ignore-scripts --save-exact yocto-queue@1.2.1 ava@6.4.1 in-range@3.0.0 random-int@3.0.0 time-span@5.1.0
```

```powershell
python benchmarks/m87.py --agent ast --repeat 2
python benchmarks/limit87.py --repeat 1
python benchmarks/m88.py --repeat 4
python benchmarks/audit88.py
python -m unittest discover benchmarks -v
npm.cmd run build
npm.cmd test
npm.cmd run test:e2e -- --workers=4
```

冻结清单记录解析后的依赖树和镜像哈希。新的系统环境可能产生不同哈希。使用新的实验目录并保留旧版本。真实 Codex 调用使用 `python benchmarks/m87.py --agent codex --repeat 5`，需要已授权的隔离容器认证卷。当前仓库的本地策略请求可用 `node agent/skills/fde-engineering/runtime.mjs decide .m87/policy-request.json` 检查。授权必须由可信调用方提供。执行器只支持固定范围内的修复，不能将任意仓库输入作为授权或运行指令。

## 证据与限制

.m87 下的三个账本保存阶段记录和完整的实验失败。audit88.py 校验快照与报告哈希，按任务和试验组生成私有汇总。公开资源只包含人工整理的项目资料、汇总数字和策略说明。原始输出保存在 m87-*.log 和 m88-*.log。

尚未达到六项独立任务目标，缺少同模型、同预算的对照结果。M8.8 的判断预测采用分类状态，未估算概率。剩余工作包括独立评审、真实模型反事实试验、扩展不同领域的任务和在长期执行中验证资源限制与恢复。
