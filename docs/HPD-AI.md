# HPD-AI 白皮书 V0.1-R3
## 第六轮结构性修订稿（Structural Revision）

**英文名称：** Hybrid Prototype-Driven AI Software Engineering  
**方法论定位：** Enterprise / Full Lifecycle / Engineering-oriented  
**版本：** V0.1-R3  
**状态：** 结构性修订完成；待流程规范化与试点验证  
**日期：** 2026-11-19

> 文档说明：本文保留 V0.1 整合工作稿的八章主体内容，并在其后加入第五轮评审形成的统一规范和附录。由于早期部分章节为依据可恢复内容进行结构化归并，并非逐字恢复原始稿件，本文应视为完整的架构终稿基线，而非历史对话逐字转录。本版本已将统一规范直接落实到正文、图表、示例和附录；正文定义与附录模板保持一致。未经真实项目验证的机制仍属于设计规范或待验证假设。

---

                                            HPD-AI 白皮书 V0.1
                                           Hybrid Prototype-Driven AI Software Engineering


混合式原型驱动 AI 软件工程方法论

版本： V0.1-R3 结构性修订稿

状态： 结构性修订完成（Structural Revision）

定位： Enterprise / Full Lifecycle / Engineering-oriented

日期： 2026-11-19

    文档说明：本稿依据当前可恢复的章节草案、已确认的设计决策和最近完成的第八章内容整合而成。由于此前第一、二章
    及部分章节的逐字正文未能完整恢复，本稿对这些内容进行了结构化归并与重述，不应视为逐字原稿。所有尚未经过真实
    项目验证的机制均按“设计原则”或“待验证假设”处理。




摘要

HPD-AI（Hybrid Prototype-Driven AI Software Engineering，混合式原型驱动 AI
软件工程方法论）是一套面向企业级软件研发、覆盖完整软件研发生命周期、以工程能力和工程治理为核心的 AI 软件研发方法论。

HPD-AI 不等同于提示词集合、AI 编码技巧或特定 Agent 框架。它试图建立一套可执行、可复制、可评估、可持续演进的软件研发体系
，覆盖需求探索、原型验证、方案收敛、工程实现、质量交付和持续演进。

其核心由三个相互关联的机制构成：

  1. 混合式原型驱动：低确定性领域快速原型化，高确定性领域工程化；业务通过迭代收敛，架构通过验证固化。

  2. 双轨多 Agent 协同：探索轨道和工程轨道并行工作，通过标准工件交接、持续交叉验证和独立挑战降低单一视角偏差。

  3. 工程治理闭环：以架构、代码、测试、安全、交付和 Agent 治理建立质量底线，并通过成熟度评价和实践证据持续改进。

HPD-AI 采用 Core + Modules + Maturity Levels
结构：核心原则统一，能力模块按需启用，成熟度等级用于描述组织采用程度。方法论不绑定特定模型、IDE、Agent
框架或工具供应商。

核心主张： AI 可以提高研发执行效率，但不能降低工程质量标准；AI 可以承担更多执行工作，但不能模糊权限边界和最终责任。



目录

  1. 背景与问题定义

  2. HPD-AI 核心理念

  3. 混合式原型驱动模型

  4. 双轨多 Agent 协同研发模型

  5. 软件研发生命周期

  6. 工程治理与质量体系

  7. 分级实施模型与成熟度评价体系

  8. 演进路线与实践验证




  9. 附录规划




第一章 背景与问题定义
Background and Problem Definition


1.1 背景

生成式 AI 正在改变软件研发活动。AI 已能够参与需求分析、代码生成、测试编写、缺陷定位、文档整理和工程自动化，但“能够生成
代码”并不等于“能够可靠交付软件”。

企业级软件研发面对的不只是编码任务，还包括业务理解、需求变更、架构约束、系统集成、数据安全、质量验证、生产发布和长期
维护。若仅将 AI 作为代码生成工具，容易出现局部效率提高、整体工程成本上升的情况。

常见风险包括：

     需求理解不完整，过早进入实现；

     多种技术方案缺少验证，架构决策建立在未经证实的假设上；

     AI 生成代码缺少上下文约束，造成架构偏离和隐性技术债；

     多 Agent 并行导致职责重叠、修改冲突和结果难以追溯；

     代码审查、测试、安全和发布门禁没有同步升级；

     研发过程依赖聊天记录，关键决策和验证证据难以沉淀；

     只统计生成代码量或编码耗时，忽视返工、验证、治理和维护成本。

因此，企业需要的不是更多孤立的 AI 工具，而是一套能够将 AI 纳入既有工程责任体系的方法论。


1.2 核心问题

HPD-AI 重点解决五类问题：

  1. 不确定性管理：如何在业务和技术尚不明确时快速探索，同时避免未经验证的假设进入正式工程。

  2. 协作组织：如何让多个 Agent 和人类围绕共同目标协作，避免无序并行和共同偏差。

  3. 工程转化：如何将原型阶段获得的知识转化为可维护、可测试、可部署的正式软件。

  4. 质量与风险治理：如何在提升 AI 自主性的同时保留必要的权限、质量和生产控制。

  5. 效果评价：如何证明 AI 研发流程确实改善了端到端交付，而不只是加快了代码生成。


1.3 方法论目标

HPD-AI 的目标是建立：

     可执行的研发方法体系（Methodology）；

     可被人类和 Agent 理解的工程规范体系（Engineering Standards）；

     有职责、权限和交接边界的 AI 协作体系（AI Collaboration）；

     覆盖研发到生产的质量治理体系（Quality Governance）；

     基于证据的效能度量体系（Engineering Metrics）。


1.4 适用范围与边界




HPD-AI 面向企业级软件研发，覆盖完整生命周期，可适用于个人开发者、研发小组、中大型团队和企业组织，但不同规模应采用不
同实施深度。

它不规定必须使用某种模型、IDE、Agent 框架、编程语言或项目管理工具；不承诺所有任务都必须原型化；不要求所有任务都由多个
Agent 处理；不以完全自治作为最终目标；不替代行业监管、组织安全制度或专业工程判断。




第二章 HPD-AI 核心理念
Core Philosophy


2.1 核心定义

HPD-AI 是一种以混合式原型驱动为探索机制、以双轨多 Agent 协作为执行组织、以工程治理为质量保障、以实践证据为演进依据的 AI
软件研发方法论。

其核心不是“让 AI 写更多代码”，而是让 AI 在明确目标、约束、职责和验证机制下参与完整的软件工程活动。


2.2 核心原则

原则一：不确定性驱动，而非流程僵化

低确定性问题优先探索和验证；高确定性问题优先遵循既有规范实施。流程强度由风险和不确定性共同决定。


原则二：原型验证知识，工程交付产品

原型的价值在于验证假设、识别风险和获得工程知识，不以原型代码复用率作为主要成功标准。


原则三：双轨并行，持续交叉验证

探索轨道负责降低未知因素，工程轨道负责形成可交付的软件。两者并行反馈，不采用“探索全部结束后工程才开始”的僵化串行模
式。


原则四：职责分离，证据交接

Agent 的角色、轨道参与和执行权限分开定义。交接必须依赖版本化工件和验证证据，不能只依赖聊天上下文。


原则五：独立挑战，降低共同偏差

关键方案应接受独立视角的反例检验。独立挑战的价值在于尽力推翻方案，而不是为既有方案背书。


原则六：工程质量不因 AI 而降低

AI 生成的代码仍需满足与人工代码相同的架构、测试、安全、可维护性和生产准入要求。


原则七：人类负责关键决策与最终责任

人类负责目标确认、关键技术决策、风险接受、权限授权、争议裁决和最终交付责任。Agent 的一致意见不等于独立验证成功。


原则八：实践证据驱动持续演进

方法论有效性必须通过真实项目验证。失败案例、负面结果和适用边界同样属于方法论资产。





2.3 Core + Modules + Maturity Levels

       Core：统一的核心原则、生命周期、工件追溯、风险治理和人类责任。

       Modules：需求、原型、Agent 协作、架构、工程、测试、安全、交付、可观测性、治理和度量等能力模块。

       Maturity Levels：用于描述组织采用 HPD-AI 的成熟程度，不用于衡量单个 Agent 的自主权限。




第三章 混合式原型驱动模型
Hybrid Prototype-Driven Model


3.1 模型定义

混合式原型驱动模型根据问题的不确定性和风险，选择原型探索或正式工程路径，并通过验证结果推动方案收敛。

    低确定性领域快速原型化，高确定性领域工程化；业务通过迭代收敛，架构通过验证固化。


原型是验证特定假设的载体，不限定为可运行代码。它可以是 UI、流程、API
契约、领域模型、性能实验、安全实验、模型、数据样本或集成验证。


3.2 不确定性分类

建议采用 U0-U3 描述不确定性：

  等级                                     含义       典型情况              建议策略

  U0                                     已知且稳定    成熟模式、明确需求、已有规范    直接工程实施

  U1                                     局部不确定    少量边界或实现细节未知       小范围验证后实施

  U2                                     多因素不确定   多方案、外部依赖或复杂交互     组织原型探索与方案比较

  U3                                     高度未知     关键业务或技术假设尚未成立     先验证关键假设，再决定是否投入工程



U 等级描述认知不确定性；R 等级描述风险影响。两者相关但不可混为一谈。


