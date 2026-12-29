<h1 align="center">
  <img src="app/assets/app-icon.png" width="50" align="absmiddle" alt=""> AIPM Workbench
</h1>

<p align="center">ORVYN 是面向产品经理的 macOS 研发工作台，支持逐步检查和验收 Agent 的产物。</p>

<p align="center">
  <a href="https://bailu-04.github.io/#case-aipm"><img src="docs/readme/tryCase.svg" alt="验收一份 PRD，打开作品集交互演示" width="134"></a>&nbsp;
  <a href="https://bailu-04.github.io/AIPM-Workbench/"><img src="docs/readme/openProject.svg" alt="任务回放" width="110"></a>
</p>

<p align="center"><strong><a href="https://github.com/BAILU-04/AIPM-Workbench/releases/download/v0.4.1/AIPM-Workbench-0.4.1-macOS-arm64.dmg" title="ORVYN 0.4.1 · Apple 芯片 · macOS 14+ · 未公证">下载 Mac 版 ↓</a></strong> · <a href="docs/PRODUCT.md">产品设计</a> · <a href="#可以交给-orvyn-的工作">工作区</a> · <a href="docs/EVIDENCE.md">验收记录</a> · <a href="#验证与运行">运行说明</a></p>

## Agent 完成任务，谁来验收？

<a href="https://bailu-04.github.io/#case-aipm"><img align="right" width="36%" src="https://raw.githubusercontent.com/BAILU-04/BAILU-04/dba172decfb794a51b8f35b17a747550238a8a55/assets/demos/aipm.gif" alt="AIPM Workbench · 对比两种处理规则，新增 2 项缺失提示，复核改动并对照两版 PRD。"></a>

<sub><strong>柴佳丽</strong>　/　项目发起人、AI 产品经理</sub>

**我遇到的问题**　Agent 说“已完成”，我还得翻聊天记录、找文件、核对测试结果。尤其是需求刚改过时，很难判断上一版的验收结论还能不能用。

**我设计的验收流程**　我发起了这个项目，梳理出 <strong>17 条需求</strong>，将研发拆成六个阶段。程序记录运行结果和产物，验收人看过证据后再决定继续、修改或暂停。

**版本验证**　Agent Blueprint 从 V1 推进到 V2，完成两次运行，旧版输出仍可查看。静态审阅保留了 <code>needs_review</code> 标记。即使程序跑完，用户也能看见这份代码仍待复核。

**亲手复核**　在验收标准末尾补一句“导出前必须提示 2 项缺失”。页面会标出新增的“必须”和“2 项”，撤销刚才的勾选。重新验收后，可以[逐字对比两版标准](app/criteria-review.mjs)。桌面端保存文档前也会提示关键变化。

