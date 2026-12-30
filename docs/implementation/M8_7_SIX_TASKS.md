# M8.7 六任务复验

## 运行入口

以下命令在项目根目录运行。先按 M8_7_M8_8_QUALIFICATION.md 准备裸 Git 库和依赖。Click 镜像需包含 less。评测使用上游 pyproject.toml 的默认测试范围，压力测试单独运行。

```powershell
New-Item -ItemType Directory -Force .m87/empty
docker build -f benchmarks/Click.Dockerfile -t fde-click:8.7.5 .m87/empty
python benchmarks/six87.py
python benchmarks/stress87.py --sharded
```

首次使用隔离 Codex 容器时，通过官方设备登录给独立认证卷授权。登录后运行模型评测，按任务和试验组隔离上下文，独立评测前检查哈希。重复运行相同编号会读取已完成的阶段。新编号产生新试验。

```powershell
docker run --rm --mount type=volume,src=fde-codex-auth-v2,dst=/login --env CODEX_HOME=/login --entrypoint codex fde-codex:0.180.0 login --device-auth
python benchmarks/six87.py --run --repeat 1
python benchmarks/six87.py --run --repeat 2
```

模型实验的主要比较为 Full 与 Skill Only。只有实际执行并完成独立评测的记录进入配对统计。参考修复和历史的本地确定性修复器是流水线验证材料。公开历史修复可能出现在模型训练数据中，无法排除预训练污染。

## 验证范围

六项任务来自三个真实项目。Click 测试转换错误说明，p-limit 测试脱离对象调用、清理等待队列、迭代失败后的未处理拒绝，p-retry 测试重试次数耗尽和小数延迟上限。起始提交和历史修复都使用相同的起始版本测试和独立检查。清单保存在 .m87/six-v2/suite.json，与各项目原始日志隔离。

Click 8.7.7 的起始提交通过 1495 项，两项独立回归失败。历史修复通过 1497 项，23 项平台条件跳过，1 项预期失败。默认测试排除 30000 项压力测试。此前的全量尝试因缺少 less、工作目录不正确和测试目录挂载位置错误未通过，旧日志保留。p-limit 迭代器任务的计时断言两次在并行运行下失败，改用 AVA 串行执行后完成复验。

原始结果在 m87-full4.log、m87-six3.log、m87-stress.log 和 m87-fix-tests.log。历史版本的旧报告保留原范围。

Click ??????????? 10000 ???? 40 ? 250 ???????????? .m87\stress-reference-1798536344618565300.log ? SHA-256 ? a8b6d9656182c26e74749627492c41a3c1cbb071c4061d1e7f59c20ed5780a82????????????????????????????????36 ? Python ???????????????????? benchmarks/registry87.snapshot.json?