3.3 原型类型

       业务原型：验证业务规则、业务流程和用户价值；

       交互原型：验证界面布局、操作路径和用户体验；

       技术原型：验证 SDK、协议、框架或关键技术能力；

       架构原型：验证模块边界、通信方式、扩展性和部署结构；

       性能原型：验证吞吐量、延迟、资源消耗和容量假设；

       安全原型：验证权限、数据保护、攻击面和安全控制；

       数据原型：验证数据结构、质量、映射和处理规则。


3.4 原型与正式工程隔离

原型与正式工程必须进行逻辑隔离。隔离内容至少包括：

       目标和验收标准；

       生命周期状态；

       代码和依赖的准入状态；




       验证结论及其适用范围；

       已知限制和技术债务；

       权限与运行环境；

       责任人和审批记录。

独立仓库、分支、目录或环境可作为物理隔离方式，但物理隔离不是唯一强制形式。未经工程准入的原型成果不得直接进入生产。


3.5 原型状态模型：生命周期、验证与处置分离

原型不使用单一线性状态机。单链会把“是否仍在维护”“验证是否成功”和“是否允许进入正式工程”混为一谈，无法准确表达验证失败、验证中断、验证通过但尚未获准转正等状态。HPD-AI 将原型状态拆分为三个正交维度：

| 维度 | 状态 | 含义 |
|---|---|---|
| LifecycleStatus（生命周期） | Draft | 已创建，尚未进入正式实验活动 |
|  | Active | 正在构建、执行或维护原型 |
|  | Closed | 本轮原型活动结束，不再继续执行 |
|  | Archived | 已归档，仅保留历史追溯 |
| ValidationStatus（验证状态） | NotValidated | 尚未执行验证 |
|  | InProgress | 验证正在进行 |
|  | Passed | 在明确范围和环境内达到预设验证标准 |
|  | Failed | 验证结果不满足预设标准 |
|  | Inconclusive | 证据不足、环境异常或验证无法形成确定结论 |
| Disposition（处置状态） | Pending | 尚未决定验证成果如何处置 |
|  | Accepted | 验证成果被接受为后续设计/工程输入，不代表代码自动准入 |
|  | Rejected | 不接受该方案或成果作为后续基线 |
|  | Superseded | 已被更新版本或其他成果替代 |

三个维度独立记录，不构造跨维度的单一状态链。例如，验证失败的原型可以是 `LifecycleStatus=Closed`、`ValidationStatus=Failed`、`Disposition=Rejected`；验证通过但等待 G3 的原型可以是 `Closed / Passed / Pending`。验证中断或证据不足应标记 `Inconclusive`，不得默认视为通过。

状态转换必须记录时间、责任主体、依据和关联证据。`ValidationStatus=Passed` 只说明指定假设在指定范围、数据和环境中获得支持，不代表方案已经收敛，也不代表原型代码获得正式工程准入。正式工程准入仍需完成方案评估及 G3 决策。


3.6 风险等级与 Gate

建议采用 R1-R4：

  风险等级                                   描述                     治理强度

  R1                                     低风险、影响范围有限、易回滚         轻量验证和常规评审

  R2                                     中低风险，存在局部业务或技术影响       明确验收标准和测试证据

  R3                                     高风险，影响关键模块、数据或业务流程     专项评审、独立验证和审批

  R4                                     极高风险，涉及核心交易、安全或不可逆影响   强制人类审批、严格验证和生产控制



Gate 机制：

       Gate 0：原型立项——确认问题、目标、假设、范围和风险；

       Gate 1：原型验证——检查实验结果和证据是否支持结论；

       Gate 2：方案收敛——比较替代方案，明确推荐设计；

       Gate 3：工程准入——评估架构、代码、测试、安全和遗留风险；

       Gate 4：生产交付——确认发布、回滚、监控和责任安排。

Gate 按风险动态调整审批和验证强度，但不能取消必要的安全、正确性和生产准入要求。


3.7 原型代码晋级策略

原型代码进入正式工程前必须经过工程质量评估，选择：

  1. 直接演进：代码结构、依赖、测试和质量达到要求；

  2. 局部重构：核心验证成果可保留，但需修复边界、结构或质量问题；

  3. 重新实现：原型代码仅用于验证知识，正式工程依据验证结果重新构建。

代码复用不是晋级的默认目标。工程知识、验证证据和已识别风险才是原型的核心资产。


#### 3.7.1 被验证逻辑与验证逻辑的边界（Thin Shell, Real Core）

原型应尽可能让关键业务判定真实运行，同时将实验驱动和展示部分保持为可替换的薄壳。HPD-AI 区分两类逻辑：

- **被验证逻辑（Subject Logic）**：业务规则、数据口径、查询语义、计算过程和判定规则。这些内容是原型要验证的对象，其业务语义、规则定义、数据口径和查询意图应沉淀为工程设计输入。
- **验证逻辑（Validation Harness）**：临时 UI、脚手架、实验控制、模拟/注入数据适配、结果可视化和一次性驱动代码。它们用于执行和观察验证，默认不进入正式工程。

必须区分“知识可晋级”和“代码可晋级”：被验证逻辑的业务语义可以保留，但其具体代码实现仍需通过架构、数据权限、安全、性能、异常处理、可测试性和工程规范审查。特别是原型中的临时 SQL、直连生产数据、绕过正式权限的取数实现，不因验证结果正确而自动获得晋级资格。必要时应将规则和查询意图迁移到正式数据访问层并重新实现。

验证逻辑默认丢弃；但其中具有长期价值的测试场景、边界样本、数据集定义、断言、验证脚本和结果证据可以作为独立工件保留。晋级评估必须分别给出“知识/规则是否采纳”和“代码实现是否复用”的结论，避免将二者绑定。

核心判据：**验证逻辑与被验证逻辑分离；晋级的是经过验证的业务知识和符合工程要求的实现，而不是原型整体。**





3.8 流程正确性验证与可视化（Process Correctness Validation & Visibility）

原型验证不能仅证明正常路径“能够跑通”，还必须让规则差异、边界错误和未验证区域对评审者可见。每个关键流程原型至少采用与风险相称的以下验证手法：

1. **新旧口径逐项差异比较（Rule Diff）**：逐项比较旧规则与新规则，标记保持、变更、删除和新增；每项差异关联需求版本、业务依据或决策记录，不能只展示最终输出。
2. **边界样本优先（Boundary-first Testing）**：优先验证临界值、空值、重复数据、异常状态、跨日、权限不足、数据缺失、并发冲突和失败恢复等高暴露场景。正常样本用于确认基本路径，但不能作为流程正确性的充分证据。
3. **未覆盖分支显式标识（Coverage Visibility）**：流程分支应标记为已验证、验证失败、未验证或不适用。UI 原型可将未验证分支置灰并标注原因；非 UI 原型应在流程图、场景矩阵或验证报告中明确列出。不得以整体通过掩盖未覆盖分支。
4. **预期与实际结果对照（Expected vs. Actual）**：每个关键场景记录输入、预期结果、实际结果、判定结论和证据引用。不一致必须形成 Finding；证据不足或无法执行时标记 Inconclusive。

推荐使用场景验证矩阵：

| 场景 | 预期结果 | 实际结果 | 状态 | 证据 |
|---|---|---|---|---|
| 正常路径 | 按规则完成 | 与预期一致 | Passed | E-001 |
| 临界值 | 触发边界规则 | 与预期一致 | Passed | E-002 |
| 异常输入 | 拒绝并给出可理解反馈 | 未执行 | NotValidated | — |
| 权限不足 | 阻止未授权操作 | 未执行 | NotValidated | — |

统一原则：**未验证不等于通过；未覆盖不等于不存在；无法验证必须标记 Inconclusive，不得默认 Pass。** 验证报告必须明确适用范围、未覆盖分支、环境限制和残余风险。流程正确性证据应进入 G1/G2 评审，并作为 G3 转正决定的输入。

3.9 标准工件

PrototypeSpecification

     PrototypeId

     RequirementVersion

     ProblemDescription

     Objective

     UncertaintyType

     Hypotheses

     Scope

     ValidationCriteria

     Constraints

     RiskLevel

     Owner

     Timebox


PrototypeValidationReport

     PrototypeId

     ValidationEnvironment

     TestScenarios

     ExpectedResults

     ActualResults

     EvidenceReferences

     ValidationConclusion

     KnownLimitations

     RemainingRisks


EngineeringProposal

     ProposalId

     RequirementVersion

     ProblemDescription

     ProposedSolution

     PrototypeReference

     ValidationEvidence

     KnownLimitations

     RiskAssessment

     Alternatives

     ArchitectureImpact

     AcceptanceCriteria

     RecommendedTransitionStrategy





第四章 双轨多 Agent 协同研发模型
Dual-Track Multi-Agent Collaboration Model


4.1 模型定义

双轨多 Agent 协同模型将 AI 研发活动组织为探索轨道和工程轨道，并通过中央编排、独立挑战和人类治理形成协作体系。

核心特征是：并行执行、职责分离、工件交接、独立验证、双向挑战、人类治理。


4.2 双轨架构

探索轨道（Exploration Track）

目标是降低业务和技术不确定性。

主要角色：

     需求 Agent：分析需求、业务场景和需求假设；

     原型 Agent：快速实现原型、开展技术实验；

     验证 Agent：执行场景验证、可行性验证；

     方案探索 Agent：比较替代方案和技术选型。


工程轨道（Engineering Track）

