---
name: review-replay
description: Reproduce disputed UI state-machine review findings in a local simulation. Use when a review conflicts with observed behavior or a control may mask a transition bug.
---
# Review replay · 评审复核

仅使用本地模拟器和虚构数据。不连接生产系统、不发起支付。此公开模板源自简历站的 CR-001，不是企业内部排障工具。

1. 从评审中提取一项可证伪的结论。记录版本、初态、操作、预期状态和可观测副作用。没有基线时注明缺失。
2. 分开阅读界面禁用条件和状态转换函数。列出允许的状态及所有可达路径，区分动作与结果。
3. 在本地重放最短反例，同时记录界面状态和计数。覆盖成功、失败、重复、未知与重置；异步清理要交换完成顺序。
4. 比较证据：无证据时保留分歧，不按票数决定。只修复已确认的问题，保持其他路径不变。
5. 回归后输出 ConflictId、双方主张和证据、风险、决策人、结论、理由与未验证边界。禁止把模拟器测试当作生产正确性证明。

Example: from the site root, run `node docs/check91.cjs` with Playwright and Chrome available. Compare the output with [the saved run](../results91.txt). See [CR-001](../CR-001.md) for the decision and scope.
