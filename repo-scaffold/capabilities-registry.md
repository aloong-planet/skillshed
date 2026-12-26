# 项目能力登记表

`capabilities.toml` 里允许出现的全部 ID,以及每个 ID 的形态、字段、取值类型、默认值与含义。本文是 ID 定义与读写规则的唯一正本,缺失时按默认值处理的 ID 见「默认值与推荐答案」节。

## 读写

- **放在哪**:声明只写在仓库根的 `capabilities.toml`,由 `/repo-scaffold` 建立,某项能力接线完成的那次改动里更新。仓库根的 `AGENTS.md` 用独占一行的 `@capabilities.toml` 导入它,写在代码块外,不加反引号。配置文件、门禁脚本、字典目录、ADR 里已有的内容不抄进来,只写指向。
- **入表判据**:有 skill 的条文按它决定做什么的项目事实才入表;只影响本项目自己写法的不入表。
- **怎么读**:用 TOML 解析器读当前检出的那一份,同一检出里没变就不重读;解析不了的报告错误,不得沿用旧值。不得按目录或文件在不在推断一项能力启没启用:接线没做完时,看到的现象会和声明相反。
- **每个适用的 ID 都要写**。适用而缺失的(`auto-merge` 按「默认值与推荐答案」节),或值的形态、取值不符的,即未确认:停下问用户并给出推荐答案,不得当成未启用。文件不存在的,另建议跑 `/repo-scaffold`。
- **不适用与未启用**:前提不成立的 ID 不写;读到不适用或 `enabled = false` 的,在产出里写明是哪一种、跳过了什么,不得默默略过。
- **登记表之外的 ID 或字段、前提不成立却写了的 ID**,各作为一条发现报告。

## 两种形态

**顶层值**:写成顶层键值 `ID = 值`,写在所有段之前;值的取值类型按下方各 ID 的定义。

**段**:写成以 ID 命名的段,基础字段只有下列三个;**除基础字段外,只允许该 ID 的定义里列出的字段与子表**,不得增加其他字段。

```toml
[lint]
enabled = true
source = "eslint.config.js"
enforced-by = ["pnpm lint"]
```

- `enabled`:布尔,必填。
- `source`:该能力权威定义所在的仓库相对路径,路径或路径数组;`enabled = true` 时必填,该 ID 的定义写明不写的除外。
- `enforced-by`:守住它的命令,命令数组,skill 执行验证时照它跑;`enabled = true` 时必填,该 ID 的定义写明不写的除外。没有任何命令守它时写 `[]`,表示它靠人守。

## 取值类型

| 类型 | TOML 写法 | 约束 |
|---|---|---|
| 布尔 | `true` / `false` | — |
| 路径 | 字符串 | 仓库相对路径 |
| 命令 | 字符串 | 在仓库根执行的完整命令 |
| 命令数组 | 字符串数组 | 每项是一条命令 |
| 语言标签 | 字符串 | BCP 47 语言标签(如 `"en"`、`"zh"`) |
| 字符串表 | 内联表 | 键与值都是字符串 |
| 枚举 | 字符串 | 取值只能是该 ID 定义里列出的值之一 |

## 默认值与推荐答案

下表每个 ID 都有一个默认值,写在「ID 一览」的「默认值」列。

`auto-merge` 是唯一缺失时按默认值处理的 ID:`capabilities.toml` 里没有这一项的(含文件不存在),按默认值处理,不算未确认。唯一的例外:文件里有已删除的旧 ID `docs-auto-merge`、而没有 `auto-merge` 的,`auto-merge` 按未确认处理,不论 `docs-auto-merge` 写的是什么;用户答了之后,这一次按答案判,并把答案写成 `auto-merge` 一项、删去 `docs-auto-merge`,随当次改动提交。

凡向用户问某个 ID 取什么值——`/repo-scaffold` 建立或补写声明时,或其他 skill 因该 ID 未确认而停下来问时——推荐答案一律按下列规则给出:

- `client-framework`:按仓库的依赖与目录给。依赖里有 `electron` → `"electron"`;依赖里有 `@tauri-apps/*` 或仓库根有 `src-tauri/` → `"tauri"`;都没有、但仓库有产出原生客户端的工程(如 `*.xcodeproj`、`*.xcworkspace`,或 `Package.swift` 加 app 的 `Info.plist`)→ `"native"`;以上都没有 → 默认值 `"none"`;出现两种及以上迹象时不给推荐,列出各方的证据请用户定。
- 其余 ID:默认值。

推荐答案只用于提问,未经用户确认不得写入,也不得据此替用户判断能力是否启用。文件里缺失的 ID 如何处理,`auto-merge` 按上文,其余按「读写」节。

## ID 一览