目标是将经过验证的方案转化为可维护、可交付的软件。

主要角色：

     架构 Agent：设计架构、模块边界和技术约束；

     开发 Agent：实现正式工程代码；

     质量 Agent：执行代码审查、质量门禁和风险检查；

     测试 Agent：执行自动化测试、回归和异常验证。


独立挑战 Agent（Independent Challenger）

独立挑战 Agent 尽量不参与原方案的初始设计，负责：

     寻找反例和边界条件；

     挑战未经验证的假设；

     识别遗漏场景和潜在风险；

     提出替代方案；

     尝试推翻现有方案。

挑战发现必须有证据和影响分析。它不自动拥有否决权；重大争议由人类责任人裁决。


中央编排 Agent

负责任务拆分、依赖管理、状态流转、工件路由和协作协调，不取代专业 Agent 的技术判断，也不能通过简单投票代替证据评估。


人类治理层




负责目标确认、关键决策、风险接受、权限授权、冲突裁决和最终质量责任。


4.3 Agent 的三个独立维度

  1. Role（职责角色）：需求、原型、架构、开发、测试、质量、挑战等；

  2. Track（协作轨道）：探索、工程、独立挑战；

  3. Autonomy（自主等级）：A0-A3。

一个 Agent 可以在不同任务中参与不同轨道。测试职责不必永久固定在工程轨道。

Agent 不等于独立模型。一个模型可以承担多个角色，多个 Agent
也可以使用同一模型。方法论约束的是职责独立性、验证独立性和权限边界，而不是部署拓扑。


4.4 Agent 自主等级

  等级                                     名称     权限描述

  A0                                     Advisory     提供建议和分析，不直接执行变更

  A1                                     Supervised     在明确指令和范围内执行，关键动作需确认

  A2                                     Bounded Autonomous   可在授权范围内规划和执行，超范围升级

  A3                                     Workflow Autonomous   可执行已批准流程中的连续任务，受策略、审计和门禁约束



不可逆操作、敏感数据访问和高风险生产变更应保留必要审批。自主等级按任务和风险确定，不应永久授予 Agent 最高权限。


4.5 双向交叉验证

探索轨道挑战工程轨道：

       工程方案是否满足业务场景；

       是否遗漏边界和异常场景；

       是否存在更简单的实现；

       架构是否过度设计；

       新场景是否破坏现有设计。

工程轨道挑战探索轨道：

       原型是否满足生产环境约束；

       是否考虑并发安全和资源生命周期；

       性能和可靠性是否达标；

       是否违反架构规范；

       是否具备测试、监控和维护能力。

建议采用“实时并行协作 + 阶段性正式评审”：日常持续反馈，关键节点通过 Gate 留下正式结论。


4.6 并行协作边界

多 Agent 并行不能等同于无序修改。

必须明确：

       任务边界和输入输出；





     依赖关系和共享资源；

     文件或模块修改所有权；

     分支、补丁或工作区隔离；

     合并与质量门禁；

     冲突记录和升级机制。

多个 Agent 同时修改同一份生产代码时，应采用明确的所有权或串行合并机制，避免覆盖、冲突和不可追溯修改。


4.7 标准协作工件

AgentTask

TaskId、ProjectId、RequirementVersion、Track、AgentRole、Objective、InputArtifacts、Constraints、AuthorizedScope、ExpectedOutputs、
AcceptanceCriteria、RiskLevel、Dependencies、Status。


AgentHandoff

HandoffId、TaskId、SourceAgent、TargetAgent、ArtifactReferences、CompletionStatus、ValidationEvidence、KnownLimitations、Unresolved
Risks、RecommendedNextAction。


AgentReview

ReviewId、ArtifactReference、ReviewerRole、ReviewScope、Findings、Evidence、Severity、Recommendation、ResolutionStatus。


ConflictRecord

ConflictId、RelatedArtifacts、ConflictingPositions、EvidenceFromEachSide、ImpactAssessment、ResolutionOwner、FinalDecision、DecisionRa
tionale。

所有工件应版本化、可追溯、可审计。聊天记录可用于协作，但不能替代正式交付和决策记录。


4.8 冲突处理原则

冲突不能通过 Agent 数量投票解决。优先依据需求、工程规范、实验数据、测试结果和生产约束判断。无法达成一致或涉及重大风险
时，升级给人类责任人。




第五章 软件研发生命周期
Software Development Lifecycle


5.1 生命周期概述

HPD-AI 将完整研发过程划分为七个阶段：

  1. Discovery——需求探索；

  2. Prototyping——原型探索；

  3. Validation——验证评估；

  4. Design——方案收敛；

  5. Engineering——工程实现；

  6. Delivery——质量交付；




  7. Evolution——持续演进。

七阶段不是严格瀑布流程。允许反馈、回退和并行推进。Gate 是关键决策检查点，不是阶段串行锁。


5.2 七阶段定义

5.2.1 Discovery：需求探索

目标： 理解业务目标、用户问题、约束和需求不确定性。

主要活动：

     收集需求和业务背景；

     识别利益相关者和使用场景；

     建立需求假设和边界；

     识别非功能需求；

     分析依赖、风险和验收标准。

探索轨道负责需求澄清、场景拆解和假设识别；工程轨道可提前识别技术约束、遗留系统依赖和实施风险。

主要输出：需求说明、场景清单、需求版本、风险初评、验收标准。

退出条件：问题和目标足够清晰，已知未知项被记录，是否需要原型探索已有判断。


5.2.2 Prototyping：原型探索

目标： 通过低成本实验验证关键业务和技术假设。

主要活动：

     选择原型类型；

     定义假设和验证标准；

     建立时间盒和范围；

     构建原型或实验；

     记录限制、风险和结果。

探索轨道负责快速试验；工程轨道并行识别生产约束和工程准入条件。

主要输出：PrototypeSpecification、原型成果、实验记录、初步风险清单。

退出条件：关键假设已验证、被否定，或明确需要补充实验。


5.2.3 Validation：验证评估

目标： 判断原型结果是否足以支撑方案决策。

主要活动：

     执行预先定义的验证场景；

     对比预期与实际结果；

     进行异常、边界和反例验证；

     独立挑战关键结论；





     记录证据、局限和剩余风险。

主要输出：PrototypeValidationReport、验证证据、问题清单、方案建议。

退出条件：验证结论明确，证据可复核，未解决风险已记录并有处置策略。


5.2.4 Design：方案收敛

目标： 将验证知识转化为正式设计和可执行工程方案。

主要活动：

     比较替代方案；

     明确领域模型和模块边界；

     定义接口契约；

     分析架构影响；

     制定测试和交付策略；

     形成 ADR 或技术决策记录。

主要输出：EngineeringProposal、架构设计、接口契约、ADR、验收标准。

退出条件：推荐方案、替代方案、架构影响和主要风险已明确。


5.2.5 Engineering：工程实现

目标： 在工程规范和架构约束下实现可维护的软件。

主要活动：

     任务拆分和依赖管理；

     代码实现和重构；

     单元测试和集成测试；

     静态检查和代码评审；

     安全和性能验证；

     处理探索轨道反馈。

探索轨道继续补充新场景和业务变化；工程轨道负责正式代码和质量结果。

主要输出：代码变更、测试结果、评审记录、技术债务记录、构建产物。

退出条件：工程任务完成，质量门禁达到要求，剩余问题已分类和处置。


5.2.6 Delivery：质量交付

目标： 确保软件能够安全、稳定地进入目标环境。

主要活动：

     集成和发布验证；

     灰度或分批发布；

     生产配置和权限检查；

     回滚方案验证；





     监控和告警准备；

     发布审批和交付记录。

主要输出：发布记录、部署产物、回滚方案、监控配置、交付报告。

退出条件：发布条件满足，责任人明确，运行状态可观测，回滚路径可用。


5.2.7 Evolution：持续演进

目标： 根据生产反馈、业务变化和质量数据持续改进软件及方法论。

主要活动：

     监控生产行为；

     分析缺陷和故障；

     评估需求变化；

     管理技术债务；

     更新架构和测试；

     回收经验并修订规范。

主要输出：运行指标、问题复盘、改进任务、需求变更、方法论反馈。

退出条件：改进项进入下一轮研发，或有明确的关闭依据。


5.3 双轨贯穿生命周期

双轨不是前后相继的两个阶段，而是贯穿完整生命周期的协作方式：

     探索轨道在需求、原型和验证阶段承担主要探索责任，在工程和交付阶段继续处理新场景与需求反馈；

     工程轨道在早期介入架构和生产约束，在方案收敛后承担主要实现、质量和交付责任；

     独立挑战在关键决策和高风险变更处提供反例验证；

     人类在目标、重大决策、风险接受和生产准入处履行治理职责。


5.4 Gate 与风险裁剪

Gate 0-Gate 4 分别对应原型立项、原型验证、方案收敛、工程准入和生产交付。风险等级 R1-R4
决定评审深度、证据要求、审批层级和测试强度。

流程裁剪可以减少低风险任务的形式负担，但不得取消必要的安全、正确性、权限和生产质量要求。


5.5 回退与需求变更

发现新信息时允许回退：

     需求理解错误：回到 Discovery；

     关键假设不成立：回到 Prototyping；

     验证证据不足：回到 Validation；

     方案冲突或架构影响变化：回到 Design；

     工程缺陷：回到 Engineering；

     发布风险或运行异常：停止发布、回滚并进入 Evolution。





