<script setup>
import ManualDiagram from '../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# UltiBackup - 背包备份

玩家掉进岩浆丢了物品？服主可以用 UltiBackup 找到死亡时的背包，先预览，再帮玩家恢复。

::: danger 背包备份不能代替整服备份
默认保存背包和快捷栏、护甲、副手、末影箱、经验等级和进度。**不保存建筑、普通箱子、其他模块的数据或服务器配置**。世界和坐标只供核对，恢复不会传送玩家。升级或迁服前请[完整备份](/guide/upgrade#backup)。

**恢复会覆盖现有物品，不会自动留副本。** 同世界且校验通过时，`/backup restore <编号>` 不经确认就会覆盖。先看[恢复前的步骤](#恢复与删除前要知道的事)。
:::

<div class="module-gallery">

![死亡备份在两列时间记录中以金色标出](/images/modules/gallery/ultibackup-1-timeline-zh.webp "按时间查找玩家的背包备份，死亡时的记录会高亮显示。")

![手动备份的详情下方有返回、预览、删除和恢复按钮](/images/modules/gallery/ultibackup-2-detail-zh.webp "恢复前可核对备份时间、所在世界、位置和玩家等级。")

![背包网格下方展开钻石剑的附魔提示](/images/modules/gallery/ultibackup-3-preview-zh.webp "将鼠标移到物品上，查看备份中钻石剑的自定义名称、耐久和附魔。")

</div>

::: warning 从旧版本升级？
先看[升级](#升级)。升级前要先停服并备份。
:::

## 安装

需要 [UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/latest) 7.15.0 或更高版本。选一种方式安装。

- **手动安装**。停服后从 [UltiBackup 发布页](https://github.com/UltiKits/UltiBackup/releases/tag/v5.1.1)下载 `UltiBackup-5.1.1.jar`，放进 `plugins/UltiTools/plugins/`，再开服。
- **通过模块管理器安装**。管理员在游戏里输入 `/upm install UltiBackup`，用 `/upm pending` 确认有兼容版本加入安装清单，再完整重启。控制台输入时去掉开头的 `/`。

输入 `/ul list`，确认能看到 `UltiBackup` 和版本号。本文以 5.1.1 为例。

安装完成后，配置文件会自动生成在 `plugins/UltiTools/pluginConfig/UltiBackup/config/backup.yml`。

![模块清单中有 UltiBackup 5.1.1](/images/modules/ultimodules-20270102-zh.webp "在 /ul list 的结果中找 UltiBackup 和版本号。")

## 快速开始

自动备份默认已经开启，但**只为拥有 `ultibackup.auto` 权限的玩家创建**。这个权限默认只有 OP 拥有，所以安装后先给普通玩家授权。以 LuckPerms 为例：

```text
/lp group default permission set ultibackup.auto true
```

默认在玩家死亡和退出时备份，另外每隔 30 分钟为在线玩家备份。普通玩家只需上面这一项权限。查看与恢复交给[管理人员](#权限)。

1. 让一个没有管理员权限的测试玩家带着 3 颗钻石退出，再进服。
2. 管理员在游戏里执行 `/backup admin Steve`，把 Steve 换成测试玩家名。找到刚才的「退出备份」，点「预览」，应该能看到 3 颗钻石。
3. 要试恢复，先确认备份数离上限还差至少两份。在测试服从玩家背包中取走 2 颗钻石，保持在线，留在原世界。执行 `/backup admin create Steve`，等成功提示，再打开他的备份菜单。
4. 核对时间，选**刚才的退出备份**，不要选最新的管理员备份。点「恢复」并确认。检查背包里是否又有 3 颗钻石。**存进普通箱子的物品仍在箱子里**，请在测试服演练，避免重复发放。想撤销就恢复第 3 步保存的那份。

![退出备份来自 world，第一格有 3 颗钻石](/images/modules/ultibackup-quit-zh.webp "先预览，确认时间、世界和物品数量。")

普通对话框里没看到「恢复」时，向下滚动。管理自己的备份用 `/backup`，手动保存用 `/backup create`，查看最近记录用 `/backup list`。

`/backup` 每页列出最多 8 份备份。选一份查看时间、原因、世界、坐标和等级。加载[服务器材质包](/guide/essentials/module#dialog-panel)后，玩家看到页首所示的面板。未加载时会打开普通对话框，操作相同。

客户端无法显示对话框时，用 `/backup list` 查看最多 5 份备份，用 `/backup create` 创建备份。达到上限后再创建会直接删除最旧的备份，不会要求确认。`/backup restore <编号>` 在校验通过且世界相同时会立即覆盖当前背包，没有确认步骤。完整列表、预览、删除、强制恢复和跨世界恢复仍需对话框。

点「预览」只查看物品，不会恢复背包。加载材质包时，面板一次显示背包的 36 格，快捷栏在最下方。未加载时，普通对话框每页列出最多 9 组物品。悬停查看详情。点「恢复」或「删除」后，还要在下一页确认。第一个按钮是「取消」。请先看[恢复与删除前要知道的事](#恢复与删除前要知道的事)。跨世界恢复时，管理员要核对正文中的来源世界和目标世界。

![备份详情页依次列出返回、预览、删除和恢复](/images/modules/ultibackup-scroll-zh.webp "加载材质包后，「恢复」在详情页右下角。")

在列表点「创建新备份」需要 `ultibackup.create`，和 `/backup create` 共用 30 秒冷却。

## 使用教程

### 恢复与删除前要知道的事

<ManualDiagram kind="steps" title="恢复一名玩家的背包" :items="[
  ['查上限', '给新备份留出空间'],
  ['留副本', '保存玩家现在的物品'],
  ['选旧备份', '核对时间、世界和物品'],
  ['确认恢复', '让玩家检查背包']
]" />

::: warning 恢复是替换，不是合并
默认设置下，恢复会用备份里的内容**替换**玩家现在的背包、护甲、副手、末影箱和经验。备份之后得到的物品，包括之后放进末影箱的物品，都会消失。菜单会要求确认。`/backup restore <编号>` 在校验通过且世界相同时立即替换，不会要求确认。两种方式都不会自动保存恢复前的内容。

恢复之前，请先给这名玩家做一份新的备份。备份数已经到上限时，新备份会让最旧的一份被**自动删除**，那可能正是你要恢复的，所以请按顺序做：

1. 打开这名玩家的备份菜单（自己用 `/backup`，其他玩家用 `/backup admin <玩家>`），看看一共有几个备份。
2. 如果数量已达到或接近 `max_backups_per_player`（默认 10），先在配置文件中把它调高，例如改为 `50`，然后执行 `/ul reload UltiBackup`。看到「模块 'UltiBackup' 已重载。」后再继续，新上限立即生效。如果提示重载失败，原来的上限仍然有效，请先改正配置。
3. 创建新的备份：自己用 `/backup create`，其他玩家用 `/backup admin create <玩家>`。
4. 恢复需要的那份备份。
:::

![恢复确认页会写出玩家、备份时间和替换范围](/images/modules/ultibackup-confirm-zh.webp "核对无误再确认。选错了就取消。")

以下情况不会被替换：

- `backup_armor: false`，或备份里没有保存护甲时，现在的护甲与副手保持不变。
- `backup_enderchest: false`，或备份里没有保存末影箱时，现在的末影箱保持不变。如果备份时末影箱是空的，恢复会清空现在的末影箱。
- `backup_exp: false`，或备份里没有保存经验时，现在的经验保持不变，预览中等级显示为未备份。

如果备份里有物品损坏、无法读取，恢复会被拒绝，背包保持原样；强制恢复也一样。

删除时先删数据库记录，再删文件。如果控制台报告文件删除失败，说明记录已经删除，只剩那个文件需要处理。

![永久删除备份前的取消与确认删除按钮](/images/modules/ultibackup-delete-zh.webp "删除无法撤销。先核对玩家和时间。")

### 备份来自别的世界

每个备份都记录了创建时所在的世界。如果它和玩家现在所在的世界不同，或者备份里没有世界名：

- **有 `ultibackup.admin`**：会打开确认页面，写明备份来自哪个世界、将恢复到哪个世界，点击确认后才恢复。
- **没有 `ultibackup.admin`**：恢复会被拒绝，并提示备份来自哪个世界。玩家可以回到那个世界再恢复，或请管理员帮忙。死亡备份也一样：在下界创建的，要在下界恢复。如果备份里没有世界名，提示会说明这一点，只能由管理员恢复。

如果启用了 UltiWorlds，跨世界恢复前先核对[背包隔离分组](/module/ultiworlds#教程四-配置背包隔离)。**跨组恢复可能让物品重复**。恢复会覆盖玩家当前的背包，原分组保存的同一批物品可能还在。

![备份来自 myworld，准备恢复到 world](/images/modules/ultibackup-cross-zh.webp "世界不同先取消，核对背包隔离分组后再决定。")

确认页面打开期间，如果权限被收回，或被恢复的玩家换了世界、离开或重新进服，就不会恢复，并提示原因。

### 场景一：玩家死亡后恢复背包

玩家 Steve 掉入岩浆，物品全部消失。UltiBackup 在他死亡时自动创建了备份，由管理员帮他恢复：

1. 确认 Steve 已经复活并且在线
2. 执行 `/backup admin Steve`，看看他的备份数是否已到上限。到了就先调高上限并重载，步骤见[恢复与删除前要知道的事](#恢复与删除前要知道的事)
3. 执行 `/backup admin create Steve`，保存他现在的物品
4. 再次执行 `/backup admin Steve`，找到原因为「死亡备份」的备份
5. 选中备份，点「预览」核对物品。
6. 关闭预览，重新打开菜单，选中同一份备份，点「恢复」。
7. 核对玩家、时间和跨世界恢复时列出的两个世界名，再确认。

预览界面有三个标签页：背包、护甲、末影箱。副手物品在护甲页。

### 场景二：管理员帮玩家恢复物品

玩家 Alex 反馈物品丢失，管理员需要帮她恢复到较早的时间点。

1. 请 Alex 保持在线。她离线时，恢复和创建备份都会提示玩家不在线
2. 输入 `/backup admin Alex`，看看她的备份数是否已到上限。到了就先调高上限并重载，步骤见[恢复与删除前要知道的事](#恢复与删除前要知道的事)
3. 输入 `/backup admin create Alex`，保存她现在的物品
4. 再次输入 `/backup admin Alex`，打开她的备份菜单
5. 浏览备份列表，找到合适的时间点
6. 选中备份，点「预览」核对物品。
7. 回到菜单，在备份详情页核对世界，再点「恢复」。确认页会显示玩家和时间，跨世界恢复时还会列出两个世界名。核对后再确认。

Alex 会看到提示「管理员 XXX 已恢复你的背包备份」。那个时间点之后她得到的物品会被替换掉，需要时可以再用第 3 步的备份换回来。

![恢复成功提示上方列出了对应玩家和时间](/images/modules/ultibackup-done-zh.webp "让玩家再核对背包里的实物。")

### 场景三：校验和验证失败

恢复时如果看到红色警告「备份文件校验失败」，说明备份文件被修改过或已损坏。

- 在菜单中恢复时，会自动弹出确认页面，提示风险并让你选择是否继续
- 用命令恢复时，执行 `/backup restore <编号> force`，会打开同样的确认页面，点击确认后才恢复
- 强制恢复可能导致物品数据异常，请谨慎操作
- 如果文件内容已经损坏到无法解析，强制恢复也会失败，提示「无法加载备份文件！」，背包不会改变。请从服务器备份中找回这个文件

如果看到的是「备份文件不存在或无法读取！」，说明文件不在 `backups/` 目录里，或者服务器没有权限读取它。这时没有内容可以恢复，所以不会出现确认页面，加 `force` 也一样。请从服务器备份中找回这个文件，或修正文件的读取权限，再重新恢复。

### 场景四：批量备份所有在线玩家

服务器即将维护，管理员想先备份所有人的背包：

```
/backup saveall
```

这会为所有在线且拥有 `ultibackup.auto` 权限的玩家创建备份。

只有一人备份成功时，中文默认提示和以前一样，仍是「✔ 已为 1 名玩家创建备份！」。

![聊天栏确认已为一名玩家创建备份](/images/modules/ultibackup-saveall-zh.webp "将成功人数与有自动备份权限的在线人数对照。")

### 场景五：查看备份列表（命令方式）

如果不想打开菜单，可以用命令快速查看：

```
/backup list
```

![最新一份备份排在第一位，后面是时间和原因](/images/modules/ultibackup-list-zh.webp "编号会变。恢复前重查时间和原因。")

校验通过且世界相同时，命令会立即覆盖当前背包，不会要求确认。核对编号后，用 `/backup restore <编号>` 恢复对应备份，这需要 `ultibackup.restore` 或 `ultibackup.admin`。列表只显示最近 5 个，更早的备份请在菜单中查看。

## 命令

所有命令都只能由玩家在游戏内执行，不支持控制台。

命令别名：`/backup`、`/invbackup`、`/bk`

### 基础命令

| 命令 | 说明 | 权限 | 冷却 |
|------|------|------|------|
| `/backup` | 打开备份菜单 | `ultibackup.use` | 无 |
| `/backup list` | 列出最近 5 个备份 | `ultibackup.use` | 无 |
| `/backup create` | 手动创建备份，达到上限时直接删除最旧的一份，不再确认 | `ultibackup.use` 和 `ultibackup.create` | 30 秒 |
| `/backup restore <编号>` | 恢复自己的备份。校验通过且世界相同时立即覆盖，无需确认 | `ultibackup.use` 和 `ultibackup.restore` | 30 秒 |
| `/backup restore <编号> force` | 打开强制恢复的确认页面，点击确认后才恢复 | `ultibackup.use` 和 `ultibackup.restore` | 30 秒 |
| `/backup help` | 显示帮助信息 | `ultibackup.use` | 无 |

例如 `/backup restore 1`、`/backup restore 2 force`。

有 `ultibackup.admin` 时不需要 `ultibackup.restore`。`/backup help` 只对可以恢复的人列出两条恢复命令。

编号 1 是最新的备份。每多一个新备份，原来的编号就往后移一位，所以恢复之前请先执行一次 `/backup list`。

### 管理员命令

下面的命令都需要 `ultibackup.use` 和 `ultibackup.admin`。

| 命令 | 说明 | 冷却 |
|------|------|------|
| `/backup saveall` | 备份所有在线且拥有 `ultibackup.auto` 的玩家 | 60 秒 |
| `/backup admin <玩家>` | 打开指定玩家的备份菜单 | 无 |
| `/backup admin create <玩家>` | 为指定玩家创建备份，对方必须在线 | 30 秒 |

例如 `/backup admin Steve`、`/backup admin create Steve`。

玩家离线时，管理员仍可以打开他的备份菜单，查看、预览和删除备份；创建和恢复都要等玩家上线。

## 权限

所有权限默认都只有 OP 拥有。推荐这样分配：

- **普通玩家**：只给 `ultibackup.auto`，让他们享受自动备份。
- **管理人员**：给 `ultibackup.use` 和 `ultibackup.admin`，由他们负责恢复。两个都要给，只有 `ultibackup.admin` 时用不了任何 `/backup` 命令。

`ultibackup.admin` 自带恢复，所以管理人员不用再授 `ultibackup.restore`。以 LuckPerms 为例，假设管理人员所在的组叫 `admin`：

```text
/lp group default permission set ultibackup.auto true
/lp group admin permission set ultibackup.auto true
/lp group admin permission set ultibackup.use true
/lp group admin permission set ultibackup.create true
/lp group admin permission set ultibackup.admin true
```

::: warning 给所有玩家授过这些权限？请检查默认组
2026-12-25 之前，这个页面推荐过给所有玩家授予 `ultibackup.use`、`ultibackup.create` 和 `ultibackup.delete`。这几项权限是给管理人员用的，普通玩家不需要，**请收回：**

```text
/lp group default permission unset ultibackup.use
/lp group default permission unset ultibackup.create
/lp group default permission unset ultibackup.delete
```

**不收回会怎样：** 在 4.0.1 及更早版本里，玩家只要有 `ultibackup.use`，就能反复恢复自己的旧背包。已经放进箱子或交给别人的物品不会被收回，所以同样的物品会多出一份。默认设置下，用掉的经验也会回来。从 4.0.2 起，恢复还需要 `ultibackup.restore`，玩家如果只有这几项旧权限，就不能再恢复，但仍能创建和删除自己的备份，所以更新后也请收回。

收回权限或更新模块，都不会清掉已经多出来的物品。详情见安全公告：[旧文档的授权建议](https://github.com/UltiKits/UltiTools-User-Doc/security/advisories/GHSA-3233-j3rg-cmp9)、[恢复备份的权限](https://github.com/UltiKits/UltiBackup/security/advisories/GHSA-h4mq-xgq9-5f7h)。
:::

如果想让信得过的人恢复自己的备份，又不想让他当管理员，请给他所在的组同时授予 `ultibackup.use` 和 `ultibackup.restore`。同一份备份可以反复恢复，已经转移出去的物品也不会被收回，所以有 `ultibackup.restore` 的人能让物品变多。

| 权限节点 | 说明 | 默认 | 建议授予 |
|----------|------|------|------|
| `ultibackup.auto` | 享受自动备份（死亡、退出、定时），也决定 `/backup saveall` 是否包含该玩家 | OP | 所有玩家 |
| `ultibackup.use` | 使用 `/backup` 的全部命令都需要它；可以打开菜单、查看列表、预览自己的备份 | OP | 管理人员 |
| `ultibackup.restore` | 用命令或在菜单中恢复自己的备份。拥有 `ultibackup.admin` 时不需要它 | OP | 只给信得过的人 |
| `ultibackup.create` | 为自己创建备份：`/backup create` 和菜单里的「创建新备份」按钮都需要它，两者共用 30 秒冷却 | OP | 管理人员 |
| `ultibackup.delete` | 在菜单中确认删除备份。拥有 `ultibackup.admin` 时不需要它 | OP | 管理人员 |
| `ultibackup.admin` | 查看、恢复、创建、删除他人的备份，以及批量备份 | OP | 管理人员 |

## 配置

配置文件路径：`plugins/UltiTools/pluginConfig/UltiBackup/config/backup.yml`

下面是定时备份的默认开关和间隔。其他备份方式和保留数量见下表。

```yaml
auto_backup:
  enabled: true
  interval_seconds: 1800
```

升级旧配置时，只在现有文件中设置 `auto_backup.interval_seconds`，不要用上面的片段覆盖自己的文件。

- 修改 `interval_seconds` 后执行 `/ul reload` 生效。启动后的第一次定时备份，要等一个完整的间隔。
- `interval_seconds` 超出范围时，启动会拒绝加载本模块；如果是在重载时改错，则保留原来的间隔，并报告只重载了一部分，同一次修改的其他设置照常生效。不确定该填多少时，删掉这一行再重启，模块会补回默认值 1800。
- 旧的 `interval` 不会自动换算。它不是 30 时，加载和重载会给出警告；超出 1-1440 时，模块会拒绝加载，或整个重载失败。同样可以删掉这一行再重启，模块会补回 30。
- `max_backups_per_player` 超出 1-1000 时，启动会拒绝加载本模块；重载则整个失败，同一次修改的其他设置也不会生效，模块继续使用原来的全部设置。改正后请再重载一次。

| 配置项 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `auto_backup.enabled` | 布尔 | `true` | 启用定时备份 |
| `auto_backup.interval_seconds` | 整数 | `1800` | 秒，1-107374182 |
| `auto_backup.interval` | 整数 | `30` | 已弃用，仍校验 1-1440 |
| `auto_backup.on_death` / `auto_backup.on_quit` | 布尔 | `true` | 死亡 / 退出备份 |
| `max_backups_per_player` | 整数 | `10` | 保留数量，1-1000 |
| `backup_armor` / `backup_enderchest` / `backup_exp` | 布尔 | `true` | 护甲与副手 / 末影箱 / 经验 |

::: tip 建议调高保留数量
死亡、退出、定时、手动和管理员备份共用同一个上限。按默认的 10 个和 30 分钟间隔，玩家在线约 5 小时后，一份死亡备份就会被新的定时备份挤掉。全天在线仅定时备份就有 48 份。可从 `50` 起算，再给死亡、退出和手动备份留足空间。
:::

### 自定义文字

想改英文的单人提示，在 `plugins/UltiTools/pluginConfig/UltiBackup/messages/en.yml` 里只加需要的键，保留代表成功人数的 `<count>`。

| 只有一人备份成功时 | 文案键 |
|---|---|
| `/backup saveall` 发给管理员的回执 | `backup.message.saveall_complete_one` |
| 定时自动备份写入控制台的日志 | `backup.log.auto_completed_one` |

中文用同目录下的 `zh.yml`。保存后执行 `/ul reload UltiBackup`。格式见[自定义语言](/guide/essentials/language)。

## 备份存储说明

UltiBackup 把备份分成两部分保存：

- **元数据**（备份时间、原因、位置、校验和等）存储在数据库中，由 UltiTools 的存储设置决定（SQLite/MySQL/JSON）
- **备份内容**（物品数据）存储为 YAML 文件，路径为 `plugins/UltiTools/backups/{玩家UUID}_{时间戳}.yml`。两个备份重名时，后一个的文件名会加上 `-1`、`-2` 这样的后缀

另外，`plugins/UltiTools/backup-server-id` 记录这台服务器的标识，由模块自动生成。每个备份都标有创建它的服务器，模块只列出标识相同的备份。

### 备份与迁移

制作整机备份、迁移或还原服务器时，下面三样必须**一起**保存、**一起**还原：

1. 数据库
2. `plugins/UltiTools/backups/` 目录
3. `plugins/UltiTools/backup-server-id` 文件

备份和还原的步骤见升级指南的[备份](/guide/upgrade#backup)与[整体还原](/guide/upgrade#restore-all)。还原时，在第一次启动之前就要把三样都放好。

如果数据库和物品文件完整，只少了 `backup-server-id`，模块会生成新的标识，旧备份就不再列出，但数据并没有丢。修复方法：

1. 停止服务器
2. 把原来的 `backup-server-id` 文件放回去；找不到文件时，用旧备份查出原来的值：
   - 在**这台服务器**的 `plugins/UltiTools/backups/` 目录中，挑一个丢失标识之前创建的文件
   - 在数据库 `backup_metadata` 表中，找到 `file_path` 列是这个文件的那一行，例如 `backups/<文件名>`
   - 把这一行 `server_id` 列的值写入 `plugins/UltiTools/backup-server-id`。如果这个值是空的，或者和现在文件里的新标识相同，请换一个更早的文件再查
3. 启动服务器，用 `/backup list` 确认

表中可能有好几个不同的 `server_id`，其中一些属于其他服务器，不要随便挑一个填。换回原来的标识后，丢失期间新做的备份不再列出。

::: warning
不要把 `backup-server-id` 复制到另一台服务器。用一台服务器的目录复制出新的子服时，请在新子服第一次启动前删除其中的这个文件。
:::

### 多台服务器共用 MySQL

<ManualDiagram kind="shared" title="两台服共用备份目录清单，物品文件各自保管" :items="[
  ['生存服', '本服的 backups/ 和 backup-server-id'],
  ['资源服', '本服的 backups/ 和 backup-server-id']
]" target="同一个 MySQL 库中的 backup_metadata 表，按服务器标识区分记录" />

::: warning
多台服务器共用 MySQL 时，每台服务器只列出、恢复、删除和清理自己创建的备份，互不影响。物品内容保存在各自的 `backups/` 目录里，因此不能在一台服务器上恢复另一台服务器的备份。每台服务器都要按上面的方法单独保存自己的 `backups/` 目录和 `backup-server-id`。
:::

### 备份文件格式

每个备份文件都以这段警告开头。下一行的 `# Checksum:` 后是 64 位十六进制的 SHA-256 校验和，用来检查内容是否改变。

```
# !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
# DO NOT MODIFY THIS FILE! 请勿修改此文件！
# Any modification will cause checksum verification failure
# 任何修改都会导致校验和验证失败，备份将无法恢复
# !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
```

### 备份原因

从 5.1.1 起，`/backup list`、普通对话框和材质包面板默认显示相同的英文原因。

| 显示文字（中文 / 英文） | 记录中的原因 | 触发方式 |
|---|---|---|
| 手动备份 / Manual | `MANUAL` | 执行 `/backup create`，或点击菜单中的「创建新备份」 |
| 自动备份 / Auto | `AUTO` | 定时自动备份（默认每 30 分钟） |
| 死亡备份 / On death | `DEATH` | 玩家死亡时自动触发 |
| 退出备份 / On exit | `QUIT` | 玩家退出服务器时自动触发 |
| 管理员备份 / Admin | `ADMIN` | 管理员执行 `/backup admin create` 或 `/backup saveall` |

## 常见问题

**Q: 安装后不生效怎么办？**

A: 检查以下几点：
1. 确认已安装 UltiTools-API 7.15.0 或更高版本
2. 确认 JAR 文件放在了 `plugins/UltiTools/plugins/` 目录，不是 `plugins/` 根目录
3. 安装后需要重启服务器，`/ul reload` 只能重载配置，不能加载新的模块 JAR
4. 查看服务器控制台是否有报错信息

**Q: 为什么玩家没有自动备份？**

A: 玩家没有 `ultibackup.auto` 权限时，死亡、退出和定时都不会备份，也不会有提示。请按[快速开始](#快速开始)授权。OP 默认拥有这个权限，所以用 OP 账号测试时看不出问题。

**Q: 改了配置文件没效果？**

A: 保存 `config/backup.yml` 后执行 `/ul reload UltiBackup`，看清回复。重载失败时检查缩进和数值范围。若提示只重载了一部分，可能只有定时间隔沿用旧值，其他设置已经生效。按[配置说明](#配置)改正后再次重载。

**Q: 权限怎么设置？**

A: 普通玩家只给 `ultibackup.auto`；管理人员同时给 `ultibackup.use` 和 `ultibackup.admin`，后者自带恢复。完整示例见[权限](#权限)。

**Q: 为什么玩家不能恢复备份？**

A: 检查两点：
1. 恢复需要 `ultibackup.restore` 或 `ultibackup.admin`。从 4.0.2 起，只有 `ultibackup.use` 不够。授权之前，请先看[权限](#权限)
2. 没有 `ultibackup.admin` 时，来自别的世界的备份只能回到那个世界恢复，没有世界名的备份只能由管理员恢复，见[备份来自别的世界](#备份来自别的世界)

**Q: 备份文件存在哪里？怎么手动备份数据？**

A: 备份内容在 `plugins/UltiTools/backups/` 目录，元数据在数据库中，服务器标识在 `plugins/UltiTools/backup-server-id`。三样要一起保存、一起还原，步骤见[备份与迁移](#备份与迁移)。

**Q: 迁移服务器后，旧备份不见了？**

A: 先检查数据库和物品文件是否齐全。若只是漏了 `backup-server-id`，按[备份与迁移](#备份与迁移)中的方法放回标识即可。

**Q: 自动备份会影响服务器性能吗？**

A: 备份时只在主线程读取玩家的物品与经验，文件和数据库都在后台写入，死亡、退出和定时备份也是如此。如果磁盘或数据库很慢，到了下一次定时备份上一轮还没写完，会跳过这一轮，并在控制台记录警告。停服时会等待排队中的备份写完。

**Q: 为什么有些备份恢复时提示校验失败？**

A: 备份文件（`backups/` 目录下的 YAML 文件）被手动编辑或已损坏。确认内容没问题时，可以在确认页面中选择强制恢复。如果提示的是「备份文件不存在或无法读取！」，请从服务器备份中找回这个文件，见[场景三](#场景三-校验和验证失败)。

**Q: 达到备份上限后会怎样？**

A: 当某个玩家的备份数量超过 `max_backups_per_player` 的设定值（默认 10），系统会自动删除最旧的备份，不区分备份原因，死亡备份也会被挤掉。需要保留更久时，请调高这个值。

## 升级

请移除 4 个已停用的 `backup.gui.*` 键的自定义翻译，并从跨世界恢复的标题和确认按钮中删掉不再替换的 `<world>`。两个世界的名称都在正文中。详见[翻译变更](https://github.com/UltiKits/UltiBackup/blob/v5.0.0/CHANGELOG.md#500---2026-12-31)。

::: warning 多台服务器共用一个数据库时，必须一起升级
先把共用数据库的服务器**全部停服**，备份配置和数据，在每一台上都换好 UltiTools 和 UltiBackup，**全部换好之后**再启动。启动时逐台进行：等一台加载完成，再启动下一台。不要让新旧版本同时运行，旧版本会清理其他服务器的备份记录。
:::

从 5.1.0 升到 5.1.1 时，按下面的步骤备份、更换 JAR 并重启。原有自定义文字会保留。如果改过 `backup.message.saveall_complete` 或 `backup.log.auto_completed`，还要在[自定义文字](#自定义文字)中另加对应的 `_one` 键，否则只有一人备份成功时会显示默认文字。

1. 停止服务器。
2. 按升级指南的[备份步骤](/guide/upgrade#backup)做一份完整备份。本模块的数据有三样：数据库、`plugins/UltiTools/backups/` 目录、`plugins/UltiTools/backup-server-id` 文件（从 3.0.0 或更早版本升级时还没有这个文件）。
3. 移走旧的 UltiTools 和 UltiBackup JAR，放入新的 JAR。
4. 启动服务器，用 `/backup list` 确认原来的备份还能列出。

::: warning 从 4.0.1 或更早版本升级：检查谁可以恢复备份
- 恢复备份现在需要 `ultibackup.restore`，`ultibackup.admin` 自带这项权限。只有 `ultibackup.use` 的玩家，更新后不能再恢复自己的备份。`ultibackup.restore` 只授给信得过的人，不要授给所有玩家：能恢复自己备份的人就能让物品变多，见[权限](#权限)。
- 在别的世界创建的备份不再直接恢复，见[备份来自别的世界](#备份来自别的世界)。
- 2026-12-25 之前，这个页面推荐过给所有玩家授予 `ultibackup.use`。请检查默认组，玩家用不着就收回。暂时不升级也要检查：在 4.0.1 及更早版本里，只要有 `ultibackup.use` 就能恢复。命令见[权限](#权限)。
:::

::: warning 从 4.0.0 或更早版本升级：检查管理人员的权限
在菜单里为自己创建备份，需要 `ultibackup.create`。如果你只给了某些人 `ultibackup.use`，更新后他们不能再用菜单里的「创建新备份」按钮。要保留这个功能，请同时授予 `ultibackup.create`。
:::

从 6.x 升级时还要注意：

- 在 6.x 上改过的 `lang/` 文件不再读取。请把改过的文字搬到 `plugins/UltiTools/pluginConfig/UltiBackup/messages/zh.yml`，写法见[自定义语言](/guide/essentials/language)，新旧键名对照见[迁移表](https://github.com/UltiKits/UltiBackup/blob/master/docs/migration-6x-to-7x.md)。
- 物品在 7.x 上保存之后，6.x 的服务器无法读取。

如果多台服务器启动时，其中一台拒绝加载 UltiBackup，重启那一台即可，数据不受影响。

**换回 3.0.0**：多台服务器共用数据库时，必须全部停服、还原升级前的备份，再一起换回。只换 JAR 的话，3.0.0 会列出并清理其他服务器的备份。

- 只换回 UltiBackup 时，只还原 `backup_metadata` 表和每台服务器自己的 `backups/` 目录，**不要还原整个数据库**。使用 MySQL 时所有模块共用一个数据库，整个还原会让经济余额、远程背包等其他模块的数据也回到升级前。步骤见[只退回一个模块](/guide/upgrade#restore-one)。
- 整台服务器都要回到升级前时，才还原整个数据库，步骤见[整体还原](/guide/upgrade#restore-all)。

## 更新日志

完整的更新内容见 [UltiBackup 发布页](https://github.com/UltiKits/UltiBackup/releases)。

### v5.1.1 (2027-01-02)

英文备份原因在列表、普通对话框和面板中统一了。只有一人备份成功时，`/backup saveall` 的英文回执和定时自动备份的英文日志都显示 `1 player`。需要 UltiTools-API 7.15.0 或更高版本。详见 [5.1.1 发布说明](https://github.com/UltiKits/UltiBackup/releases/tag/v5.1.1)。

### v5.1.0 (2027-01-01)

恢复前可在只读面板查看背包全部 36 格，快捷栏在底部。未加载材质包时，每页最多列出 9 组物品。预览会区分空背包、读取失败和未备份。普通对话框的恢复警告改用白字，备份数量、原因和操作结果不再显示自定义颜色。需要 UltiTools-API 7.15.0 或更高版本。详见[完整更新说明](https://github.com/UltiKits/UltiBackup/blob/v5.1.0/CHANGELOG.md#510---2027-01-01)。

### v5.0.0 (2026-12-31)

需要 UltiTools-API 7.15.0 或更高版本。备份列表每页最多显示 8 份备份。从菜单恢复或删除前都要确认。详见[完整更新说明](https://github.com/UltiKits/UltiBackup/blob/v5.0.0/CHANGELOG.md#500---2026-12-31)。

### v4.0.2 (2026-12-26)

需要 UltiTools 7.8.0 或更高版本。升级前请先看[升级](#升级)，完整说明见[发布页](https://github.com/UltiKits/UltiBackup/releases/tag/v4.0.2)。

#### 变更

- 恢复备份现在需要 `ultibackup.restore`，命令和菜单都一样。`ultibackup.admin` 自带这项权限。只有 `ultibackup.use` 的玩家不能再恢复自己的备份。`ultibackup.restore` 只授给信得过的人，见[权限](#权限)。查看、预览、创建和删除备份所需的权限不变。
- 备份来自别的世界，不是玩家现在所在的世界，或备份里没有世界名时，管理员要在写明两边世界的页面上确认后才恢复；没有 `ultibackup.admin` 时会被拒绝。
- 确认页面打开期间，如果权限被收回，或玩家换了世界、离开或重新进服，就不会恢复，并提示原因。
- 菜单和 `/backup help` 只对可以恢复的人显示恢复的操作方法。

#### 修复

- 备份里没有世界名时，备份菜单和预览现在也能打开，世界显示为「未记录」。

### v4.0.1 (2026-12-25)

需要 UltiTools 7.8.0 或更高版本。升级步骤见[升级](#升级)，完整说明见[发布页](https://github.com/UltiKits/UltiBackup/releases/tag/v4.0.1)。

#### 变更

- 在备份菜单中为自己创建备份时，创建按钮现在与 `/backup create` 一样需要 `ultibackup.create` 权限，并有 30 秒冷却。按钮和命令共用同一份冷却。管理员替别人创建时不变。

#### 修复

- 备份文件不存在或无法读取时，恢复命令、菜单和 `/backup restore <编号> force` 现在会直接说明，不再提供必然失败的强制恢复。校验失败的文件仍可强制恢复。
- `/backup admin <玩家>` 查询服务器没有缓存的名字时，不再卡住服务器，查到后再打开备份菜单。

### v4.0.0 (2026-12-23)

升级步骤见[升级](#升级)。

#### 变更

- 需要 UltiTools 7.8.0 或更高版本。
- 共用数据库的服务器现在只列出、恢复、删除和清理自己的备份。模块会新建 `plugins/UltiTools/backup-server-id`，请随数据库和 `backups/` 目录一起保存。升级前创建的备份，只在仍保有完好文件的那台服务器上列出。
- 所有备份都改为在后台写入，不再卡住服务器。上一轮定时备份还没写完时，跳过下一轮并记录警告；停服时会等待排队中的备份写完。
- 使用 UltiTools 7.8.0 的新存储默认值：SQLite 在断电或系统崩溃时，可能丢失最近几次写入，最近的备份可能不再列出；要避免这一点，请在 `plugins/UltiTools/config.yml` 中把 `sqlite.synchronous` 设为 `FULL` 并重启。MySQL 语句 30 秒没有响应会报错。

#### 修复

- 恢复末影箱为空的备份时，现在会清空末影箱；此前，之后放进去的物品会留在里面。
- 恢复时使用的就是通过校验的那份内容，即使文件在此期间被替换。
- `/backup restore <编号> force` 只在校验失败时才警告备份损坏，结果提示和控制台会写明校验是否通过。
- 保存备份时数据库连接中断，现在会保留备份文件，并在控制台写明文件位置。这次备份仍会提示失败。

### v3.0.0 (2026-12-06)

#### 变更

- 需要 UltiTools 7.1.0 或更高版本、Paper 26.3 和 Java 25。升级前请备份 `backups/` 目录和数据库，6.x 无法恢复在新服务端上保存的物品。
- 自定义文字改为写在 `messages/` 目录，旧的 `lang/` 文件不再读取。
- 备份菜单打开时，可以整理自己的背包，但不能拿走菜单中的图标和预览物品。
- 在控制台执行 `/backup` 时，现在提示命令不存在。

#### 修复

- 同一玩家在同一毫秒创建两份备份时，后一份不再覆盖前一份。
- 强制恢复在点击确认时，会重新检查目标玩家是否在线。玩家已经离开时提示不在线，不再误报恢复成功。

### v2.0.0 (2026-10-21)

#### 变更

- 要求使用已发布的 UltiTools-API 6.3.0 依赖。这是相对于当前提供的 1.0.0 版本线的独立主版本升级：模块的 UltiTools API
  级别从 620 升至 630，因此管理员必须先升级框架，再替换模块 JAR。模块目录中的标识仍为 `ultibackup`。

- 自动备份现在按新的键 `config/backup.yml` 中的 `auto_backup.interval_seconds` 执行，单位为秒（默认 1800，即与之前相同的
  30 分钟；范围 1 到 107374182）。间隔由 UltiTools 6.3.0 的配置绑定调度负责：修改后的值在 `/ul reload` 时生效，下一次备份
  不会因此提前或推迟到新间隔允许的范围之外；超出范围的值会被拒绝，保持当前运行的间隔，并将重载报告为部分完成。第一次自动备份
  仍在模块启动后一个间隔时执行。旧的分钟键 `auto_backup.interval` 不再生效，也从不被改写或换算，因为把 `30` 当作秒读取
  将意味着每 30 秒备份一次。若它不是默认值 30，模块会在加载时以及每次 `/ul reload` 后按服务器语言警告一次，并指出
  `auto_backup.interval_seconds`。旧键仍按 1-1440 校验，超出范围的值仍会使模块被拒绝加载（见 README 的已知限制）。
  服务器已有的配置文件会在首次启动时加入带默认值的新键。已有的配置值不变，但 `auto_backup.interval` 上方的旧默认注释会换成弃用说明。

- 本版本需要 UltiTools 6.3.0 或更高版本，并在 `plugin.yml` 中声明 `api-version: 630`（已发布的 1.0.0 声明的是 `620`）。上述配置绑定调度
  只在 UltiTools 6.3.0 及以上存在：更早的框架会忽略它，只在加载时执行一次自动备份而不是按间隔执行，因此现在更早的框架会
  拒绝加载本模块并记录一条警告。README 中的框架最低版本已改为 UltiTools 6.3.0+（UltiKits/UltiTools-Reborn#544）。

- `plugin.yml` 现在声明 `identify-string: ultibackup`，即本模块在 UltiCloud 模块目录中的条目键。框架的更新检查和
  `/upm update` 会跳过未声明该键的模块，因此本模块现在会参与两者：带有同一键的更高发布版本会在启动时提示，
  并可用 `/upm update` 安装（UltiKits/UltiTools-Reborn#474）。

#### 修复

- 删除备份时现在先删除数据库记录、再删除内容文件，数据库删除失败不再留下指向已丢失文件的记录。删除一个记录已不存在的备份
  （例如两名管理员在各自打开的菜单中删除同一个备份）时，现在提示"找不到备份"而不是"备份已删除"；记录删除后若文件无法删除，
  控制台会写出该文件。保存新备份时数据库出错，现在会在查询确认没有写入记录后删除刚写入的备份文件并告知玩家备份失败，不再留下孤立文件且无任何回复；
  若记录其实已写入，或无法确认，则保留文件并在控制台说明；
  新备份保存后清理旧备份出错时只记录日志，不再把已保存的备份报告为失败（UltiKits/UltiBackup#29）。

- 在 `backup_exp: false` 时创建的备份，在之后开启 `backup_exp` 再恢复时，不再把玩家经验重置为 0 级。这类备份现在完全不含经验，
  恢复时保持玩家当前经验不变；其预览中等级显示为未备份。旧版本写出的备份文件仍可加载，并照旧恢复其中的经验
  （UltiKits/UltiBackup#27）。

- `config/backup.yml` 中的自动备份间隔现在会生效。此前无论文件写多少，自动备份都每 30 分钟执行一次：没有任何代码读取
  `auto_backup.interval`。间隔现在由 `auto_backup.interval_seconds` 设置（见上方「变更」），第一次自动备份在模块启动后
  一个间隔时执行；此前模块启动时就会立即执行一次（UltiKits/UltiBackup#24）。

- `/backup create`、`/backup saveall` 与 `/backup admin create <玩家>` 现在在命令执行时于服务器主线程读取玩家的背包、护甲、副手、
  末影箱与经验，只有写入文件和数据库在后台进行。此前整个命令都在后台运行，备份可能在背包变化的同时读取到不一致的内容
  （UltiKits/UltiBackup#13）。

- 恢复一个物品数据无法读取的备份时，不再清空玩家背包并报告成功；恢复被拒绝，背包保持原样。
  不是合法 YAML、缺少物品栏部分、在结尾之前被截断，或条目不是本模块写入的形式（某部分不是文本、有护甲而无副手条目或反之、经验值缺失或不是数字）的备份文件按加载失败处理；某一部分中超出其所恢复到的物品栏范围的槽位视为无法读取。恢复经验时，负的等级或 0-1 之外的经验进度同样在任何改动之前被拒绝（部分名为 `expLevel` 或 `expProgress`）。控制台会写明备份、玩家和无法读取的部分，
  备份预览遇到无法读取的部分也会同样记录（UltiKits/UltiBackup#21）。

- 没有可恢复的护甲时（`backup_armor: false`，或备份是在该设置为 `false` 时创建的），恢复备份不再销毁玩家
  正穿戴的护甲与副手物品；恢复只替换背包的存储格（UltiKits/UltiBackup#25）。

- 重载本模块（`/ul reload` 或 `/ul reload UltiBackup`）现在会重新读取 `config/backup.yml` 并刷新语言文件，修改后的
  `max_backups_per_player` 等配置无需重启即可对下一次备份生效。此前本模块的重载方法替换了框架的重载方法且
  只输出一行日志，这两步都不会执行，重载报告成功却什么也没有重载。UltiTools 6.3.0 还会在此时执行
  `@ConditionalOnConfig` 漂移检查（本模块没有条件注册的 Bean，因此不会报告任何内容）并输出框架自身的模块重载日志
  （UltiKits/UltiBackup#14）。

- 执行 `/upm uninstall UltiBackup` 后，本模块的命令现在会被真正移除，其监听器也不再触发。此前本模块的卸载
  方法替换了框架的卸载方法且只输出一行日志，因此两者都会一直保持生效，直到服务器重启
  （UltiKits/UltiBackup#14）。

- `/backup list`、备份浏览界面物品说明和备份预览信息面板现在按服务器的 `language` 用语言文件中的文字标注
  每个备份的原因（`死亡备份`、`退出备份`、`自动备份`、`手动备份`、`管理员备份`，缺失或无法识别时为 `未知`）。
  此前三处都显示存储的常量（`DEATH`、`QUIT`、`AUTO`、`MANUAL`、`ADMIN` 或 `UNKNOWN`），不随语言变化，
  六个 `backup.reason.*` 语言键从未被使用（UltiKits/UltiBackup#15）。

- 本模块的九条控制台日志现在取自语言文件，随框架的 `language` 设置变化：启用日志、备份已创建、备份创建失败、
  备份校验和无法读取、备份内容无法加载、恢复成功、恢复失败、自动备份汇总，以及强制恢复警告。此前无论 `language`
  如何设置都是英文；英文措辞不变。

#### 移除

- 移除本模块自身的控制台行 `UltiBackup has been disabled!`（卸载时）和
  `UltiBackup configuration reloaded!`（`/ul reload` 或 `/ul reload UltiBackup` 时）。两者均为英文字面量而非语言键，
  因此语言文件没有变化。UltiTools 6.3.0 会为每个模块输出一行重载日志（`Module 'UltiBackup' reloaded.`）（UltiKits/UltiBackup#14）。

### v1.0.0 (2026-02-15)

初始版本发布。

新增：
- 新增：完整的背包备份功能，支持主背包、护甲、副手、末影箱、经验值
- 新增：自动备份功能（定时备份、死亡备份、退出备份）
- 新增：GUI 管理界面，支持分页浏览、恢复、删除
- 新增：备份预览功能，三个标签页（背包/护甲/末影箱）只读查看
- 新增：SHA-256 数据完整性校验，检测文件篡改
- 新增：强制恢复功能，校验失败时可选择跳过验证
- 新增：管理员命令，查看/创建其他玩家的备份
- 新增：批量备份所有在线玩家
- 新增：命令冷却机制，防止滥用
- 新增：自动清理旧备份，超过上限自动删除最旧的
- 新增：中文和英文双语言支持
