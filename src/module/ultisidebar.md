# UltiSideBar - 自定义侧边栏计分板

UltiSideBar 是一个 UltiTools 模块，可以在玩家屏幕右侧显示自定义的动态信息面板。

<div class="module-gallery">

![星河生存侧边栏显示全服频道、现金 650、存款 350 和总资产 1,000](/images/modules/gallery/ultisidebar-1-wallet-zh.webp "侧边栏通过 PlaceholderAPI 显示当前频道和钱包余额。")

</div>

::: warning 从旧版本升级？
先看[升级](#升级)。升级前要先停服并备份。
:::

## 功能概述

UltiSideBar 提供完全可配置的侧边栏计分板（Scoreboard Sidebar）。你可以自定义标题和每一行的内容，支持 Minecraft 颜色代码和 PlaceholderAPI 变量，实现动态数据实时更新。侧边栏会按照你设置的间隔自动刷新内容，例如在线人数、玩家余额、服务器时间等都能实时显示。

拥有权限的玩家可以自主选择是否显示侧边栏（默认只有 OP 有这个权限，见[权限节点](#权限节点)），选择会自动保存到数据库，下次上线仍然保持。你还可以为特定世界禁用侧边栏（比如小游戏世界），玩家在这些世界中侧边栏会自动隐藏，离开后自动恢复。

配置修改后执行 `/sidebar reload` 即可实时生效，无需重启服务器。

## 安装

### 前置依赖

- **UltiTools** 7.8.0 或更高版本，从 [UltiTools 发布页](https://github.com/UltiKits/UltiTools-Reborn/releases/latest)下载最新版。服务端和 Java 的要求见[兼容性](/guide/compatibility)
- **PlaceholderAPI** 2.12.3 或更高版本（可选，但强烈推荐安装，否则变量不会生效）。2.11.6 无法在 Paper 26.3 上加载

### 安装方式一：通过 UPM 安装

在服务器控制台或游戏内执行：

```
/upm install UltiSideBar
```

安装在下次重启时完成。

### 安装方式二：手动安装

1. 从 [UltiSideBar 发布页](https://github.com/UltiKits/UltiSideBar/releases/latest)下载最新版 JAR
2. 将 JAR 文件放入服务器的 `plugins/UltiTools/plugins/` 目录
3. 重启服务器
4. 编辑配置文件 `plugins/UltiTools/pluginConfig/UltiSideBar/config/sidebar.yml`
5. 执行 `/sidebar reload` 使配置生效

### 安装变量扩展

默认的内容行用到三个 PlaceholderAPI 扩展。装好 PlaceholderAPI 并重启后，在控制台执行：

```
/papi ecloud download Player
/papi ecloud download Server
/papi ecloud download Vault
/papi reload
```

余额一行还需要 Vault 和一个经济插件。

## 快速开始

安装完成后，侧边栏会使用内置内容自动显示给所有在线玩家，每位玩家看到自己语言的标题和内容。要定制你自己的侧边栏，打开配置文件 `plugins/UltiTools/pluginConfig/UltiSideBar/config/sidebar.yml`，填写标题和内容行：

```yaml
# 启用侧边栏
enabled: true

# 侧边栏标题（支持颜色代码和 PlaceholderAPI 变量）
title: "&6&l星辰生存服"

# 更新间隔（单位：tick，20 tick = 1 秒）
update-interval: 20

# 侧边栏内容行（支持 PlaceholderAPI 变量）
lines:
  - "&7欢迎, &f%player_name%"
  - ""
  - "&e在线人数: &f%server_online%/%server_max_players%"
  - "&e世界: &f%player_world%"
  - ""
  - "&e金币: &f%vault_eco_balance_formatted%"
  - "&ePing: &f%player_ping%ms"
  - ""
  - "&7现在时间"
  - "&f%server_time_HH:mm:ss%"
  - ""
  - "&6play.starsurv.com"

# 禁用侧边栏的世界列表
world-blacklist:
  - "world_event"

# 玩家首次进入服务器时，侧边栏默认是否开启
default-enabled: true
```

保存后执行 `/sidebar reload`，所有在线玩家的侧边栏会立即更新。你填写的标题和内容行会原样显示给所有玩家，不再随玩家语言变化。

## 命令

| 命令 | 说明 | 权限 | 执行者 |
|------|------|------|--------|
| `/sidebar` | 显示帮助信息 | `ultisidebar.toggle` | 玩家 / 控制台 |
| `/sidebar help` | 与 `/sidebar` 相同 | `ultisidebar.toggle` | 玩家 / 控制台 |
| `/sidebar toggle` | 切换侧边栏显示 | `ultisidebar.toggle` | 仅玩家 |
| `/sidebar on` | 开启侧边栏 | `ultisidebar.toggle` | 仅玩家 |
| `/sidebar off` | 关闭侧边栏 | `ultisidebar.toggle` | 仅玩家 |
| `/sidebar reload` | 重载配置文件 | `ultisidebar.toggle` 和 `ultisidebar.admin` | 玩家 / 控制台 |

命令别名：`/sb`（例如 `/sb toggle` 等价于 `/sidebar toggle`）。帮助里的重载一行只显示给有 `ultisidebar.admin` 的人。控制台不能执行 toggle、on、off，会提示未知命令。

- 全局关闭（`enabled: false`）时执行 on，会回复「服务器已全局禁用侧边栏。」，这次选择不保存。
- 全局关闭时执行 toggle，结果取决于玩家当前的选择：是开启时（包括没有选择过、而 `default-enabled` 为 `true`），会保存为关闭，以后重新打开全局开关，这名玩家也看不到侧边栏；是关闭时，与执行 on 相同。
- 在黑名单世界中执行 on，会回复「侧边栏已开启，但在当前世界中隐藏。」，选择会保存。

### 权限节点

| 权限 | 说明 | 默认 |
|------|------|------|
| `ultisidebar.toggle` | 使用 `/sidebar` 命令，切换自己的侧边栏 | OP（需授权玩家） |
| `ultisidebar.admin` | 重载配置，还需要同时拥有 `ultisidebar.toggle` | OP |

侧边栏的自动显示不检查权限。没有 `ultisidebar.toggle` 的玩家也会看到侧边栏，但无法自己关闭。

## 配置文件

配置文件位置：`plugins/UltiTools/pluginConfig/UltiSideBar/config/sidebar.yml`

新生成的文件是这样的：

```yaml
enabled: true
title: null
update-interval: 20
lines: null
world-blacklist:
  - "world_event"
default-enabled: true
```

| 配置项 | 默认值 | 可用的值 | 说明 |
|---|---|---|---|
| `enabled` | `true` | `true` / `false` | 设为 `false` 时所有玩家都看不到侧边栏 |
| `title` | `null` | 最多 32 个字符 | 标题，支持 `&` 颜色代码和变量；`null`、`''` 或冒号后留空都表示内置标题 |
| `update-interval` | `20` | 1–1200 | 刷新间隔，单位 tick，20 tick = 1 秒 |
| `lines` | `null` | 1–15 行 | 内容行，支持 `&` 颜色代码和变量，`""` 是空行；`null` 表示内置内容 |
| `world-blacklist` | `world_event` | 世界名列表 | 在这些世界中隐藏侧边栏，离开后恢复。要与服务端的世界名完全一致，区分大小写 |
| `default-enabled` | `true` | `true` / `false` | 没有自己选择过的玩家是否看到侧边栏 |

::: danger 这些值会让模块无法启动
启动时遇到下面任何一种，整个模块都不会加载，控制台会写明是哪一项：

- `title` 只有空格，或超过 32 个字符
- `lines` 超过 15 行
- `update-interval` 小于 1 或大于 1200

改好文件后重启。如果是在运行中改错再重载，模块继续使用旧值，`/sidebar reload` 会显示原因；改好后再次重载即可，不用重启。
:::

### 标题和内容的语言

- `title` 或 `lines` 是 `null`、没有写，或与出厂文本完全相同，或 `title` 是空字符串 `''`：显示内置文本。UltiTools 设为 `language: auto` 时，每位玩家看到自己语言的版本。
- `lines: []` 或不是列表的值也显示内置内容，并在控制台警告。不要用空列表来关闭侧边栏，请用 `enabled: false`。
- 填写了自己的内容：所有玩家看到同一份。

一份完整的自定义配置：

```yaml
# 是否启用侧边栏功能
# 设为 false 将完全关闭侧边栏，所有玩家都看不到
enabled: true

# 侧边栏标题
# 支持 & 颜色代码和 PlaceholderAPI 变量
# 长度限制：最多 32 个字符，留空使用内置标题
title: "&6&l星辰生存服"

# 内容刷新间隔（单位：tick，20 tick = 1 秒）
# 范围：1-1200（最短 0.05 秒，最长 60 秒）
# 推荐值：20（每秒刷新一次）
# 如果侧边栏内容不需要频繁更新，可以设大一些来降低性能开销
update-interval: 20

# 侧边栏内容行
# 每一行支持 & 颜色代码和 PlaceholderAPI 变量
# 空字符串 "" 表示空行
# 行数限制：1-15 行
lines:
  - "&7欢迎, &f%player_name%"          # 欢迎信息，显示玩家名
  - ""                                  # 空行
  - "&e在线人数: &f%server_online%/%server_max_players%"  # 在线/最大人数
  - "&e世界: &f%player_world%"            # 当前世界名
  - ""                                  # 空行
  - "&e金币: &f%vault_eco_balance_formatted%"  # Vault 经济余额
  - "&ePing: &f%player_ping%ms"         # 玩家网络延迟
  - ""                                  # 空行
  - "&7现在时间"                         # 静态文字
  - "&f%server_time_HH:mm:ss%"          # 服务器当前时间
  - ""                                  # 空行
  - "&6play.starsurv.com"              # 服务器地址

# 禁用侧边栏的世界
# 进入列表中的世界时，侧边栏会自动隐藏
# 离开这些世界后会自动恢复
world-blacklist:
  - "world_event"

# 没有自己选择过的玩家是否看到侧边栏
# true: 自动看到侧边栏
# false: 需要执行 /sidebar on 才能看到（需要 ultisidebar.toggle 权限）
default-enabled: true
```

### 自定义内置文字

想改内置的标题、内容行或命令回复，又要保留每种语言各一份，不要填 `sidebar.yml`，而是改消息文件：

1. 编辑 `plugins/UltiTools/pluginConfig/UltiSideBar/messages/zh.yml`（英文写 `en.yml`），只写要改的键：

   ```yaml
   sidebar.layout.title: "<gold><bold>星辰生存服"
   sidebar.layout.address: "<gold>play.starsurv.com"
   ```

2. 执行 `/ul reload UltiSideBar`。

内置内容的键是 `sidebar.layout.` 加上 `title`、`welcome`、`online`、`world`、`balance`、`ping`、`time_label`、`time` 或 `address`。这里的颜色使用 MiniMessage 标签，不是 `&` 代码。详细步骤见[自定义语言](/guide/essentials/language)。

### 每行的长度

每行最多 40 个字符，颜色代码也算在内，每个 `&#RRGGBB` 颜色占 14 个字符。超出的部分不显示。

### 颜色代码参考

使用 `&` 加颜色字符来设置颜色：

| 代码 | 颜色 | 代码 | 颜色 | 代码 | 样式 |
|------|------|------|------|------|------|
| `&0` | 黑色 | `&8` | 深灰 | `&l` | 粗体 |
| `&1` | 深蓝 | `&9` | 蓝色 | `&m` | 删除线 |
| `&2` | 深绿 | `&a` | 浅绿 | `&n` | 下划线 |
| `&3` | 深青 | `&b` | 青色 | `&o` | 斜体 |
| `&4` | 深红 | `&c` | 红色 | `&k` | 乱码（不断变化） |
| `&5` | 紫色 | `&d` | 粉色 | `&r` | 重置 |
| `&6` | 金色 | `&e` | 黄色 | | |
| `&7` | 灰色 | `&f` | 白色 | | |

也可以用 `&#RRGGBB` 写任意颜色，例如 `&#FF8800`。颜色写在样式前面：`&6&l` 是金色粗体，`&l&6` 会丢掉粗体。

### 常用 PlaceholderAPI 变量

| 变量 | 说明 |
|------|------|
| `%player_name%` | 玩家名称 |
| `%player_ping%` | 玩家延迟（ms） |
| `%player_health%` | 玩家生命值 |
| `%player_food_level%` | 玩家饥饿值 |
| `%server_online%` | 在线人数 |
| `%server_max_players%` | 最大人数 |
| `%server_tps%` | 服务器 TPS，一次显示三个数字（1、5、15 分钟） |
| `%server_tps_1%` | 最近 1 分钟的 TPS，只有一个数字 |
| `%player_world%` | 当前世界名称 |
| `%vault_eco_balance%` | 玩家余额，精确数字 |
| `%vault_eco_balance_formatted%` | 缩写的余额（例如 1.2k），不带货币符号，不显示完整小数 |
| `%server_time_HH:mm:ss%` | 服务器时间 |

更多变量请参考 [PlaceholderAPI Wiki](https://github.com/PlaceholderAPI/PlaceholderAPI/wiki/Placeholders)。使用变量前需要先安装 PlaceholderAPI 和对应的扩展，见[安装变量扩展](#安装变量扩展)。

## 使用教程

### 场景一：给服务器配置一个简洁的信息栏

假设你想显示服务器名称、在线人数和服务器IP，配置这样写就够了：

```yaml
enabled: true
title: "&b&l星辰生存服"
update-interval: 40
lines:
  - "&f欢迎来到星辰生存服!"
  - ""
  - "&e在线: &a%server_online% &7/ &f%server_max_players%"
  - ""
  - "&dplay.starsurv.com"
default-enabled: true
world-blacklist: []
```

`update-interval: 40` 表示每 2 秒刷新一次，内容简单的话不用太频繁。

### 场景二：在小游戏世界隐藏侧边栏

如果你的服务器有小游戏世界（比如 `minigames`、`bedwars`），这些世界有自己的计分板，本模块会对它们的私有计分板让路；若不希望在那里尝试显示，可加黑名单：

```yaml
world-blacklist:
  - "minigames"
  - "bedwars"
  - "world_event"
```

玩家从这些世界回到普通世界时，侧边栏会自动恢复。

### 场景三：玩家自己关闭侧边栏

有些玩家不喜欢侧边栏遮挡视野。先给玩家切换权限，默认只有 OP 有：

```
/lp group default permission set ultisidebar.toggle true
```

之后玩家可以随时使用 `/sidebar off` 关闭，下次上线也不会重新出现。想恢复的话执行 `/sidebar on` 即可。

如果你希望玩家默认不看到侧边栏（让玩家自己选择开启），把 `default-enabled` 改为 `false`，并同样给玩家切换权限：

```yaml
default-enabled: false
```

它只影响没有保存过选择的玩家。从 3.0.0 或更早版本升级的服务器见[升级](#升级)。

### 场景四：显示多种经济信息

如果你的服务器安装了 Vault 和经济插件，可以显示详细的经济信息：

```yaml
lines:
  - "&6&l经济信息"
  - "&e金币: &f%vault_eco_balance_formatted%"
  - "&e点券: &f%playerpoints_points%"
  - ""
  - "&6&l个人信息"
  - "&ePing: &f%player_ping%ms"
  - "&e游戏时长: &f%statistic_hours_played%h"
```

注意：`%playerpoints_points%` 需要安装 PlayerPoints 插件和对应的 PAPI 扩展。

## 常见问题

### 1. 安装后不生效怎么办？

确认以下几点：
- UltiTools 版本是否为 7.8.0 或更高
- JAR 文件是否放在 `plugins/UltiTools/plugins/` 目录下（注意不是 `plugins/` 根目录）
- 是否重启了服务器（首次安装需要重启，`/ul reload` 不能加载新 JAR）
- 检查控制台是否有报错信息。标题过长或只有空格、行数过多、间隔超出范围都会让模块无法加载，见[配置文件](#配置文件)

### 2. 改了配置文件没效果？

保存配置文件后需要执行 `/sidebar reload` 命令才能生效。如果回复中有错误原因，说明新值没有被接受，仍在使用旧值。注意检查 YAML 格式是否正确，缩进必须使用空格而不是 Tab。

### 3. 权限怎么设置？

UltiSideBar 使用两个权限节点：
- `ultisidebar.toggle` — 使用 `/sidebar` 及其全部子命令。默认只有 OP 有，需明确授予玩家。
- `ultisidebar.admin` — 执行 `/sidebar reload` 时还需要这个权限。默认只有 OP。

使用 LuckPerms 等权限插件来管理。例如给 VIP 组添加切换权限：
```
/lp group vip permission set ultisidebar.toggle true
```

### 4. PlaceholderAPI 变量显示原始文本（没有被替换）？

- 确认已安装 PlaceholderAPI 2.12.3 或更高版本
- 确认已安装对应的扩展：`%player_…%` 需要 `Player`，`%server_…%` 需要 `Server`，`%vault_…%` 需要 `Vault`。例如执行 `/papi ecloud download Vault` 然后 `/papi reload`
- 如果变量来自第三方插件（如 PlayerPoints），需要安装该插件对应的 PAPI 扩展
- 控制台如果显示「未找到 PlaceholderAPI！变量将无法使用。」（控制台语言为英文时是 `PlaceholderAPI not found! Variables will not work.`），说明 PAPI 没装或没加载成功

### 5. 侧边栏和其他插件的计分板冲突了怎么办？

Minecraft 每个玩家同时只能显示一个侧边栏。其他插件（如小游戏插件）给玩家显示私有计分板时，本模块会让路，等它关闭后再显示；主计分板上的侧边栏（包括用原版命令设置的）会被本模块顶替。可选操作：
- 把有计分板冲突的世界加入 `world-blacklist`
- 同时使用 UltiEssentials 时，只保留一个侧边栏：把 UltiEssentials 的 `config/essentials.yml` 中 `features.scoreboard.enabled` 设为 `false`，或把本模块的 `enabled` 设为 `false`
- 让有 `ultisidebar.toggle` 权限的玩家执行 `/sidebar off`。它在所有世界生效，不只是当前世界

开着侧边栏时，名字前缀、队伍颜色、名字下方的血量和玩家列表里的分数仍会显示。请不要让其他插件往本模块的计分板里写目标或队伍，这些内容可能被覆盖。

### 6. 侧边栏太卡了怎么办？

- 增大 `update-interval` 的值，比如改成 `40`（2 秒刷新）或 `100`（5 秒刷新）
- 减少 `lines` 的行数
- 减少使用计算开销大的 PlaceholderAPI 变量

## 数据存储

玩家的侧边栏开关偏好自动保存到 UltiTools 配置的数据源中（JSON / SQLite / MySQL），无需额外配置。

- 数据表名：`sidebar_preferences`
- 字段：`player_uuid`（玩家 UUID）、`enabled`（是否启用，布尔值）
- 只保存玩家自己的选择，自动显示不会写入
- 每位玩家的选择在进服时读取一次。直接改数据库后，需要玩家重新进服，或执行 `/sidebar reload`
- 使用 SQLite 时，断电或系统崩溃可能丢失最近几次选择。要让每次保存都立即写入磁盘，把 `plugins/UltiTools/config.yml` 的 `sqlite.synchronous` 设为 `FULL` 并重启

## 升级

1. 停止服务器，备份服务器文件和数据库。
2. 先升级 UltiTools，再把旧的 UltiSideBar JAR 换成最新版，然后启动服务器。UltiTools 7.x 会拒绝加载 2.0.0 及更早的模块 JAR。
3. 打开 `sidebar.yml`，检查下面几项。

- **标题和内容行**：与旧版出厂文本完全相同的标题或整份内容行，现在算作内置文本，按每位玩家的语言显示。改过的文本原样保留，全服显示同一份。
- **失效的变量**：如果改过的内容行里还有 `%world_name%` 或 `%server_time_hh:mm:ss%`（来自 1.0.0），请手动改成 `%player_world%` 和 `%server_time_HH:mm:ss%`。模块不再自动修改你的内容行。
- **自定义语言文件**：从 UltiTools 6.x 升级时，旧 `lang/` 文件里的文字不再读取，请按[自定义内置文字](#自定义内置文字)重新填写。6.x 的旧键名见 [UltiSideBar 键名对照表](https://github.com/UltiKits/UltiSideBar/blob/master/docs/migration-6x-to-7x.md)。
- **`default-enabled: false`**：3.0.0 及更早版本会把自动显示也存成玩家的选择。改为 `false` 后，这些玩家仍会看到侧边栏，直到自己关闭。4.0.0 起不再保存自动显示。

如果用 UPM 更新，`/upm update` 按目录标识 `ultisidebar` 查找本模块；重载和卸载使用模块名 `UltiSideBar`。`/upm uninstall UltiSideBar` 在下次重启时生效，重启前侧边栏照常工作。

## 更新日志

完整记录见 [UltiSideBar 发布页](https://github.com/UltiKits/UltiSideBar/releases)。

### v4.0.1 (2026-12-25)

- `title: ''` 显示内置标题，与 `null` 或冒号后留空相同，不再让模块无法加载。标题仍然最多 32 个字符，只有空格的标题仍会被拒绝。
- `title` 上方自动生成的注释写明了这三种写法，没有改过的旧注释会自动更新。

完整说明见 [4.0.1 发布页](https://github.com/UltiKits/UltiSideBar/releases/tag/v4.0.1)。

### v4.0.0 (2026-12-23)

#### 变更

- 需要 UltiTools 7.8.0 或更高版本，更早的框架会拒绝加载。`sidebar.yml` 无需改动。
- 自动显示不再存成玩家的选择，因此修改 `default-enabled` 对没有选择过的玩家有效。旧版本已经存下的选择仍然有效。
- 玩家的选择在进服时读取一次。直接改数据库后需要重新进服或执行 `/sidebar reload`。
- 用 `/sidebar on` 或 `/sidebar toggle` 开启时，会说明侧边栏已全局关闭，或在当前世界中隐藏。
- 侧边栏在进服约半秒后出现。
- SQLite 默认使用 `NORMAL` 写入方式，断电时可能丢失最近几次选择，见上文「数据存储」。

#### 修复

- 侧边栏开启时，名字下方的血量和玩家列表里的分数保持显示。
- 进服后半秒内执行 `/sidebar off`，侧边栏不会再出现。
- 读取玩家选择失败时会记录警告并自动重试，先隔 5 秒，之后最长隔 60 秒。

### v3.0.0 (2026-12-06)

#### 变更

- 需要 UltiTools 7.1.0 或更高版本、Paper 26.3 和 Java 25。变量需要 PlaceholderAPI 2.12.3 或更高版本。
- `title` 和 `lines` 默认为 `null`。`language: auto` 时，每位玩家看到自己语言的内置标题和内容；填写了自己的值则全服相同。
- 模块不再改写 `sidebar.yml` 里的标题和内容行，也不再自动修正旧变量。
- 不再读取 `lang/` 文件，自定义文案改写到 `messages/<语言>.yml`。
- 控制台执行 `/sidebar toggle`、`on`、`off` 会提示未知命令。

### v2.0.0 (2026-10-21)

#### 变更

- 本版本需要 UltiTools-API 6.3.0 或更高版本，并将 `plugin.yml` 中的 `api-version` 从上一个发布版本 1.0.0
  的 `620` 提升到 `630`。更早的框架会在模块启动逻辑运行之前拒绝加载本模块。加载新的模块 JAR 需要重启服务器；
  `/ul reload` 不会加载它（UltiKits/UltiTools-Reborn#544）。

- `plugin.yml` 现在声明 `identify-string: ultisidebar`，即本模块在 UltiCloud 模块目录中的条目键。框架的更新检查和
  `/upm update` 会跳过未声明该键的模块，因此本模块现在会参与两者：带有同一键的更高发布版本会在启动时提示，
  并可用 `/upm update` 安装（UltiKits/UltiTools-Reborn#474）。

- `config/sidebar.yml` 中的 `lines: []`（或 `lines: ~`），以及不是列表的 `lines` 值（`''`、一个词、一个映射），现在改用出厂的 12 行。
  侧边栏改用出厂行，框架记录一条 WARNING，写明 `lines`、
  你写下的值与该默认值。文件保持你写的原样。早期版本（UltiTools 6.2.x、UltiSideBar 1.0.0）会把 `[]` 重置为默认值并给出警告，
  `~` 则会把默认值写入文件。侧边栏按服务器语言显示出厂行（与其他内置文本相同），模块也不再在启动或 `/ul reload` 时额外记录
  一条“模块对 'lines' 的更改未写入”的 WARNING，服务器停止时也不再报告未保存的更改（UltiKits/UltiSideBar#36）。

- 超过 15 条的 `lines` 列表现在会在加载时拒绝本模块，并指出字段、条数与上限（`field 'lines' size 16 is out of bounds [1, 15]`），
  文件保持原样。早期版本（UltiTools 6.2.x）会把过长的列表重置为默认值并给出警告（UltiKits/UltiSideBar#31）。

- （仅适用于 2.0.0；3.0.0 起不再改写文件）`config/sidebar.yml` 中的侧边栏标题与内容行设置在模块启动时按服务器语言写入，文件内容即侧边栏显示的内容
  （`language: en` 下为 `title: '&6&lMy Server'` 与英文内容行）。仍为内置文本（任一语言的内置文本，或旧版本的
  出厂默认值）的设置会跟随 `language`：模块启动或执行 `/ul reload` 后改写为当前语言的文本。你改过的标题和自定义行会保留，
  但有一个例外：即使 `lines` 列表已经编辑过，其中完整匹配旧默认行 `&e世界: &f%world_name%` 或
  `&f%server_time_hh:mm:ss%` 的条目仍会分别迁移为 `&e世界: &f%player_world%` 或
  `&f%server_time_HH:mm:ss%`，并保存结果。此次迁移不会改动其他行。
  若想保留内置文本又不让它跟随语言，请至少改动一个字符（UltiKits/UltiSideBar#24）。写入的是本模块的内置文本：请在 `config/sidebar.yml` 中修改这些设置；修改已解压的语言文件不会改变它们（旧版本同样从不从语言文件读取它们）。

- 缺少 PlaceholderAPI 以及 `sidebar.yml` 无法保存时的控制台警告现在跟随 `language` 设置。

#### 修复

- `config/sidebar.yml` 中各配置项上方的注释现在取自模块的语言文件：`language: en` 的服务器全新安装时写入英文注释
  （此前所有语言下都写入纯中文注释）。框架在这六项上写下的注释（包括旧版本写下的中文注释）会在下次启动时、以及你修改
  `language` 并执行不带参数的 `/ul reload` 后切换为服务器语言；配置值不变，你自己写的注释保持原样（UltiKits/UltiTools-Reborn#611）
  （UltiKits/UltiSideBar#32）。

- 其他插件改动侧边栏所用的计分板后，侧边栏现在会恢复：若其他插件注销了侧边栏的目标、清空或占用了其显示位置、
  或重置了分数，下一次刷新会重新注册目标、放回显示位置并重画所有内容行。内容变化时只重置本模块之前写入的行；
  此前会对计分板上的每个条目在所有目标上执行重置，同时清掉其他插件在同一计分板上的名字下方、玩家列表或侧边栏分数
  （UltiKits/UltiSideBar#30）。

- 侧边栏现在会对其它插件的私有计分板（例如 UltiEssentials 的计分板）让路：该计分板保持显示，玩家回到主计分板后
  本侧边栏才显示。主计分板上的侧边栏（包括用原版命令设置的侧边栏）仍会被顶替，与以往版本一致。
  `/sidebar on` 与 `/sidebar toggle` 在另一个计分板占用该位置时会如实说明（选择仍会保存），
  `/sidebar off` 也不再移除其它插件的侧边栏。UltiEssentials 的侧边栏同时开启时，启动后控制台会有一行提示
  （UltiKits/UltiSideBar#26）。

- 侧边栏开启时，名字前缀和主计分板上的其它队伍（UltiEssentials 的名字前缀、原版 `/team` 队伍、其它插件的队伍）
  现在都会显示：侧边栏自己的计分板会带上服务器主计分板的队伍，并在每次刷新时跟随其变化；此前开着侧边栏的
  玩家看不到任何人的队伍前缀。与某个队伍成员名字完全相同的侧边栏行保持原样，不会带上该队伍的前缀（UltiKits/UltiSideBar#27）。

- 只在第 40 个字符之后才不同的两行侧边栏内容现在都会显示；此前第二行会顶替第一行（UltiKits/UltiSideBar#17）。

- 在 `default-enabled: false` 时，重载（`/sidebar reload`、`/ul reload UltiSideBar`）现在会保留自己开启了侧边栏的在线
  玩家的侧边栏；此前重载会移除它且不再恢复。`default-enabled` 现在只作用于没有保存过选择的玩家（UltiKits/UltiSideBar#20）。

- 重载本模块（`/ul reload UltiSideBar` 或 `/sidebar reload`）现在还会刷新其语言目录——此前本模块自身的重载
  覆盖方法跳过了这一步；配置仍然只重载一次，只是改由框架而非模块执行。通过 `/upm uninstall UltiSideBar`
  卸载本模块时仍会先执行本模块自身的侧边栏关闭；之后本模块的命令现在会被真正移除，其监听器也不再触发，
  此前两者都会保持生效，直到服务器重启（UltiKits/UltiSideBar#16）。

### v1.0.0 (2026-02-18)

初始版本发布。

新增：
- 自定义侧边栏标题和多行内容，支持颜色代码
- PlaceholderAPI 变量支持，动态数据实时显示
- 玩家偏好持久化存储（开关状态保存到数据库）
- 内容缓存性能优化，仅在内容变化时更新计分板
- 世界黑名单功能，特定世界自动隐藏侧边栏
- 可配置的刷新间隔（1-1200 tick）
- `/sidebar toggle/on/off` 玩家自主控制
- `/sidebar reload` 配置热重载
- 玩家加入/离开/切换世界时自动处理侧边栏状态
- 中英文双语支持