需求变更必须形成新版本，并评估对原型、设计、代码、测试和交付的影响。旧工件不得被无记录覆盖。


5.6 追溯链

建议建立如下追溯关系：

RequirementVersion → PrototypeSpecification → PrototypeValidationReport → EngineeringProposal →
ADR / Design → AgentTask → CodeChange → TestEvidence → ReleaseRecord → ProductionFeedback

每个环节应记录引用关系和版本。聊天内容不是唯一事实来源。


5.7 运行协议

每个 Agent 任务应明确目标、输入工件、约束、授权范围、预期输出、验收标准、风险等级和依赖关系。

任务交接必须说明完成状态、证据、已知限制、未解决风险和建议下一步。评审发现必须有严重程度、证据和处理状态。冲突必须有
责任人和最终决策理由。




第六章 工程治理与质量体系
Engineering Governance and Quality System


6.1 治理目标

工程治理的目标是确保 AI 参与研发后，软件仍然满足组织要求的正确性、安全性、可靠性、可维护性和可追溯性。

HPD-AI 将治理分为两个相互配合的层面：

     治理控制面（Governance Control Plane）：定义规范、策略、权限、门禁和审计要求；

     研发执行面（Engineering Execution Plane）：由人类和 Agent 执行分析、设计、编码、测试和交付。

治理控制面不替代研发执行，而是为执行活动提供边界和约束。


6.2 六大治理领域

6.2.1 架构治理

     建立系统架构原则和技术约束；

     明确模块边界、依赖方向和接口契约；

     通过 ADR 记录重要技术决策；

     对关键架构变化进行影响分析；

     防止 AI 生成代码绕过既有架构约束。


6.2.2 代码治理

     统一代码风格、目录结构和命名规则；

     明确异常处理、日志、资源生命周期和并发规范；

     执行代码评审和静态分析；

     管理依赖、许可证和供应链风险；

     建立技术债务登记、优先级和偿还机制。




6.2.3 测试治理

建立分层测试体系：

     单元测试；

     集成测试；

     契约测试；

     端到端测试；

     性能和压力测试；

     安全测试；

     回归测试。

测试应覆盖正常路径、边界条件、异常路径、并发场景和资源释放。测试结果必须可复现、可追溯。AI
编写测试不能替代测试独立性，测试预期也不能简单由实现代码反向推导。


6.2.4 安全治理

     数据分类和最小权限；

     密钥和凭据保护；

     敏感数据脱敏；

     依赖与供应链安全；

     输入校验和输出处理；

     Agent 工具权限控制；

     高风险操作审批；

     安全事件审计与响应。

AI 不应默认获得生产凭据、全量敏感数据或无限制执行权限。


6.2.5 交付治理

     构建可重复；

     制品可追溯；

     环境配置受控；

     CI/CD 自动化；

     发布前质量门禁；

     灰度发布和回滚；

     生产监控和告警；

     发布后验证和复盘。


6.2.6 AI Agent 治理

治理对象包括 Agent 的角色、轨道参与、执行权限、输入数据、工具调用、输出工件和任务状态。

要求：

     最小权限；

     明确授权范围；

     任务边界可验证；




     输出必须满足工件契约；

     高风险动作需审批；

     执行过程可审计；

     失败和越权可检测；

     Agent 结果必须经过适当验证。


6.3 质量门禁

质量门禁应尽可能自动化，但自动化工具通过不代表软件已经获得完整质量保证。

门禁可覆盖：

     构建成功；

     单元和集成测试；

     静态代码分析；

     依赖和安全扫描；

     架构约束；

     代码评审；

     测试覆盖和关键场景；

     发布配置和回滚准备。

豁免机制（Waived）必须记录豁免理由、风险、批准人、有效范围和到期条件。不得通过豁免掩盖未解决的高风险问题。


6.4 责任体系

     人类业务负责人：确认业务目标和验收；

     技术负责人：确认架构和关键技术决策；

     质量负责人：确认质量门禁和风险处置；

     安全负责人：确认安全策略和风险接受；

     Agent：在授权范围内执行任务并提交证据；

     组织管理者：确保治理资源、制度和责任边界有效。

最终责任不能转移给 Agent 或模型供应商。




第七章 分级实施模型与成熟度评价体系
Implementation Levels and Maturity Assessment


7.1 设计目标

不同组织的研发规模、工程能力和 AI 使用基础不同。HPD-AI 采用分级实施方式，避免要求所有组织一次性引入完整治理体系。

成熟度描述的是组织采用 HPD-AI 的程度，不代表单个 Agent 的自主等级。


7.2 Core + Modules + Maturity Levels

Core



所有实施级别都应遵守的核心原则：不确定性管理、原型与工程隔离、职责和权限边界、必要质量门禁、证据追溯、人类责任。


Modules

建议模块：

       Requirement；

       Prototype；

       Agent Collaboration；

       Architecture；

       Engineering；

       Testing；

       Security；

       Delivery；

       Observability；

       Governance；

       Metrics。

组织可按能力和风险逐步启用模块，但不得通过模块裁剪破坏核心治理底线。


7.3 五级成熟度模型

  等级                                     名称              特征

  M1                                     Assisted        AI 辅助研发，任务主要由人类组织和控制

  M2                                     Structured      具备结构化任务、工件和基本质量约束

  M3                                     Collaborative   双轨多 Agent 协同，存在持续交叉验证

  M4                                     Governed        企业级治理、权限、审计和质量门禁体系化

  M5                                     Adaptive        基于实践证据持续调整流程和治理策略



M5 不是完全自治，而是基于证据的自适应、持续优化和可控演进。


7.4 八个评价维度

  1. Methodology：方法论执行；

  2. Prototyping：原型管理；

  3. Agent Collaboration：Agent 协作；

  4. Engineering Standards：工程规范；

  5. Quality Assurance：质量保证；

  6. Governance & Security：治理与安全；

  7. Metrics & Traceability：度量与追溯；

  8. Continuous Evolution：持续演进。

每个维度可采用 0-5 分评价，评价必须绑定证据，而非仅依赖自我陈述。


Prototyping 维度应重点评价“是否验证了关键不确定性”，而不是原型数量或界面完成度。评分证据至少检查：

- 是否存在明确的 PrototypeSpecification，定义假设、范围和验收标准；
- 是否对新旧规则/口径进行差异比较（适用时）；
- 是否优先覆盖边界和异常场景，而非只验证正常路径；
- 是否显式标记未覆盖分支，并记录预期与实际结果；
- 是否形成可追溯的验证结论和 G3 前原型转正决定。

建议评分锚点：0 分为无可复核验证；1 分为仅有演示或正常路径；2 分为有目标和基本结果记录，但边界/未覆盖项不完整；3 分为有结构化场景矩阵、预期/实际对照和未覆盖分支；4 分为包含规则差异、边界优先、独立复核及可追溯转正决定；5 分为上述机制已制度化、按风险裁剪并通过持续度量改进。评分需结合适用性，不要求所有项目机械执行全部手法。


7.5 综合评价

可以采用加权综合分：





Overall Score = Σ (Dimension Score × Dimension Weight)

权重应由组织根据业务风险和治理目标设定，并在评价前固定。

综合分不能掩盖关键治理缺陷。安全、权限、生产准入等硬性要求应设为等级门槛；触发重大缺陷时，即使平均分较高，也不能认定
达到对应成熟度。

V0.1 的分数区间和权重属于设计假设，需通过试点校准，不应作为已验证的行业标准。


7.6 Agent 自主等级与组织成熟度的区分

     A0-A3：单个 Agent 在特定任务中的自主等级；

     M1-M5：组织采用 HPD-AI 的成熟度等级。

组织成熟度较高，不意味着所有 Agent 都应拥有更高自主权。自主权限应按任务风险、工具能力和授权范围分别确定。


7.7 分级实施路线

     个人开发者：先建立任务边界、原型记录、代码审查和测试习惯；

     小团队：建立标准工件、双轨协作和轻量 Gate；

     中大型团队：引入角色权限、统一质量门禁、追溯和度量；

     企业组织：建立治理控制面、审计、跨团队标准和成熟度评价。

建议逐步推进：基础规范 → 结构化协作 → 双轨协同 → 企业治理 → 证据驱动的持续优化。


### 7.8 M1-M2 最小可行实践（Minimum Viable Practice）

HPD-AI 面向企业级场景，但不要求个人开发者或低风险内部工具一次性引入完整工件体系。M1-M2 采用最小可行实践，先保证关键知识、验证结果和转正责任可追溯。最低要求为三个核心工件：

1. **PrototypeSpecification（一页原型说明）**：记录问题、目标、待验证假设、关键业务规则/数据口径、输入输出、范围与约束、优先边界场景、验收标准、风险和负责人。
2. **ValidationReport（精简验证报告）**：记录场景、预期结果、实际结果、判定状态、证据位置、失败项、未覆盖分支、环境限制和残余风险。
3. **PromotionDecision（原型转正决定）**：G3 前记录是否采纳验证成果，以及代码处理方式（直接演进、局部重构、重新实现）、理由、风险、责任人和批准记录。

三个工件必须通过同一 `PrototypeId` 关联；验证报告固定引用 PrototypeSpecification 的版本；PromotionDecision 固定引用验证报告的版本。即使使用文档或轻量表格，也不得只依赖可变的“最新版本”引用。