| ID | 形态 | 取值类型,或 `enabled = true` 的含义 | 前提 | 默认值 |
|---|---|---|---|---|
| `client-framework` | 顶层值 | 枚举:项目是不是客户端应用、用哪个框架。`"none"`:不是客户端应用;`"electron"`:Electron 客户端;`"tauri"`:Tauri 客户端;`"native"`:直接用平台原生工具链构建、不经跨平台框架的客户端(如 Swift/AppKit) | 无 | `"none"` |
| `working-language` | 顶层值 | 语言标签:仓库工作语言;中文一律写 `"zh"`,不写 `"zh-Hans"`、`"zh-CN"` 等带文字或地区子标签的形式。管辖源码注释、工程文档、测试名、终端输出、commit message、PR 标题与正文、issue;不管辖面向用户的产品文案与 release note。skill 写进项目的固定名称、种子文本与资产随它书写的规则见 [artifact-names.md](./artifact-names.md) | 无 | `"en"` |
| `i18n` | 段 | 产品界面支持多种语言,用户可见文案集中在字典里;`source` 指字典目录 | 无 | `enabled = false` |
| `enumeration-wording-gate` | 段 | 有门禁检查文案不把可枚举维度的成员当全集列出;覆盖哪些维度以门禁脚本里的规则为准,`source` 指门禁脚本 | 无 | `enabled = false` |
| `lint` | 段 | 有 linter 且已接入验证网关;`source` 指 linter 配置文件 | 无 | `enabled = false` |
| `e2e-suite` | 段 | 有端到端测试且已接入验证网关;`source` 指端到端测试的配置文件 | 无 | `enabled = false` |
| `mutation-testing` | 段 | 对测试做变异检验;条文与适用范围见 review-code 的 [mutation-testing.md](../review-code/mutation-testing.md)。`source` 指记录项目采用这一做法的文档(如 ADR);这一做法靠人守,`enforced-by` 写 `[]` | 无 | `enabled = false` |
| `auto-merge` | 段 | 交付的 PR,在其检查通过等条件成立时不等用户批准即合并,改代码的与改错代价高的都在内;条件见「自动合并的条件」节。只写 `enabled` 一个字段,不写 `source` 与 `enforced-by` | 无 | `enabled = true` |
| `theming` | 段 | 界面颜色由主题变量驱动,且至少有一个主题维度(明暗、多套配色、对比度等);有哪些维度以主题样式文件为准,`source` 指主题样式文件 | 无 | `enabled = false` |
| `macos-distribution` | 段 | 项目对外分发 macOS 安装包;怎么打包按下文的实现指南分派,`source` 指项目的签名与公证运维手册,`enforced-by` 填发布门禁命令。专属子表见下 | `client-framework` 为 `"electron"`、`"tauri"` 或 `"native"` | `enabled = false` |

### 前提

「前提」列写了条件的 ID,只在条件成立时适用,条件不成立时不适用;「前提」为「无」的 ID 总是适用。适用与不适用的 ID 各自怎样写、怎样读,见「读写」节。

### 自动合并的条件

下列各项都核实成立,才可以不等用户批准就合并;有一项不成立或没有核实的,等用户批准:

- 先拉取远端,`origin/<默认分支>` 上那一版 `capabilities.toml` 里 `auto-merge` 为启用;不得看这个 PR 改过的那一版。
- PR 的头就是交出的那个 commit,它的 CI 运行全部成功。仓库没有由 PR 触发的 CI 的,指这次该在本地跑的检查都通过,不要求把没有受影响的整套测试跑一遍。
- 没有等用户决定的事(指这次改动自己的,顺手发现的别的问题不算),没有合并冲突。
- 用户没有要求合并前先看:对话里说过的,用户全局指令与 `origin/<默认分支>` 上项目 `AGENTS.md` 里点名了被改文件或它所在目录的,都算。
- 没有改写已有的 ADR。

### 问 `auto-merge` 取什么值时

向用户问 `auto-merge` 取什么值时,提问里必须写明启用后哪些改动不等用户批准即合并:交付的全部 PR,改代码的与改错代价高的在内,只要「自动合并的条件」节的条件成立。

用户答启用的,必须接着问有没有要在合并之前先看的文件或目录。有的,必须在项目的 `AGENTS.md` 里写一条长期要求:改动这些文件的 PR 在合并之前先给用户看,文件或目录逐一点名。

### `macos-distribution` 的实现指南

分发政策(哪种构建签名、哪种公证、无证书怎么办)与框架无关;怎么打包按 `client-framework` 读对应的指南:

| `client-framework` | 实现指南 |
|---|---|
| `"electron"` | electron-scaffold 的 [macos-signing.md](../electron-scaffold/macos-signing.md);其中第 1 节是分发政策 |
| `"tauri"` | 暂无。需要它的 skill 必须停下来告诉用户「Tauri 项目的 macOS 打包没有指南」,不得改用 Electron 的指南 |
| `"native"` | 暂无。需要它的 skill 必须停下来告诉用户「原生客户端的 macOS 打包没有指南」,不得改用 Electron 的指南 |

### `macos-distribution` 的专属子表

`enabled = true` 时必须写下列两个子表,子表名固定,不得增删:

| 子表 | 用途 | 字段 |
|---|---|---|
| `[macos-distribution.profiles.local]` | 本地打包 | `command`(命令,必填)、`env`(字符串表,可选:执行该命令时附加的环境变量) |
| `[macos-distribution.profiles.release]` | 发布打包,正式版与预发布版共用 | 同上 |

- 每个子表的命令要达到的签名与公证程度,由上文实现指南里的分发政策规定,本表不写。
- 什么样的 tag 是正式版、什么样的是预发布版,由 `/github-ops` 的 [release.md](../github-ops/release.md)「发版 / Release 标准」定义,本表不写。

```toml
[macos-distribution]
enabled = true
source = "docs/ops/mac-signing.md"
enforced-by = ["pnpm dist:mac:release"]

[macos-distribution.profiles.local]
command = "pnpm dist:mac:local"

[macos-distribution.profiles.release]
command = "pnpm dist:mac:release"
```

## 增删 ID

- **新增 ID 前必须指得出至少一条以它为前提的 skill 条文,并在同一次改动里让那条条文按 ID 引用它**——没有读者的 ID 永远不会被核对,写了也只是噪声。
- **删除或改名 ID 前,必须在全部 skill 目录里全量检索该 ID**(检索须跟进软链接),把引用处改完再动本表。