**[打开访谈纪要验收演示 →](https://bailu-04.github.io/#case-aipm)**

<br clear="all">

### 一句缺少负责人的需求，该进开发排期吗？

> 周五前小林要交新版原型。登录页文案也要改。

第二句没有负责人和截止日。让 AI 顺着上文填写，可能把任务错派给小林。删掉这一句，又会漏掉一项真实需求。我设计的规则是让 AI 只提取原话里明确的信息，验收人根据文档用途决定怎样处理缺项。

| 这份文档接下来要做什么 | 我给出的选择 | 验收时核对 |
| --- | --- | --- |
| 评审需求，防止遗漏 | 保留并标记 | 两条需求都在，文案任务的负责人和日期显示为“待确认” |
| 安排开发，避免错派 | 暂存到待确认区 | 只有原型进入执行清单，文案任务仍可找回 |

> **改动之后还要再确认一次。** 在演示里勾选“验收标准符合我的要求”，再改写验收标准。原勾选会取消，避免新版本沿用旧结论。

**验证范围**　上面是示例访谈，页面使用预设内容。真实开发流程已验证起始阶段的读取、评分维度和报告工具。六个阶段的完整人工验收仍待记录。两次运行来自独立的 Blueprint 任务。[查看验证记录](docs/EVIDENCE.md) · [查看全部工作区](#可以交给-orvyn-的工作)

## 从一个需求，推进到实际产物

ORVYN 是一款面向 AI 产品经理的桌面 AI 研发助手，基于 Pi Agent 与 DeepSeek API 构建。它把产品工作里的对话、文件和执行组织在同一个应用中。选择项目目录，告诉 Agent 要完成什么，它可以读取资料、修改代码和运行命令；获得授权后，还能读取支持的应用界面，执行点击与输入。

产品开发、公司调研和视频等复杂任务各有专用页面。用户能在工作台里看进度、检查文件和报告、播放视频，并在原项目中继续修改。

<img src="docs/assets/overview.png" alt="ORVYN 实际主界面，独立演示工作区" width="100%" />

我负责产品定位、需求选择、交互设计和迭代验收，并借助 AI 编程工具整合各模块。工作台负责权限、任务状态和业务适配，Pi 提供 Agent 执行能力。各组件的来源与许可见[第三方说明](THIRD_PARTY_NOTICES.md)。

## 它怎样把任务往下做

### 场景一 · 从 Agent 方案到代码迭代

用户提出产品目标，工作台整理方案并生成代码骨架。用户打开文件、运行检查，再提出新需求，继续推进版本。

| 环节 | 工作台提供的支持 | 已有验证 |
| --- | --- | --- |
| 方案 | 产品目标、能力划分、待确认问题 | 产品方案与代码流程保留 |
| 代码 | 生成代码骨架，打开真实目录和文件 | 已有生成代码记录 |
| 运行 | 在当前产品上执行并查看结果 | 既有示例完成两次运行 |
| 迭代 | 新需求推动升版，保留旧结果 | 既有示例推进至 V2，V1 输出保留 |

[在介绍页逐步查看任务回放 →](https://bailu-04.github.io/AIPM-Workbench/#replay) · [核对匿名技术摘要 →](docs/evidence/verified-capabilities.json)

<details>
<summary><strong>另一项验证 · 在 TextEdit 输入并读回内容</strong></summary>

### 场景二 · 在电脑上完成具体操作

已有 TextEdit 验证按以下顺序执行，动作后重新观察，最后保留截图。

```text
找到目标应用 → 读取窗口 → 点击控件 → 再次读取
            → 输入内容 → 读回核对 → 捕获截图
```

主聊天中的文件与终端工具可以处理已有项目。桌面工具接入 macOS 辅助功能、窗口截图和本机 OCR，用于支持的应用操作。[查看实际记录与范围 →](docs/EVIDENCE.md)

</details>

## 可以交给 ORVYN 的工作

<details>
<summary><strong>八个工作区的输入、执行方式与产物</strong></summary>

| 工作区 | 你提供什么 | 工作台怎样推进 | 你能查看什么 |
| --- | --- | --- | --- |
| **AI Coding 与电脑操作** | 项目目录、代码修改或具体操作任务 | 读取、搜索、编辑、执行命令；观察后操作支持的应用 | 文件、命令结果、执行详情、窗口截图 |
| **AI 产品开发** | 想法或 Word / PDF / Markdown PRD | 六阶段推进，按阶段读取手册，真人核对后继续 | PRD、代码、测试证据、预览、评分与阶段文件 |
| **Agent Blueprint** | Agent 产品目标、方案或已有项目 | 方案、骨架、差距检查、运行和升版；查看 17 个组件 | 产品方案、代码骨架、运行与历史版本 |
| **公司与客户调研** | 公司名称、拜访目标、链接和补充材料 | 三种模式与三档深度，记录来源，在同一 Pi 会话补充 | 报告、来源账本、缺口、版本与离线 HTML |
| **视频创作** | 需求、风格、时长、画幅和素材 | 同项目讨论与分镜，模型创作交接本地制片 | 分镜、源码、内嵌成片、历史版本与导出包 |
| **GEO 内容运营** | 客户事实、来源、关键词和选题 | 形成主稿，适配头条、搜狐、知乎、36氪，人工审阅 | 主稿、平台稿件、审核记录与九文件导出包 |
| **产品梳理与文档** | 想法、用户问题和已有证据 | 整理需求池、竞品、MVP、立项与 PRD，阶段确认 | 可编辑文档、证据与历史版本 |
| **大肥鱼后台** | 独立云端连接、账号和模型配置 | 经 SSH 隧道进入云端 AstrBot 原版后台 | 可继续管理的后台与连接状态 |

</details>

介绍页中的八张功能卡可以打开输入、执行方式、产物与实际界面说明。主要业务共用模型配置，大肥鱼保留独立的远程凭据。

## 六阶段产品开发

<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/readme/reviewStagesMobile.svg">
    <img src="docs/readme/reviewStages.svg" width="100%" alt="从 PRD 体检到收尾的六个阶段，各阶段分别检查需求缺口、技术方案、测试证据、页面预览、部署条件和交付清单。">
  </picture>
</p>

<details>
<summary><strong>查看纯文字流程</strong></summary>

```text
PRD 体检 → 技术适配 → 后端 MVP → 正式前端 → 上线部署 → 收尾
```

</details>

从想法开始也可以导入现有 PRD。三份技术与部署手册在同一个流程中使用，阶段报告、决策和样例评分留在项目里。真实命令、测试与预览用于检查产物，用户核对后再确认推进。

<img src="docs/assets/development-project.png" alt="AI 产品开发，独立创建的访谈纪要助手演示项目，未运行模型" width="100%" />

主聊天适合直接处理选定目录，专用开发页提供阶段管理与人工确认。两者的阶段状态分别管理。

<details>
<summary><strong>模型选择、任务归属与人工确认</strong></summary>

## 让修改接得上结果

**一套主要模型连接。** 聊天、开发、调研、视频等主要业务使用已保存的 API 配置，各输入区可以选择 Flash / Pro。模型选择影响后续请求，正在执行的任务保留启动时模型。

**任务留在对应项目。** 公司调研和视频分别绑定持久会话。补充材料和后续修改回到原项目，已有产物、版本与执行记录可以继续查看。

**在工作台里检查结果。** 技术日志按需展开，产物按项目组织。视频支持内嵌播放、放大、进度拖动、全屏，以及指定历史版本后导出。

**执行与验收分开。** Harness 管理工具、权限、状态和限制。开发保留真人评分与阶段确认；媒体检查和用户认可分别判断。

</details>

## 更多实际界面

<table>
<tr><td width="50%"><strong>Agent Blueprint · 17 个组件与资料</strong><br><img src="docs/assets/blueprint-library.png" alt="Blueprint 组件资料实际页面" /></td><td width="50%"><strong>视频创作 · 讨论与作品在同页</strong><br><img src="docs/assets/video.png" alt="视频工作区实际页面" /></td></tr>
<tr><td><strong>GEO · 从事实到内容稿件</strong><br><img src="docs/assets/geo.png" alt="GEO 内容运营实际页面" /></td><td><strong>产品梳理 · 从需求到 PRD</strong><br><img src="docs/assets/discovery.png" alt="产品梳理与文档实际页面" /></td></tr>
</table>

截图来自真实启动的独立演示工作区，没有加载私人聊天、API 配置、简历或公司资料。演示项目用于展示界面，不包含虚构的生成成功记录。

## 我在项目中负责的产品工作

首批需求来自我的持续试用。我将配置分散、任务中断和结果难找的问题整理成需求和验收条件，形成了 [18 条初始评测用例](docs/PRODUCT.md)。下一轮我会用相同输入对比不同模型，记录任务是否完成、需要几次人工修改，以及耗时和费用。外部用户能否独立完成任务，仍需另行验证。

| 工作 | 具体内容 | 可展示的结果 |
| --- | --- | --- |
| 需求与范围 | 从持续试用中整理配置分散、流程断开、结果难找和执行中断问题 | 需求、验收条件与任务优先级 |
| 信息架构与交互 | 确定主聊天、侧栏和专页关系，统一视频制作与预览 | 当前工作台与任务场景页 |
| Agent 产品设计 | 选择 Pi，明确模型与宿主分工，设计配置、工具和任务控制 | Harness、业务适配与真实执行记录 |
| 评测与迭代 | 分开判断执行结果、产物质量与用户认可，持续处理失败 | 54 项自动化检查、匿名能力验证与评测规范初稿 |

[阅读详细产品案例](docs/PRODUCT.md) · [使用面试讲解与问答](docs/INTERVIEW.md)

## Agent Harness 架构

ORVYN 负责工具权限和任务状态。可用的工具、当前项目和历史会话共同限定了 Agent 的执行范围。

<details>
<summary><strong>桌面应用与 Agent 执行框架如何分工</strong></summary>

<img src="docs/assets/cover.svg" width="100%" alt="ORVYN · 让想法进入实际执行" />

```mermaid
flowchart TB
    U[用户任务与人工确认] --> UI[ORVYN 桌面 · 聊天与专用工作区]
    UI --> H[Harness 宿主控制]
    H --> S[会话 · 状态 · 权限 · 费用上界 · 产物]
    H --> P[Pi Agent 执行框架]
    P --> M[主要模型连接 · Flash / Pro]
    P --> T[文件 · 终端 · 受控电脑工具]
    H --> B[开发 · Blueprint · 调研 · 内容 · 视频]
    T --> O[实际文件和执行记录]
    B --> O
    O --> U
```

Pi 提供 Agent 执行框架。ORVYN 在应用层组织任务、控制和结果展示。[沿着代码看模块职责 →](docs/ARCHITECTURE.md)

</details>

## 验证与运行

**[下载 Mac 版 0.4.1（DMG）](https://github.com/BAILU-04/AIPM-Workbench/releases/download/v0.4.1/AIPM-Workbench-0.4.1-macOS-arm64.dmg)**　Apple 芯片 · macOS 14+ · [安装说明和 SHA-256 校验](https://github.com/BAILU-04/AIPM-Workbench/releases/tag/v0.4.1)

打开镜像，将 ORVYN 拖入「应用程序」。这是本地签名、未经 Apple 公证的预览版。应用名为 ORVYN，已内置 Node.js。模型连接需自行配置，文档提取等可选模块的 Python 环境见[运行说明](docs/SETUP.md)。

[![Source checks](https://github.com/BAILU-04/AIPM-Workbench/actions/workflows/check.yml/badge.svg)](https://github.com/BAILU-04/AIPM-Workbench/actions/workflows/check.yml)
![macOS](https://img.shields.io/badge/macOS-Desktop-202626?style=flat-square&logo=apple&logoColor=white)
![Pi Agent](https://img.shields.io/badge/Pi_Agent-Execution-64846A?style=flat-square)
![Harness](https://img.shields.io/badge/Agent_Harness-Application-64846A?style=flat-square)

独立仓库的 **59 项自动化检查通过**，macOS 原生界面编译与独立启动已验证，GitHub CI 和介绍页部署成功。检查范围与既有任务记录见 [验证文档](docs/VALIDATION.md) 和 [能力证据](docs/EVIDENCE.md)。模型质量和真实任务效果按具体结果核对。

```bash
git clone https://github.com/BAILU-04/AIPM-Workbench.git
cd AIPM-Workbench
npm ci
npm run build:ui
npm start
```

当前桌面平台为 macOS，需要 Node.js 24+、Python 3 和相应原生编译环境。模型连接在本机应用设置里填写。各模块与可选资源的准备步骤见 [完整运行说明](docs/SETUP.md)。

**真实 API Key、凭据、私人运行目录和个人材料未上传。** 仓库包含源码、公开资源与适配器，私有课程和研究资料仍留在作者本机。

## 作者与第三方来源

**柴佳丽 · AI 产品经理方向个人项目**

[GitHub / BAILU-04](https://github.com/BAILU-04) · [原创与第三方边界](THIRD_PARTY_NOTICES.md) · [权利说明](COPYRIGHT.md)

Pi、Blueprint、Lemo、Motion、painted-animation、Starter Kit 与 Resume Clinic 等项目保留来源和许可证。原创部分目前公开用于项目展示与技术交流，未额外授予开源许可。

---

<p align="center"><a href="https://bailu-04.github.io/#works">柴佳丽的作品集</a> · <a href="https://bailu-04.github.io/#notes">设计笔记</a> · <a href="https://github.com/BAILU-04/duskbell-tavern#readme">下一个项目 · 暮钟食堂 →</a></p>