其他工件按复杂度和风险渐进启用：单人、低风险内部工具可先采用上述三个核心工件；出现第二个执行者、跨 Agent 协作或跨团队交接时，增加 AgentTask、Evidence 和权限记录；涉及生产数据、高风险变更或正式生产交付时，启用完整 Gate、独立挑战、审批与审计要求。

**裁剪的是工件数量和流程形式，不是关键控制底线。** 权限约束、安全要求、关键正确性验证、风险评估和生产发布审批不得因团队规模小而豁免。




第八章 演进路线与实践验证
Evolution Roadmap and Empirical Validation


8.1 本章目标

HPD-AI 不应在理论设计完成后直接被视为成熟的软件研发标准。其有效性必须通过真实研发项目验证，并根据实践结果持续修订。

本章建立从理论框架到工程实践、从试点验证到正式发布的演进机制。


8.2 版本演进路线

  版本                                     阶段定位   核心目标          主要成果

  V0.1                                   理论基线   建立核心概念和总体框架   核心理念、模型、生命周期和治理体系

  V0.2                                   流程规范   转化为可执行流程      阶段规范、Gate、角色职责、标准工件

  V0.3                                   工程实践   建立工程实施规范      Agent 协议、模板、质量规则、自动化检查

  V0.5                                   试点验证   真实项目检验        试点报告、度量数据、问题清单

  V1.0                                   正式发布   形成稳定版本        正式规范、成熟度模型、实施指南和验证证据



版本规划是建议路线，不代表对应阶段已经完成。


V0.1：理论基线

建立核心概念、混合式原型驱动、双轨协作、生命周期、治理和成熟度模型。允许部分机制保留为设计假设，但必须明确标记。





V0.2：流程规范

明确七阶段输入输出、Gate、风险等级、Agent 职责、工件模板和追溯关系。验收标准是团队能够依据规范独立执行一次研发活动。


V0.3：工程实践

建立任务编排、工件版本管理、原型隔离、自动化检查、权限控制、CI/CD 集成和数据采集能力。不得绑定单一工具链。


V0.5：试点验证

重点验证原型驱动、双轨协作、独立挑战、多 Agent 并行和工程治理的实际价值，同时测量实施成本。


V1.0：正式发布

要求核心规范逻辑一致、流程可执行、工件可追溯、关键机制有实践证据、适用边界明确，并形成版本治理机制。V1.0
不意味着适用于所有组织和项目。


8.3 试点项目选择

优先选择：

       存在一定业务或技术不确定性；

       具有适度工程复杂度；

       任务可拆分；

       有可用测试环境；

       试点范围可控且可回滚；

       能采集工时、缺陷和交付数据；

       团队愿意参与和反馈。

建议分三层试点：

  1. 局部任务试点：验证单项机制；

  2. 模块级试点：验证完整模块研发流程；

  3. 项目级试点：验证完整生命周期和组织协作。

首次试点不宜直接选择范围过大、风险过高的核心生产系统整体改造。


8.4 实践验证假设

  编号                                     验证假设                    主要观察指标

  H1                                     原型驱动降低需求偏差和方案返工         需求遗漏率、方案返工率

  H2                                     双轨协作提高问题发现能力            有效问题发现数、缺陷逃逸率

  H3                                     独立挑战发现常规评审遗漏的问题         独立挑战有效发现率

  H4                                     多 Agent 并行缩短可并行任务交付时间   交付周期、并行效率

  H5                                     工程治理提高 AI 成果的生产可用性      门禁通过率、生产缺陷率

  H6                                     标准工件降低协作信息丢失            交接返工率、追溯完整率

  H7                                     风险裁剪平衡治理成本和质量要求         单位任务治理成本、风险事件



这些是假设，不是已成立的结论。验证前应定义测量口径和判断标准。





8.5 对照实验设计

可采用：

     匹配任务对照：选择复杂度相近的任务分别采用原有流程和 HPD-AI；

     分阶段对照：同一团队在不同阶段采用不同流程，并控制人员熟练度等影响；

     多项目对照：选择相似项目进行长期比较。

尽可能控制任务复杂度、人员经验、需求变更、技术栈、外部依赖、测试范围和质量标准。

条件允许时，可采用随机分配、交叉试验或重复试验。单纯比较引入 AI 前后的编码时间，不能直接证明 HPD-AI 有效。


8.6 机制消融验证

应单独验证关键机制的贡献，例如：

     保留原型机制，减少独立挑战；

     保留双轨协作，关闭部分实时交叉验证；

     保留 Agent 并行，取消标准工件交接；

     保留质量门禁，比较不同风险等级的流程配置。

机制之间可能存在协同作用，消融结果不能简单相加。


8.7 验证证据

每次正式验证至少保留：

     实验方案和验证假设；

     项目背景和任务范围；

     人员及 Agent 配置；

     需求版本和任务记录；

     原型及验证报告；

     工程方案和架构决策；

     测试结果及缺陷记录；

     研发工时和工具成本；

     生产交付及运行结果；

     结论、局限性和修订建议。

最终形成 MethodologyValidationReport。


8.8 研发效能与质量指标

效率

     Lead Time：需求确认到交付的总周期；

     Cycle Time：任务从开始到完成的周期；

     Time to First Validation：首次获得有效验证结果的时间；

     Rework Rate：返工比例；





     Parallelization Efficiency：并行执行效率。


质量

     Defect Density：缺陷密度；

     Defect Escape Rate：缺陷逃逸率；

     Change Failure Rate：变更导致生产故障的比例；

     Regression Pass Rate：回归测试通过情况；

     Architecture Compliance：架构符合度。


协作

     Handoff Rework Rate：交接返工率；

     Conflict Resolution Time：冲突解决时间；

     Independent Finding Rate：独立挑战有效发现率；

     Requirement Traceability：需求追溯完整度；

     Review Effectiveness：评审有效性。


治理

     高风险操作审批完整率；

     质量门禁通过率；

     未解决高风险问题数量；

     Agent 越权事件数量；

     工件完整率；

     回滚成功率；

     生产问题追溯完整率。


成本

总研发成本应包含人员工时、AI 调用、基础设施、验证、审查修正、返工、维护和治理成本。

Total Cost = Human Cost + AI Cost + Infrastructure Cost + Validation Cost + Rework Cost +
Maintenance Cost

各项成本应定义清晰口径，避免重复统计。


8.9 验证结果分类

     Validated：在明确适用范围内获得足够证据；

     Partially Validated：部分场景获得支持；

     Inconclusive：证据不足；

     Rejected：证据表明机制没有预期价值或产生明显负面影响；

     Needs Revision：方向可能合理，但定义或实施方式需要修订。

任何结论都必须绑定适用范围。


8.10 失败结果与变更管理




失败结果不应隐藏。应分析假设、流程、Agent 职责、模型工具能力、团队条件、治理成本和替代方案。

方法论变更应记录：

     ChangeId；

     AffectedVersion；

     ChangeType；

     ProblemDescription；

     ChangeProposal；

     EvidenceReferences；

     ImpactAssessment；

     CompatibilityImpact；

     ApprovalRecord；

     ReleaseVersion。

核心规范变更应进行兼容性分析，说明对既有团队、工件和流程的影响。


8.11 标准化与生态建设

逐步形成核心规范、生命周期指南、Agent
协作规范、原型管理规范、工程治理规范、标准工件、成熟度指南、案例库和试点报告模板。

工具生态可集成 IDE、模型和 Agent
平台、代码仓库、需求管理、测试、CI/CD、安全扫描和可观测性平台。集成围绕标准工件和流程接口展开，不绑定单一厂商。


8.12 本章总结

HPD-AI 的长期价值不在于定义一套新的 Agent 使用方式，而在于建立一套能够被实施、验证、评价和持续演进的 AI
软件研发工程体系。

方法论定义研发方式，标准工件承载研发知识，Agent 协同执行研发任务，工程治理控制研发风险，实践证据驱动方法论持续演进。

HPD-AI 的目标不是让软件研发完全自动化，而是让 AI 参与的软件研发过程更加可控、可验证、可追溯、可维护。




附录规划

附录 A：核心术语与概念定义

建议统一定义：HPD-AI、Hybrid Prototype-Driven、Exploration Track、Engineering Track、Independent Challenger、Governance Control
Plane、Engineering Execution Plane、Prototype、Gate、Risk Level、Uncertainty Level、Agent Role、Track、Autonomy、Maturity
Level、Evidence、Waiver 等。


附录 B：标准研发工件及模板

建议纳入：

     PrototypeSpecification；

     PrototypeValidationReport；





     EngineeringProposal；

     EngineeringDecision；

     AgentTask；

     AgentHandoff；

     AgentReview；

     ConflictRecord；

     ADR；

     MethodologyValidationReport；

     ChangeRecord；

     ReleaseRecord。


附录 C：典型研发场景案例

建议使用多厂商电子秤 SDK 接入作为贯穿案例，展示需求不确定性识别、原型验证、STA/COM 线程约束实验、接口与架构收敛、正
式工程实现、测试和生产治理。案例应区分真实项目事实、实验结果和方法论示例，不得虚构验证数据。


# 第五轮架构评审结论与全书统一规范
## Final Architecture Baseline — Normative Addendum

本部分是第五轮评审形成的规范性修订。若前文历史草案中的表述与本部分冲突，以本部分为准。该规则用于避免逐章重写时出现版本分叉；后续发布时应将本部分条款分别合并到对应章节。

## 1. 第五轮评审结论

第五轮检查覆盖概念一致性、生命周期、Gate、双轨并行、Agent 权限、工件版本、证据追溯、成熟度和企业实施边界。结论如下：

| 检查项 | 结论 | 最终规范 |
|---|---|---|
| U/R/A/M 等级 | 通过，统一命名 | U0-U3、R1-R4、A0-A3、M1-M5，语义独立 |
| 双轨与七阶段 | 通过，需明确关系 | Track 是组织方式，Stage 是生命周期活动，两者正交 |
| Gate 与阶段 | 通过，需修正映射 | Gate 按适用条件触发，不要求每个任务机械经过全部 Gate |
| Gate 与审批 | 需严格区分 | GateDecision 是检查结论；ApprovalRecord 是授权记录 |
| Agent 自主与权限 | 通过 | Autonomy 与 Permission 独立 |
| 中央编排 Agent | 通过，限制自动化边界 | 仅按预批准策略处理符合条件的低风险门禁 |
| 工件状态 | 需拆分维度 | LifecycleStatus、ValidationStatus、Disposition、Validity 分离 |
| 版本和失效 | 通过，补充规则 | 版本不可覆盖；变更触发影响分析，不自动级联失效 |
| 成熟度评价 | 需强化证据约束 | M1-M5 评价必须有证据和硬性门槛 |
| 方法论效果 | 不作未经验证的承诺 | H1-H7 仍为试点假设 |

## 2. 全书唯一概念基准

### 2.1 四套等级定义

| 维度 | 等级 | 定义 | 评价对象 |
|---|---|---|---|
| 不确定性 Uncertainty | U0-U3 | 对业务、需求、技术或架构未知程度的判断 | 需求、假设、问题 |
| 风险 Risk | R1-R4 | 发生错误或失败后的影响及暴露程度 | 任务、变更、决策、运行活动 |
| Agent 自主等级 Autonomy | A0-A3 | Agent 在特定任务中可自主规划和执行的程度 | Agent 任务授权 |
| 组织成熟度 Maturity | M1-M5 | 组织采用 HPD-AI 的流程、治理和持续改进能力 | 团队、组织或项目群 |

**U 与 R 不允许自动换算。** U3 不自动等于 R4；U0 也不意味着低风险。U 用于决定需要消除哪些未知，R 用于决定验证、审批和控制强度。

#### U0-U3 判定参考

- U0：需求、约束和实现路径明确，有成熟模式或充分证据；
- U1：主体明确，仅少量边界、实现细节或局部依赖未知；
- U2：存在多个重要未知、替代方案或复杂外部依赖；
- U3：关键业务价值、技术可行性或核心架构假设尚未成立。

U 等级应记录判断理由和待验证假设，不应仅以数字代替说明。

#### R1-R4 判定参考

风险等级至少综合 Impact、Likelihood、Reversibility、Exposure：

- R1：影响范围小、容易发现和回滚，损失可控；
- R2：存在局部业务或技术影响，需要明确验收、测试和责任人；
- R3：可能影响关键模块、重要数据、核心业务流程或较大用户范围，必须独立验证和人类审批；
- R4：可能造成重大业务中断、数据损坏、严重安全/合规后果或难以逆转的影响，必须专项评审、独立验证、明确授权的人类审批及生产控制。

风险评估应由任务责任人提出，并由与风险相称的责任主体复核。Agent 可以辅助评估，不得自行把风险降级以绕过控制。

### 2.2 A0-A3 与 Permission

| 等级 | 名称 | 自主执行能力 |
|---|---|---|
| A0 | Advisory | 只分析、建议和生成方案，不直接执行变更 |
| A1 | Supervised | 按明确指令执行有限操作，关键动作前确认 |
| A2 | Bounded Autonomous | 在任务范围内自主拆解、规划和执行，越界时停止并升级 |
| A3 | Workflow Autonomous | 在已批准工作流中连续执行多个任务，仍受策略、审批和审计约束 |

Permission 是独立授权对象，至少约束 Resource、Action、Environment、Data、Time 五个维度。A3 不自动获得生产写权限；Permission 也不能因为 Agent 被降为 A1 而自动扩大。

### 2.3 M1-M5 组织成熟度

组织成熟度统一采用 M 前缀：

- M1 Assisted：AI 辅助研发，流程和决策主要由人类组织；
- M2 Structured：任务、工件、评审和基本质量规则结构化；
- M3 Collaborative：双轨多 Agent 协同，存在交叉验证和工件交接；
- M4 Governed：权限、审计、质量门禁、安全和责任体系化；
- M5 Adaptive：基于可复核证据持续优化流程和治理策略。

M5 不代表完全自治；组织成熟度不能用来推导 Agent 的 A 等级或 Permission。

## 3. 双轨、阶段与 Gate 的正交关系

### 3.1 三个概念不可混用

- **Track**：谁以什么协作组织方式参与研发。只有 Exploration Track 和 Engineering Track 两条研发轨道。
- **Stage**：当前执行单元正在进行哪些生命周期活动。七阶段为 Discovery、Prototyping、Validation、Design、Engineering、Delivery、Evolution。
- **Gate**：在特定风险和变更条件下，是否允许进入下一项受控活动或生产状态的决策点。

同一 LifecycleExecutionUnit 可以同时具有多个 CurrentActivities，例如 Validation 与 Engineering 预研并行。不得用单一 CurrentStage 字段表达全部活动状态。

### 3.2 Gate 的适用条件与映射

| Gate | 核心问题 | 典型触发点 | 最低检查内容 |
|---|---|---|---|
| G0 原型立项 | 是否值得开展该原型/实验？ | Discovery 结束、进入受控原型活动前 | 目标、假设、范围、时间盒、风险、资源 |
| G1 原型验证 | 证据是否支持假设和结论？ | Validation 形成结论时 | 预设标准、场景、结果、证据、限制 |
| G2 方案收敛 | 推荐方案是否足以作为工程设计基线？ | Design 形成推荐方案时 | 替代方案、架构影响、限制、风险和验收 |
| G3 工程准入 | 是否满足正式工程实施条件？ | 原型成果/方案进入正式工程基线前 | 架构、代码策略、测试、安全、可维护性、技术债务 |
| G4 生产交付 | 是否授权部署到目标生产环境？ | 每次生产发布或重大变更前 | 制品、测试、安全、回滚、监控、审批和责任人 |

Gate 不是每个任务都必须完整经过的流水线。对于 U0 且风险低、已有成熟方案的任务，可以不创建原型，不触发 G0/G1，但仍需满足适用的工程和生产质量控制。G3 是正式工程准入，不禁止工程轨道在 G3 前开展不进入生产基线的技术预研。G4 是生产发布授权，不代表发布后的观察和事件响应结束。

### 3.3 风险驱动的审批与挑战矩阵

| 风险 | 验证与挑战 | Gate 决策 |
|---|---|---|
| R1 | 轻量自检、自动化规则或抽样检查 | 可由预先批准的规则自动通过 |
| R2 | 角色分离或有记录的独立检查；检查范围明确 | 指定责任人确认；仅确定性、可回滚、低影响检查可自动化 |
| R3 | 必须独立验证并保留证据 | 人类责任人审批；相关 QA/安全/技术负责人按领域参与 |
| R4 | 独立验证、专项评审、完整证据，必要时不同模型/工具/专家 | 明确授权的人类审批；必要时多方会签，禁止中央编排 Agent 自动批准 |

R1/R2 的“轻量挑战”不意味着可以省略必要验证。风险级别越高，验证独立性、证据充分性和人类参与程度越高。

## 4. GateDecision、ApprovalRecord 与 Waiver

### 4.1 GateDecision 与 ApprovalRecord

GateDecision 是对检查结果的记录；ApprovalRecord 是具备授权资格的主体作出的批准记录。两者语义独立，不可互相替代。

GateDecision 的结果统一为：
- Pass：适用检查满足；
- ConditionalPass：允许在明确条件下继续，但条件必须有责任人、期限和验证方式；
- Rework：需要修改或补充验证后重新提交；
- Reject：当前方案或请求不接受；
- Waived：仅对明确允许豁免的非强制检查项实施受控豁免。

ApprovalRecord 至少记录 Approver、ApprovalScope、ApprovedObjectRefs、Conditions、RiskAcceptance、ApprovalTime、ExpiryTime 和 PolicyVersion。

### 4.2 ConditionalPass 超期处理

ConditionalPass 不得无限期有效。每个条件必须有 ConditionId、Owner、DueDate、VerificationMethod 和 Status。

- 条件按期完成：由指定责任人验证关闭；
- 条件未按期完成：自动标记为 Overdue，并暂停依赖该条件的后续受控动作；
- 超期后不得自动将原 GateDecision 改写为 Rework；应由责任人重新评估，形成新的 GateDecision（Pass、Rework、Reject 或重新授权的 ConditionalPass）；
- 若条件涉及安全、数据正确性或生产风险，未关闭前不得进入相关生产动作。

### 4.3 Waived 的硬边界

Waived 必须包含理由、适用范围、风险、补偿控制、批准人、有效期和撤销条件。不得豁免组织或法律法规规定的强制安全要求、关键正确性要求、数据保护底线或生产发布必要条件。Waiver 不能由被评估 Agent 或中央编排 Agent 自行批准。

## 5. Artifact、Evidence、Decision、Execution 统一数据模型

### 5.1 四类对象

- Artifact：有稳定身份、版本和生命周期的研发成果或正式记录；
- Evidence：支持验证、评审和决策的可复核证据；
- Decision：基于规则、工件和证据形成的判断；
- Execution：任务、工具调用、构建、测试和部署等实际执行过程。

测试报告是 Artifact；原始测试日志、截图、指标和扫描输出是 Evidence；Gate 结果是 Decision；执行测试的 AgentTask 和工具调用是 Execution。

### 5.2 ArtifactBase 最低契约

所有 Artifact 统一采用基础元数据 + 类型专属 Schema：

| 字段 | 规则 |
|---|---|
| ArtifactId | 全局唯一且不可变 |
| ArtifactType | 受控类型名称 |
| Version | 工件自身不可变版本 |
| LifecycleStatus | 对应类型的生命周期状态 |
| Owner | 明确责任主体 |
| CreatedAt / UpdatedAt | 时间戳 |
| RequirementRefs | 需求及固定版本引用 |
| RelatedArtifactRefs | 带关系类型和版本的引用 |
| EvidenceRefs | 证据引用 |
| DecisionRefs | 决策引用 |
| SchemaVersion | 工件契约版本 |
| IntegrityRef | 可选内容哈希/制品摘要 |

RiskLevel、UncertaintyLevel 等按工件适用性定义为类型扩展字段，不要求所有工件机械填充。

### 5.3 版本规则

采用**不可变递增修订号**作为通用逻辑版本（例如 1、2、3 或 1.0、1.1、2.0），不强制所有工件采用语义化版本。代码提交哈希、容器镜像摘要、构建号等作为实现制品的不可变定位信息，不替代 Artifact Version。

- ArtifactId 不变，Version 递增；
- 新版本不得覆盖旧版本；
- Requirement Version 与 Artifact Version 分开；
- Gate、验证、审批和审计必须固定引用当时的版本；
- “latest”仅可用于非决策性展示，不能作为正式证据或审批引用；
- SchemaVersion 用于契约结构演进，与业务工件 Version 分离。

### 5.4 Evidence 独立管理

Evidence 应作为可独立引用和校验的对象，而不是只有一个自由文本 URL。最低信息包括 EvidenceId、EvidenceType、Source、CapturedAt、RelatedTask、RelatedArtifactVersions、Environment、IntegrityHash（适用时）、AccessClassification、RetentionPolicy。

小规模团队可先以受控文件/对象存储加元数据清单落地；企业级实施可使用证据仓库。无论存储方式如何，证据必须可定位、可校验、权限受控并具备保留策略。

### 5.5 工件关系类型

- References：引用指定工件版本；
- DerivedFrom：由指定输入派生；
- DependsOn：运行或有效性依赖；
- Supersedes：替代旧工件；
- ValidatedAgainst：在指定需求、环境、配置或基线下验证。

每条关系必须有关系类型和固定版本。不得用模糊 Related 字段代替关键追溯关系。

## 6. 状态模型与有效性模型

### 6.1 状态维度分离

Artifact 不采用一个状态字段表达所有含义。至少区分：

- LifecycleStatus：Draft、Active、Closed、Archived 等生命周期状态；
- ValidationStatus：NotValidated、InProgress、Passed、Failed、Inconclusive；
- Disposition：Pending、Accepted、Rejected、Superseded；
- Validity：Valid、NeedsAssessment、NeedsRevalidation、Invalid、Superseded。

这些字段的可用值由工件类型 Schema 约束，不要求每种工件都具有所有维度。

### 6.2 原型状态

原型生命周期：Draft → Active → Closed → Archived。  
验证状态：NotValidated → InProgress → Passed / Failed / Inconclusive。  
处置结果：Pending → Accepted / Rejected / Superseded。

验证通过不等于进入工程；进入正式工程必须经过方案收敛和 G3 工程准入。Failed 或 Inconclusive 可以在明确新版本和新验证范围后重新开启验证。

### 6.3 需求变更与有效性传播

需求变更必须产生新 Requirement Version，并触发 Impact Analysis。分析影响范围后，对下游工件作出 Valid、NeedsAssessment、NeedsRevalidation 或 Invalid 判断。不得自动级联失效，也不得默认旧证据继续有效。

```mermaid
flowchart TD
    N[Requirement 新版本] --> I[Impact Analysis]
    I --> A[识别受影响工件与固定版本]
    A --> V{适用性判断}
    V -->|不受影响| OK[保持 Valid]
    V -->|证据不足| NA[NeedsAssessment]
    V -->|验证条件变化| RV[NeedsRevalidation]
    V -->|已不适用| INV[Invalid]
    NA --> H[责任人评估]
    H --> OK
    H --> RV
    RV --> T[重新验证 / 重新评审]
```

## 7. LifecycleExecutionUnit 与任务状态

### 7.1 LifecycleExecutionUnit

LifecycleExecutionUnit（LEU）是组织一项研发目标及其并行活动的治理单元。最低字段：
- ExecutionUnitId、Title、Owner；
- RequirementRefs；
- CurrentActivities（集合，不是单值阶段）；
- ApplicableGates；
- RiskLevel、UncertaintyLevel；
- ArtifactRefs、DecisionRefs；
- ExecutionStatus。

一个项目可以包含多个 LEU；一个 LEU 可以同时运行 Prototyping、Validation、Engineering 等活动。不得将 LEU 的状态简化为单一 CurrentStage。

### 7.2 AgentTask 状态与执行尝试

AgentTask 状态：Created、Authorized、Running、AwaitingApproval、Blocked、Failed、Completed、Rejected、Cancelled。Paused/Resumed 可作为运行事件；Retry 作为 Attempt 记录，而不是抹除旧状态。

每次 Attempt 记录开始结束时间、输入版本、权限策略版本、工具调用、输出版本、结果和失败原因。Completed 仅代表执行结束，不代表成果质量通过；任务成功与工件验收是两个独立判断。

## 8. 中央编排 Agent 与权限治理

### 8.1 自动门禁允许范围

中央编排 Agent 可以按预先批准、版本化且不可由其自行修改的策略，自动执行 R1 及限定范围内的 R2 确定性门禁。R2 自动门禁必须同时满足：
- 检查规则客观、可重复；
- 影响范围有限且可回滚；
- 不涉及生产数据破坏、敏感数据导出或不可逆操作；
- 策略已由指定人类策略负责人批准；
- 有明确的失败阻断、升级和审计路径。

R3/R4 不得由中央编排 Agent 自动批准。中央编排 Agent 不得修改策略、扩大 Permission、隐藏失败证据、篡改任务结果或将未经 G3 准入的原型标记为正式工程成果。

### 8.2 三层治理控制

```mermaid
flowchart TB
    H[人类治理责任人] --> P[Policy Layer 策略定义]
    P --> E[Enforcement Layer 强制执行]
    A[Agent / Tool / CI-CD] --> E
    E -->|允许| X[受控执行]
    E -->|拒绝或需审批| B[阻断 / 人工审批]
    X --> U[Audit & Evidence Layer]
    B --> U
    U -.策略复审与改进.-> P
```

Permission 必须由工具代理、执行环境、仓库/云权限、命令沙箱或其他实际控制点执行。仅在 Prompt 中写“不得访问”不构成有效权限控制。

## 9. 全书统一架构图与流程图

### 9.1 HPD-AI 五层架构

```mermaid
flowchart TB
    M[方法论核心层<br/>原则 / U-R-A-M / 责任边界]
    O[研发组织层<br/>双轨 / Role / Independent Challenger]
    L[生命周期执行层<br/>七阶段 / LEU / AgentTask / Artifact]
    G[工程治理层<br/>Permission / Gate / QA / Security / Audit]
    E[度量与演进层<br/>Evidence / Metrics / Maturity / Change]
    M --> O --> L --> G --> E
    E -.实践反馈.-> M
```

### 9.2 双轨多 Agent 架构

```mermaid
flowchart TB
    H[人类治理层：目标、审批、风险接受、最终责任]
    C[中央编排 Agent：拆分、路由、依赖、状态、规则内自动门禁]
    subgraph EX[探索轨道 Exploration Track]
      RQ[需求 Agent]
      PT[原型 Agent]
      SV[验证 Agent]
      SO[方案探索 Agent]
    end
    subgraph EN[工程轨道 Engineering Track]
      AR[架构 Agent]
      DEV[开发 Agent]
      QA[质量 Agent]
      TS[测试 Agent]
    end
    IC[Independent Challenger：横向挑战，不是第三轨道]
    GOV[Policy / Enforcement / Audit]
    H --> C
    C <--> EX
    C <--> EN
    EX <--> |工件交接 / 反馈 / 交叉验证| EN
    IC -.独立反证.-> EX
    IC -.独立反证.-> EN
    H --> GOV
    C --> GOV
    GOV --> EX
    GOV --> EN
```

### 9.3 七阶段与双轨并行

```mermaid
flowchart LR
    D[Discovery] --> P[Prototyping] --> V[Validation] --> S[Design] --> E[Engineering] --> DL[Delivery] --> EV[Evolution]
    EV -.需求变化.-> D
    EV -.关键假设失效.-> P
    EV -.设计问题.-> S
    EV -.实现缺陷.-> E
    subgraph X[探索轨道贯穿]
      X1[需求澄清 / 原型 / 场景验证 / 方案探索]
    end
    subgraph Y[工程轨道贯穿]
      Y1[架构约束 / 实现 / 测试 / 交付 / 运维准备]
    end
    X <--> Y
```

### 9.4 Gate 决策流程

```mermaid
flowchart TD
    S[活动或变更提交] --> R[评估 U 与 R]
    R --> G{是否触发 Gate}
    G -->|否| N[按适用工程规范执行]
    G -->|是| E[收集工件、证据和评审]
    E --> I[独立性要求按风险确定]
    I --> D{决策结果}
    D -->|Pass| P[允许进入适用后续活动]
    D -->|ConditionalPass| C[登记条件、责任人和期限]
    D -->|Rework| W[修改后重新提交]
    D -->|Reject| X[终止当前方案或请求]
    D -->|Waived| V[核对豁免资格、补偿控制和审批]
    C --> T[跟踪条件并复核]
    V --> P
```

### 9.5 全生命周期追溯

```mermaid
flowchart TD
    REQ[Requirement + Version]
    SPEC[PrototypeSpecification]
    PRO[PrototypeArtifact + Version]
    VAL[PrototypeValidationReport + Evidence]
    EP[EngineeringProposal]
    ADR[ADR / Architecture Baseline]
    TASK[AgentTask / Execution]
    CODE[Code Change / Build Artifact]
    TEST[TestReport + Evidence]
    SEC[SecurityAssessment + Evidence]
    GD[GateDecision]
    APR[ApprovalRecord]
    REL[ReleaseRecord]
    OPS[OperationalIncident / Feedback]
    REQ --> SPEC --> PRO --> VAL --> EP --> ADR
    EP --> TASK --> CODE
    CODE --> TEST
    CODE --> SEC
    TEST --> GD
    SEC --> GD
    GD --> APR --> REL --> OPS
    OPS -.反馈与新版本.-> REQ
```

## 10. 成熟度评价规则

### 10.1 八个维度与证据

Methodology、Prototyping、Agent Collaboration、Engineering Standards、Quality Assurance、Governance & Security、Metrics & Traceability、Continuous Evolution 八个维度均采用 0-5 级证据评分。

评分必须说明：
- 评价范围和时间窗口；
- 评分标准与权重；
- 证据来源及版本；
- 抽样方式和覆盖率；
- 评价人及利益冲突；
- 未满足项和改进计划。

### 10.2 成熟度等级门槛

综合分仅用于辅助判断，不可单独决定 M 等级。建议采用“维度门槛 + 关键控制硬门槛 + 综合分”的方式。任何生产权限失控、重大审计缺失、强制安全要求不满足或高风险未经授权发布等缺陷，都阻止组织认定为 M4/M5，直至问题关闭并经复核。

V0.1 不规定通用行业权重或固定分数线。组织可定义本地权重，但必须在评价前冻结，并在报告中披露。分数区间属于待试点校准的设计假设。

## 11. 企业实施约束与落地路径

### 11.1 ID 与命名空间

企业实施采用组织/项目命名空间 + 全局唯一 ID，或 UUID/ULID 等全局唯一标识。展示编号可使用 `ORG-PROJ-TYPE-SEQ`，但不得只依赖可能冲突的短编号。策略、Schema、工件、执行单元均需独立版本。

### 11.2 推荐实施分层

- 个人/小团队：Markdown/YAML/JSON 工件、Git 版本、文件证据目录、人工 Gate 记录；
- 中型团队：模板仓库、PR 检查、CI 测试、权限分组、工件索引和审计日志；
- 企业组织：集中策略管理、身份与权限集成、证据仓库、跨项目命名空间、审计留存、成熟度评价和变更控制。

不要求一次性建设平台。先建立语义和契约，再按需要自动化。

### 11.3 核心规范不可裁剪项

任何规模的实施均不得取消：
- 原型与正式工程逻辑隔离；
- 最小权限和明确授权；
- 关键变更的版本追溯；
- 适用的测试和质量底线；
- 高风险人类审批；
- 失败、豁免和风险接受记录；
- 对生产发布和回滚的责任定义。

## 12. 第五轮最终评审遗留项

以下不是阻止本版作为架构终稿基线的未决冲突，而是 V0.2/V0.3 需要通过实施规范和试点进一步校准的事项：

1. 各组织具体 R1-R4 数值阈值及风险矩阵；
2. 各工件类型的完整 JSON Schema / YAML Schema；
3. Evidence 存储、保留周期和访问分级的具体技术实现；
4. 不同组织的成熟度权重、评分锚点和分数区间；
5. R2 自动门禁白名单及策略审批角色；
6. 各类 Gate 的行业/系统特定检查清单；
7. 试点中 H1-H7 的测量口径和统计方法。

这些事项属于配置、实施或实证校准，不应再以模糊概念留在核心方法论定义中。

---

# 附录 D：核心工件契约模板

## D.1 ArtifactBase

```yaml
artifactId: "ORG-PROJ-ART-000001"
artifactType: "PrototypeValidationReport"
version: "1"
schemaVersion: "1.0"
lifecycleStatus: "Closed"
owner: "RoleOrPerson"
createdAt: "2026-11-19T10:00:00Z"
updatedAt: "2026-11-19T10:30:00Z"
requirementRefs:
  - artifactId: "ORG-PROJ-REQ-000001"
    version: "2"
relatedArtifactRefs: []
evidenceRefs: []
decisionRefs: []
integrityRef: "sha256:..."
```

## D.2 GateDecision

```yaml
decisionId: "ORG-PROJ-GATE-000001"
gateType: "G3"
executionUnitId: "ORG-PROJ-EU-000001"
decisionResult: "ConditionalPass"
riskLevel: "R3"
requirementRefs:
  - artifactId: "ORG-PROJ-REQ-000001"
    version: "2"
artifactRefs:
  - artifactId: "ORG-PROJ-ENG-000001"
    version: "1"
evidenceRefs:
  - evidenceId: "ORG-PROJ-EVD-000001"
reviewRefs: ["ORG-PROJ-REV-000001"]
approvalRefs: ["ORG-PROJ-APR-000001"]
conditions:
  - conditionId: "C-001"
    description: "补充并发异常测试"
    owner: "QA"
    dueDate: "2026-11-30"
    verificationMethod: "TestReport"
    status: "Open"
policyVersion: "1.2"
decisionOwner: "TechLead"
decisionTime: "2026-11-19T10:00:00Z"
```

## D.3 AgentTask

```yaml
taskId: "ORG-PROJ-TASK-000001"
agentId: "agent-test-01"
role: "Test"
track: "Engineering"
autonomyLevel: "A2"
permissionPolicyId: "PERM-TEST-DEV-01"
inputArtifactVersions:
  - artifactId: "ORG-PROJ-CODE-000001"
    version: "3"
taskObjective: "执行断连与重连测试"
executionStatus: "Completed"
attempts:
  - attempt: 1
    status: "Failed"
  - attempt: 2
    status: "Completed"
outputArtifactVersions:
  - artifactId: "ORG-PROJ-TEST-000001"
    version: "1"
```

## D.4 EvidenceReference

```yaml
evidenceId: "ORG-PROJ-EVD-000001"
evidenceType: "TestLog"
source: "CI-Run-12345"
capturedAt: "2026-11-19T10:00:00Z"
relatedTaskId: "ORG-PROJ-TASK-000001"
relatedArtifactVersions:
  - artifactId: "ORG-PROJ-CODE-000001"
    version: "3"
environment: "Test"
integrityHash: "sha256:..."
accessClassification: "Internal"
retentionPolicy: "ProjectPolicy"
```

---

# R3 修订记录

| 修订项 | R2 问题 | R3 处理 |
|---|---|---|
| 术语一致性 | 正文存在自主等级与成熟度等级的旧命名 | 全文统一为 A0-A3、M1-M5；不保留旧编号别名 |
| 原型状态 | 单链状态机混淆生命周期、验证和处置 | 改为 LifecycleStatus、ValidationStatus、Disposition 三维正交模型 |
| 流程正确性 | 缺少让规则差异、边界错误和未覆盖分支可见的方法 | 新增 Rule Diff、Boundary-first、Coverage Visibility、Expected vs. Actual |
| 原型晋级 | 被验证逻辑与实验脚手架边界不清 | 明确 Subject Logic 与 Validation Harness；知识晋级与代码晋级分开评估 |
| 实施尺度 | M1-M2 工件要求偏重 | 新增三个核心工件的最小实践及按风险渐进启用规则 |

# 终稿状态与版本说明

**版本：HPD-AI V0.1-R3**  
**版本名称：第六轮结构性修订稿（Structural Revision）**  
**状态：本轮结构性修订完成，待进入流程规范化和试点验证阶段。**

本版本在 R2 基线上完成全书 U/R/A/M 命名清理、原型三维状态重构、流程正确性验证方法、被验证逻辑与验证逻辑边界、M1-M2 最小可行实践，并同步修订成熟度评分证据和相关附录。

本版本仍是 V0.1 方法论架构终稿，不是已经通过行业试点认证的 V1.0 标准。H1-H7、成熟度分数区间、具体风险阈值和自动化策略仍需在 V0.2-V0.5 阶段通过实施和证据校准。

**全书最终原则：低确定性领域快速原型化，高确定性领域工程化；探索与工程双轨并行；Agent 在明确权限内自主执行；关键决策基于版本化工件和可复核证据；风险越高，独立验证与人类治理越严格；方法论效果由实践证据证明。**
