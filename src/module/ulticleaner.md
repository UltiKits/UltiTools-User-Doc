# UltiCleaner - 高性能服务器清理模块

UltiCleaner 会删除掉落物和指定的实体。服主要先决定哪些东西必须保留，再用两堆测试物品检查规则。

::: danger 第一次启动就会开始倒计时
默认每 5 分钟清一次掉落物，每 10 分钟清一次实体。没有撤销命令。**先停服备份，在无人游玩的测试副本上安装和试清。** 核对完保护名单，再把配置和模块一起放到正式服。

别用 `/clear` 试清。那是原版清空背包的命令。
:::

::: warning 从旧版本升级？
先看[升级](#升级)。升级前要先停服并备份。
:::

## 功能概述

默认规则如下。

- **地面物品**按堆清理，不动玩家背包、箱子里的物品和已放置的方块。保留钻石、绿宝石、下界之星、信标和鞘翅，也保留有自定义显示名称或掉落还不到 30 秒的物品。白名单挡不住游戏本身的自然消失。
- **实体**只清僵尸、骷髅、苦力怕、蜘蛛、洞穴蜘蛛、末影人、女巫、史莱姆和幻翼。跳过已命名、拴住、驯服或标记为不会自然消失的生物。
- **世界**按名字排除。`world_creative` 默认不参与清理。其他创造世界要自己加入名单。

::: danger 4.0.1 及更早版本不要把 ITEM 写进 entity.types
这些版本的实体清理会跳过物品保护。即使金锭在白名单里，`/clean entities` 也能把它删掉。升级前只填确实要清除的生物类型。
:::

从 4.0.2 起，把 `ITEM` 加入 `entity.types` 会让实体清理也处理掉落物。选取目标和实际删除前都会检查物品白名单（`item.whitelist`）、改名保护（`item.ignore-named`）和新掉落物保护（`item.ignore-recent`）。例如，在测试副本上把金锭加入白名单，丢下金锭和未改名的泥土。按默认设置等满 30 秒后运行 `/clean entities`，泥土会被清掉，金锭会留下。

## 安装

先装好 UltiTools 7.8.0 或更高版本。下面两种方式选一种。

**方式一：通过 UPM 在线安装**

```
/upm install UltiCleaner
```

用 `/upm pending` 核对请求，完整重启。控制台执行命令时去掉开头的 `/`。

**方式二：手动安装**

1. 停服。核对 [UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/latest) 和[服务端、Java 版本](/guide/compatibility)，从 [UltiCleaner 发布页](https://github.com/UltiKits/UltiCleaner/releases/tag/v4.0.2)下载 `UltiCleaner-4.0.2.jar`
2. 将 JAR 文件放入服务器的 `plugins/UltiTools/plugins/` 目录
3. 重启服务器

在 `/ul list` 中确认 UltiCleaner 的版本。本文以 4.0.2 为例。打开首次启动生成的 `plugins/UltiTools/pluginConfig/UltiCleaner/config/cleaner.yml`。

## 快速开始

1. 在原文件里把 `item.enabled`、`entity.enabled` 和 `smart.enabled` 都改为 `false`。点号表示层级，例如 `item.enabled` 指 `item:` 下面的 `enabled:`。
2. 在 `item` 下找到 `whitelist:`。保留原来的五行，在 `- ELYTRA` 下方对齐加一行 `- GOLD_INGOT`。不要再建第二个 `item:`。
3. 保存并执行 `/ul reload UltiCleaner`。确认控制台没有配置错误，再执行 `/clean status`。两项定时都应显示已关闭。智能清理要另看文件里的开关。

![定时物品清理和定时实体清理都已关闭](/images/modules/ulticleaner-status-zh.webp "两项定时已关，手动命令仍然有效。")

4. 在未排除的世界里分开丢一堆圆石和一块金锭，不要改名。留在附近，等游戏内过了 30 秒。服务器暂停或区块没加载时，多等一会儿。
5. 执行 `/clean check`。如果只有这两堆，地面物品数应为 2。**这只是统计，没有预演功能。**
6. **只在测试副本上**执行 `/clean items`，它会立即清理所有未排除世界的合格掉落物。应看到清理了 1 个，地上只剩金锭。再用 `/clean check` 核对，最后捡回金锭。

![清理前有两堆地面物品，实际清理一堆](/images/modules/ulticleaner-clean-zh.webp "白名单里的金锭也算进统计。")

如果金锭也消失了，先别开放服务器。检查材料名拼写、重载日志和模块版本，4.0.1 及更早版本还要检查 `entity.types`，确认没有其他清理插件或玩家捡取物品。误删后先停服保留现场，再从备份核对和恢复。

## 自动清理

先只把 `item.enabled` 改回 `true`，重载后用 `/clean status` 查看倒计时。到点前会全服广播提醒。检查过 `entity.types` 和生物保护规则后，再按需打开 `entity.enabled`。

<div class="module-gallery">

![聊天栏显示清理前 5 秒和 3 秒的提醒，随后报告清理了 5 个地面物品](/images/modules/gallery/ulticleaner-1-countdown-zh.webp "清理前提醒玩家捡起掉落物，结束后公布实际清理数量。")

</div>

**智能清理默认关闭，开启后不等倒计时。** `smart.enabled` 设为 `true` 并重载后，每 100 个游戏刻（正常约 5 秒）检查一次。默认掉落物超过 2000 堆或指定生物超过 1000 个，就清理超标的类别。两类共用 60 秒冷却。服务器变慢时，触发门槛还会降低。

## 命令

玩家和控制台都可以用 `/clean` 或 `/cleaner`。权限 `ulticleaner.clean` 默认仅 OP 有。**能看统计的人也能执行删除**，只授给可信管理员。

| 命令 | 说明 |
|------|------|
| `/clean items` | 立即清理地面物品，跳过 `worlds.blacklist` 中的世界 |
| `/clean entities` | 立即清理配置的实体类型，跳过 `worlds.blacklist` 中的世界 |
| `/clean all` | 同时清理物品和实体，跳过 `worlds.blacklist` 中的世界 |
| `/clean check` | 显示服务器实体统计：地面物品数、可清理生物数、总实体数、已加载区块数、当前 TPS |
| `/clean status` | 显示清理状态：下次物品/实体清理倒计时、当前是否正在清理、TPS 状态 |

- `/clean check` 的物品数和生物数包含受保护的目标，也包含黑名单世界，所以实际清理的数量可能少得多。
- 关闭定时清理后，`/clean status` 对应的一行显示「定时物品清理: 已关闭」或「定时实体清理: 已关闭」。
- 通过 RCON 执行清理命令，只能收到「已开始清理」这一行。结果请看服务器控制台，或再执行 `/clean check`。

## 配置文件

配置文件路径：`plugins/UltiTools/pluginConfig/UltiCleaner/config/cleaner.yml`

下面是默认值和说明：

```yaml
# ============ 物品清理 ============
item:
  enabled: true              # 只控制定时物品清理
  interval: 300                              # 清理间隔（单位：秒，范围：10-3600）
  warn-times:                                # 清理前的警告时间点（单位：秒）
    - 60
    - 30
    - 10
    - 5
    - 3
    - 2
    - 1
  whitelist:                                 # 物品白名单，这些物品不会被清理（使用 Material 名称）
    - DIAMOND
    - EMERALD
    - NETHER_STAR
    - BEACON
    - ELYTRA
  ignore-named: true                         # 忽略有自定义显示名称的物品（例如用铁砧改名的物品）
  ignore-recent: 30                          # 忽略最近掉落的物品（单位：秒，范围：0-300，0 表示不忽略）

# ============ 实体清理 ============
entity:
  enabled: true                              # 是否启用定时实体清理（不影响智能清理和手动清理）
  interval: 600                              # 清理间隔（单位：秒，范围：10-7200）
  warn-times:                                # 实体清理前的警告时间点（单位：秒）
    - 60
    - 30
    - 10
    - 5
    - 3
    - 2
    - 1
  types:                                     # 要清理的实体类型（使用 EntityType 名称）
    - ZOMBIE
    - SKELETON
    - CREEPER
    - SPIDER
    - CAVE_SPIDER
    - ENDERMAN
    - WITCH
    - SLIME
    - PHANTOM
  whitelist-named: true                      # 不清理有自定义名称的实体（如用命名牌命名的）
  whitelist-leashed: true                    # 不清理被拴绳栓住的实体
  whitelist-tamed: true                      # 不清理被驯服的实体（如驯服的狼/猫）
  whitelist-persistent: true                 # 不清理带持久化标记的生物（例如用过命名牌或捡过装备的怪物）

# ============ 世界设置 ============
worlds:
  blacklist:                                 # 不进行清理的世界（世界名称）
    - world_creative

# ============ 智能清理 ============
smart:
  enabled: false                             # 是否启用智能清理（基于实体数量阈值自动触发）
  item-threshold: 2000                       # 物品数量阈值（范围：100-10000，超过触发清理，含受保护的物品）
  mob-threshold: 1000                        # 生物数量阈值（范围：100-5000，超过触发清理，含受保护的生物）
  cooldown: 60                               # 智能清理冷却时间（单位：秒，范围：30-600）

# ============ 分批处理 ============
batch:
  size: 50                                   # 每 tick 清理的实体数量（范围：10-500）
  show-progress: false                       # 是否向 OP 显示清理进度

# ============ TPS 自适应 ============
tps:
  adaptive-enabled: true                     # 是否启用 TPS 自适应阈值调整
  sample-window: "1m"                        # TPS 采样窗口（可选值：1m / 5m / 15m）
  low-threshold: 18.0                        # 低 TPS 阈值（范围：10-20，低于此值时降低清理阈值）
  critical-threshold: 15.0                   # 严重低 TPS 阈值（范围：5-18）
  low-reduction: 30                          # 低 TPS 时阈值降低百分比（范围：0-80）
  critical-reduction: 50                     # 严重低 TPS 时阈值降低百分比（范围：0-90）

# ============ 消息设置 ============
messages:                                    # 留空表示使用内置文本，按每位玩家的语言显示
  warn:                                      # 物品清理警告，可用 {TIME}
  entity-warn:                               # 实体清理警告，可用 {TIME}
  item-cleaned:                              # 物品清理完成，可用 {COUNT}
  entity-cleaned:                            # 实体清理完成，可用 {COUNT}
  smart-triggered:                           # 触发智能清理
  clean-progress:                            # 清理进度，可用 {CURRENT} 和 {TOTAL}
  clean-cancelled:                           # 清理被其他插件取消
```

修改后执行 `/ul reload UltiCleaner`。重载会重新读取文件，并重置清理倒计时。

::: danger 这些值会让模块无法启动
启动时遇到下面任何一种，整个模块都不会加载，所有清理都会停止，控制台会写明是哪一项：

- 数字超出上面注释里的范围，例如 `item.interval: 5`
- `tps.sample-window` 写成空字符串 `""`

改好文件后重启。如果是在运行中改错再重载，模块继续使用全部旧值；改好后再次重载即可。
:::

### 在面板中修改列表

在面板里改了 `item.whitelist`、`entity.types` 或 `worlds.blacklist` 后，不需要重载，下一次清理就按新名单进行，清理倒计时也不会重置。

如果修改时正好有一次清理在进行：新加的保护对还没移除的物品和生物立即生效；取消的保护从下一次清理开始生效。这也适用于 `item.ignore-named`、`item.ignore-recent` 和 `entity` 下的各项 `whitelist-*` 设置。

### 关闭实体清理

`entity.enabled: false` 只关闭定时清理。智能清理、`/clean entities` 和 `/clean all` 仍能清理名单中的实体，包括列入名单的掉落物。要完全停止自动清理实体，请同时设置：

```yaml
entity:
  enabled: false
smart:
  enabled: false       # 同时也会关闭按物品数量触发的清理
```

不要用 `entity.types: []` 来关闭：空列表会使用默认的生物类型，并在控制台警告。

### 哪些生物不会被清理

- `whitelist-persistent` 保留带持久化标记的生物，例如用过命名牌的怪物，或捡过装备的怪物。
- 要让命名牌命名的怪物也能被清理，`whitelist-named` 和 `whitelist-persistent` 都要设为 `false`。
- 没有这个标记的村民、牛等生物，只要写进了 `entity.types`，仍会被清理。

### 广播消息

`messages` 下的七条默认都是空的，玩家看到自己语言的内置文本（UltiTools 设为 `language: auto` 时）。留空、`null` 和空字符串 `''` 效果相同，都使用内置文本，所以不能用空字符串来关闭某条广播。

- **全服统一文字**：直接在 `cleaner.yml` 中填写，支持 `&` 颜色代码。所有玩家看到同一份，不再区分语言。与出厂文本完全相同的内容仍算内置文本。

  ```yaml
  messages:
    warn: "&c[扫地] &f地面物品将在 &e{TIME} &f秒后消失！"
  ```

- **只改某一种语言**：保持 `cleaner.yml` 中为空，在 `plugins/UltiTools/pluginConfig/UltiCleaner/messages/zh.yml`（英文写 `en.yml`）中填写，再执行 `/ul reload UltiCleaner`。这里使用 MiniMessage 标签和 `<time>`、`<count>`、`<current>`、`<total>`：

  ```yaml
  cleaner.item.warn: "<red>[扫地] <white>地面物品将在 <yellow><time> <white>秒后消失！"
  ```

详细步骤见[自定义语言](/guide/essentials/language)。两处的对应关系：

| `cleaner.yml` 中的键 | `messages/<语言>.yml` 中的键 |
|---|---|
| `messages.warn` | `cleaner.item.warn` |
| `messages.entity-warn` | `cleaner.entity.warn` |
| `messages.item-cleaned` | `cleaner.item.cleaned` |
| `messages.entity-cleaned` | `cleaner.entity.cleaned` |
| `messages.smart-triggered` | `cleaner.smart.clean.triggered` |
| `messages.clean-progress` | `cleaner.clean.progress` |
| `messages.clean-cancelled` | `cleaner.clean.cancelled` |

### 消息占位符说明

| 占位符 | 说明 |
|--------|------|
| `{TIME}` | 清理倒计时剩余秒数 |
| `{COUNT}` | 清理的物品/实体数量 |
| `{CURRENT}` | 到目前为止处理的数量，包括被跳过的 |
| `{TOTAL}` | 需要处理的总数量 |

### 其他规则

- `warn-times` 按整数秒读取，写错的项会在控制台点名并跳过。列表为空或全部无法读取时使用 `[60, 30, 10, 5, 3, 2, 1]`，不会关闭警告。
- `entity.types` 里拼错的名称会逐项警告。如果全部拼错，就不会清理任何实体。
- `item.whitelist` 接受 `diamond` 这样的小写名称。未知的材料名会警告，并且不起保护作用。
- 旧的 `messages.prefix` 和四个 `chunk.*` 键不再读取，每次启动和重载都会警告，可以删除。要改前缀，请改每条消息本身。
- 任一清理正在进行时，手动清理命令会被拒绝。
- `/upm uninstall UltiCleaner` 在下次重启时生效，重启前清理照常进行。

## 使用教程

以下都是局部改动。按键名修改原文件，保留其他设置和之前加的保护项。人数只用来举例，先按本服实际数量和卡顿情况试调。

### 场景一：小型生存服（10-20人）

想给玩家更多时间捡回物品，可以把间隔延长到 10 分钟，保护刚掉落的前 60 秒。游戏本身仍会让物品自然消失。

```yaml
item:
  interval: 600        # 10 分钟清理一次
  ignore-recent: 60    # 忽略最近 1 分钟内掉落的物品
smart:
  enabled: false       # 关闭智能清理
```

### 场景二：中型服务器（50人左右）

如果物品会突然堆积，可以试用下面的阈值。批次加大能更快清完，也会增加每个游戏刻的负担。

```yaml
item:
  interval: 300        # 5 分钟清理一次
smart:
  enabled: true
  item-threshold: 1500
  mob-threshold: 800
batch:
  size: 100            # 每 tick 清理 100 个，加快速度
```

### 场景三：大型服务器（100人以上）

以下设置会更早触发清理，冷却也更短。先确认不会频繁误删，再决定是否使用。

```yaml
item:
  interval: 180        # 3 分钟清理一次
smart:
  enabled: true
  item-threshold: 1000
  mob-threshold: 500
  cooldown: 30         # 缩短冷却到 30 秒
tps:
  adaptive-enabled: true
  low-threshold: 19.0  # 更敏感的 TPS 检测
batch:
  size: 200
  show-progress: true  # 给 OP 显示进度，方便监控
```

### 场景四：保护特定物品不被清理

白名单保护的是掉落在地上的物品，不涉及已经放置的方块。如果你希望钻石方块、不死图腾这类贵重物品掉在地上时不被清理：

```yaml
item:
  whitelist:
    - DIAMOND
    - EMERALD
    - NETHER_STAR
    - BEACON
    - ELYTRA
    - GOLD_INGOT
    - DIAMOND_BLOCK      # 添加钻石方块
    - TOTEM_OF_UNDYING   # 添加不死图腾
  ignore-named: true     # 保护有自定义显示名称的物品
```

### 场景五：创造世界不清理

如果你的服务器有一个创造模式世界，不希望被清理：

```yaml
worlds:
  blacklist:
    - world_creative
    - creative_world
    - build_world
```

### 场景六：TPS 自适应工作原理

TPS 是服务器每秒处理的游戏刻数，正常约为 20。开启智能清理并保留默认自适应设置时，按最近 1 分钟的 TPS 判断。低于 18 时，物品阈值从 2000 降到 1400（降低 30%）。

当 TPS 低于 15（默认严重阈值），阈值会从 2000 降低到 1000（降低 50%），更积极地清理。

TPS 恢复后，阈值自动回到正常值。

## 开发者 API

UltiCleaner 提供了三个自定义事件，其他插件可以监听并干预清理过程：

| 事件 | 触发时机 | 是否可取消 |
|------|----------|-----------|
| `PreItemCleanEvent` | 物品清理开始前 | 可取消 |
| `PreEntityCleanEvent` | 实体清理开始前 | 可取消 |
| `CleanCompleteEvent` | 清理完成后（异步），见下文 | 不可取消 |

`PreItemCleanEvent` 和 `PreEntityCleanEvent` 的 `getItemUuids()` / `getEntityUuids()` 返回的列表是可修改的，你可以从中移除不想清理的实体。这两个事件的 `getWorld()` 可能为 `null`：一次清理会同时处理所有世界，不对应某一个世界，使用前请先判断。

`CleanCompleteEvent` 在一次清理处理完后触发，类型为 `ITEMS` 或 `ENTITIES`。没有东西可清理或清理被取消时不触发。`/clean all` 在两类都结束后，还会额外触发一次类型为 `ALL` 的事件，数量是两类之和。

## 常见问题

### 1. 安装后不生效怎么办？

检查以下几点：
- 确认 JAR 文件放在了 `plugins/UltiTools/plugins/` 目录（不是 `plugins/` 根目录）
- 确认服务器安装了 UltiTools 7.8.0 或更高版本
- 重启服务器（不是 `/ul reload`，新模块需要完整重启）
- 查看控制台是否有「UltiCleaner 已启用！」日志。文字跟随服务器语言，英文服务器显示 `UltiCleaner has been enabled!`
- 检查控制台是否有配置错误。例如数字超出范围会让模块无法加载，见[配置文件](#配置文件)

### 2. 改了配置文件没效果？

保存配置文件后，使用 `/ul reload UltiCleaner` 命令重载配置。注意检查 YAML 格式是否正确（缩进必须用空格，不能用 Tab）。如果重载后仍无效，检查控制台是否有配置错误：有一项不合格时，所有旧值都会保留。不要带着错误的配置重启，否则模块不会加载。

### 3. 权限怎么设置？

UltiCleaner 只有一个权限节点 `ulticleaner.clean`，控制所有 `/clean` 命令的使用。使用 LuckPerms 等权限插件设置：

```
/lp group admin permission set ulticleaner.clean true
```

普通玩家通常不需要此权限，只有管理员需要手动触发清理和查看状态。

### 4. 清理时服务器还是会卡，怎么办？

调小分批处理的 `batch.size` 值。默认是每 tick 清理 50 个，如果服务器配置较低，可以改为 20 或 30。分批处理会延长清理总时间，但每个 tick 的负载更小。

### 5. 旧的区块卸载设置和 /clear 命令去哪了？

区块卸载已完整移除，服务端自行管理闲置区块。`/clean chunks` 不再存在；旧文件的四个 `chunk.*` 设置只会产生弃用警告，可删除这些行。`/clear` 已交还原版，不要用它调用本模块；使用 `/clean` 或 `/cleaner`。`/clean check` 的已加载区块数只是统计，不代表仍有区块清理功能。

### 6. 智能清理和定时清理有什么区别？

定时清理按固定间隔执行，不管实体数量多少。智能清理只在数量超过阈值时触发，相当于一个「保险机制」。两者可以同时启用。

智能清理的计数包含受保护的物品和生物，但跳过黑名单世界。如果受保护的目标本身就超过阈值，智能清理会反复触发却清不掉多少东西，这时请调高阈值。

### 7. 如何让其他插件阻止某次清理？

其他插件可以监听 `PreItemCleanEvent` 或 `PreEntityCleanEvent`，调用 `setCancelled(true)` 即可阻止该次清理。也可以从事件的 UUID 列表中移除特定实体，实现部分阻止。

## 升级

从 4.0.1 升到 4.0.2 不需要改配置。换包重启后，检查 `entity.types`。如果只想按物品清理的时间表处理掉落物，就不要在实体名单里加 `ITEM`。

1. 停止服务器，备份服务器文件和数据库。
2. 先升级 UltiTools，再把旧的 UltiCleaner JAR 换成最新版，然后启动服务器。UltiTools 7.x 会拒绝加载 2.0.0 及更早的模块 JAR。
3. 检查下面几项。

- **清理的怪物变少**：4.0.0 新增 `entity.whitelist-persistent`，默认开启，旧配置文件里没有这一项时也按开启处理。它会保留带持久化标记的怪物，见[哪些生物不会被清理](#哪些生物不会被清理)。
- **广播文字**：与旧版出厂文本完全相同的广播算作内置文本，按每位玩家的语言显示。改过的文本原样保留，全服显示同一份。
- **自定义语言文件**：从 UltiTools 6.x 升级时，旧 `lang/` 文件里的文字不再读取，请按[广播消息](#广播消息)重新填写。6.x 的旧键名见 [UltiCleaner 键名对照表](https://github.com/UltiKits/UltiCleaner/blob/master/docs/migration-6x-to-7x.md)。

## 更新日志

完整记录见 [UltiCleaner 发布页](https://github.com/UltiKits/UltiCleaner/releases)。

### v4.0.2 (2027-01-02)

修复了把 `ITEM` 加进 `entity.types` 后，实体清理可能误删白名单物品、改名物品和新掉落物的问题。需要 UltiTools-API 7.8.0 或更高版本。详见 [4.0.2 发布说明](https://github.com/UltiKits/UltiCleaner/releases/tag/v4.0.2)。

### v4.0.1 (2026-12-25)

- 在面板中修改 `item.whitelist`、`entity.types` 和 `worlds.blacklist` 后，不用重载，下一次清理就生效。
- 清理进行中新加的保护，对还没移除的物品和生物立即生效；取消的保护从下一次清理开始生效。
- `messages` 下的消息写成空字符串时使用内置文本，不再让模块无法加载。
- 定时清理关闭时，`/clean status` 显示「已关闭」，不再显示不会变化的倒计时。

完整说明见 [4.0.1 发布页](https://github.com/UltiKits/UltiCleaner/releases/tag/v4.0.1)。

### v4.0.0 (2026-12-23)

#### 新增

- `entity.whitelist-persistent`，默认开启：保留带持久化标记的生物，例如用过命名牌或捡过装备的怪物。升级后清理的怪物会变少。

#### 变更

- 需要 UltiTools 7.8.0 或更高版本，更早的框架会拒绝加载。
- 配置文件的注释跟随 `fallback-language`。

#### 修复

- 移除每个目标前会重新检查。清理开始后才被命名、拴住或驯服的生物，以及进入黑名单世界的目标，不再被清掉。

### v3.0.0 (2026-12-06)

#### 变更

- 需要 UltiTools 7.1.0 或更高版本、Paper 26.3 和 Java 25。
- 七条广播默认留空。`language: auto` 时，每位玩家看到自己语言的内置文本；填写了自己的文字则全服相同。
- 不再读取 `lang/` 文件，自定义文案改写到 `messages/<语言>.yml`。
- `/upm uninstall UltiCleaner` 在下次重启时生效。
- 控制台现在也会收到清理完成和取消的消息；没有地面物品可清理时，控制台收到数量 0。

### v2.0.0 (2026-10-21)

#### 新增

- 本模块现在会在启动时、以及每次 `/ul reload` 时检查你自己的 `config/cleaner.yml` 中是否仍存在本版本
  不再读取的配置项，并为每个残留键各记一条警告，点明模块、文件与键名，并说明该设置改去哪里。
  从模块中删除一个键，只会让**新生成**的文件里不再有它，对你已有的文件没有任何影响——框架只为**缺失**的键
  写入默认值——因此若没有这条警告，一个被改过的值会就此悄无声息地失效。当前检查的键为 `messages.prefix`、
  `chunk.enabled`、`chunk.max-distance`、`chunk.batch-size`、`chunk.timeout`；把它们从文件中删除即可不再提示。

#### 变更

- 本版本需要 UltiTools 6.3.0 或更高版本，并在 `plugin.yml` 中声明 `api-version: 630`（已发布的 1.0.0 声明为 `620`）。
  更早的框架现在会在模块的启动逻辑运行之前拒绝加载它，并给出 UltiTools 版本过旧的警告；拒绝信息按 `plugin.yml` 的
  `name:` 指明模块，此处为 `UltiCleaner`（UltiKits/UltiTools-Reborn#544）。

- `plugin.yml` 现在声明 `identify-string: ulticleaner`，即本模块在 UltiCloud 模块目录中的条目键。框架的更新检查和
  `/upm update` 会跳过未声明该键的模块，因此本模块现在会参与两者：带有同一键的更高发布版本会在启动时提示，
  并可用 `/upm update` 安装（UltiKits/UltiTools-Reborn#474）。

- （仅适用于 2.0.0；3.0.0 起默认留空，也不再改写文件）`config/cleaner.yml` 中的消息设置——七条广播消息（`messages.warn`、`messages.entity-warn`、`messages.item-cleaned`、
  `messages.entity-cleaned`、`messages.smart-triggered`、`messages.clean-progress`、`messages.clean-cancelled`）——
  在模块启动时按服务器语言写入，文件内容即模块广播的内容；此前它们是写死的中文，`language: en` 对任何清理广播都不起作用。
  仍为内置文本（任一语言的内置文本，或旧版本的出厂默认值）的设置会跟随 `language`：模块启动或执行 `/ul reload` 后改写为
  当前语言的文本。你改过的设置保持不变。若想保留内置文本又不让它跟随语言，请至少改动一个字符（UltiKits/UltiCleaner#17）。写入的是本模块的内置文本：请在 `config/cleaner.yml` 中修改这些设置；修改已解压的语言文件不会改变它们（旧版本同样从不从语言文件读取它们）。

#### 修复

- `config/cleaner.yml` 中各配置项上方的注释现在取自模块的语言文件：`language: en` 的服务器全新安装时写入英文注释
  （此前所有语言下都写入纯中文注释）。框架在这 33 项上写下的注释（包括旧版本写下的中文注释）会在下次启动时、以及你修改
  `language` 并执行不带参数的 `/ul reload` 后切换为服务器语言；你自己写的注释保持原样（UltiKits/UltiTools-Reborn#611）。
  `/ul reload` 时本模块只为一件事写入 `config/cleaner.yml`：把仍为另一种语言内置文本的广播消息改写为当前语言（修改 `language` 后
  所有这样的消息都会被改写）。
  这次写入只改动这些消息所在的行：框架无法读取的值（例如 `interval: 3O0`）、你删除的键以及你自己的注释都保持原样
  （UltiKits/UltiTools-Reborn#611）。如果重载时既没有这样的消息、也没有另一种语言的框架注释，则不会写入该文件——未修改
  `language` 时通常如此（UltiKits/UltiCleaner#33）。

- `item.whitelist` 中的条目现在按服务器解析材料名的方式读取，因此 `diamond` 这样的小写条目也能保护钻石。不是材料名的
  条目（例如拼写错误）会被忽略，并在启动和 `/ul reload` 时于控制台警告中点名；此前它会被静默接受，却不保护任何物品。

- `/upm uninstall UltiCleaner` 现在会停止仍在移除物品或实体的清理。此前分批任务属于 UltiTools 插件，模块卸载后它仍会
  继续删除实体，直到处理完整个列表。以这种方式停止的清理不会发出任何广播（UltiKits/UltiCleaner#26）。

- 定时清理前的倒计时警告（「地面物品将在 T 秒后清理！」及实体那一行）恢复广播。此前的框架把 `config/cleaner.yml` 中
  `item.warn-times` / `entity.warn-times` 的每一项读成文本，而模块拿它与数字比较，所以文件存在后从未发出过任何警告。
  现在每一项都按整数秒读取，旧文件中以文本形式保存的数字也一样。读不成整数的项（例如 `abc` 或 `2.5`）会被跳过，
  并在控制台记一条警告，写明键名、该项的位置与原值，其余项照常使用。列表为空、或其中没有任何一项能读成整数时，该列表不予采用，改用默认值
  `[60, 30, 10, 5, 3, 2, 1]`，并在启动和每次 `/ul reload` 时记一条警告，写明键名与默认值；此前这样的列表会让所有倒计时
  警告悄无声息地失效（UltiKits/UltiCleaner#22、UltiKits/UltiCleaner#34）。

- `config/cleaner.yml` 中的 `entity.types: []` 不再悄无声息地关闭实体清理。框架的 `@NotEmpty` 现已覆盖列表，
  因此空的 `entity.types` 改用声明的默认类型（`ZOMBIE`、`SKELETON`、`CREEPER`、`SPIDER`、`CAVE_SPIDER`、`ENDERMAN`、
  `WITCH`、`SLIME`、`PHANTOM`），并由框架记一条警告，写明键名、空值与默认值；文件不被改动。两个 `warn-times` 列表保留本模块自己的
  空列表警告。只包含非实体类型名称的列表不算空：每个未知名称都会被警告，且不清理任何实体（UltiKits/UltiCleaner#34）。

- 关于本版本已不再读取的配置键的警告，现在会原样打印配置文件路径。此前路径中若含有 `{KEY}` 或 `{REASON}`，
  会被随后填入的占位符改写。

- 面向插件作者：`/clean all` 现在会在两半都完成后触发一次类型为 `ALL` 的 `CleanCompleteEvent`，计数为两者之和、
  触发方式为 `MANUAL`。清理列表非空且未被取消的那一半仍会像以前一样先触发自己的 `ITEMS` 或 `ENTITIES` 事件；
  列表为空或被取消的那一半不触发该分项事件。`CleanType.ALL` 此前只声明、从未被触发（UltiKits/UltiCleaner#16）。

- `/clean all` 现在会同时清理实体和地面物品。此前物品清理与实体清理共用同一个「清理进行中」标记，与物品清理
  在同一 tick 开始的实体清理会被静默跳过，而 `/clean all` 仍报告这些实体已开始清理。同一冲突也会让智能清理在
  两个阈值同时超出时漏掉生物清理，并在两个定时倒计时同一秒归零时漏掉其中一个。现在两种清理各有自己的标记；
  任一清理进行中时，`/clean items`、`/clean entities` 与 `/clean all` 仍会拒绝执行（UltiKits/UltiCleaner#15）。

- `language: en` 现在对 `/clean` 打印的全部内容（开始清理、清理进行中、`check`、`status` 与帮助）以及命令描述生效；
  这些内容原先在任何语言下都是写死的中文，而语言文件中其实已有其中大部分的英文文本（UltiKits/UltiCleaner#17）。
  `language: zh` 现在也对原先写死为英文的控制台日志生效：检测到的服务端与 TPS 监控启动行、`entity.types` 中的未知实体类型、
  `/clean check` 与 `/clean status` 显示的 TPS 档位（`Normal`、`Low`、`Critical`），以及本版本不再读取的配置键的警告。英文措辞保持不变。

- `/ul reload UltiCleaner`（以及不带参数的 `/ul reload`）现在会先重新读取 `config/cleaner.yml` 并刷新本模块的
  语言文件，再由本模块重建清理服务的缓存并重置清理倒计时。此前本模块替换了框架的重载方法，该文件从不会被
  重新读取，修改 `item.interval` 等配置要到重启后才生效（UltiKits/UltiCleaner#14）。

- 执行 `/upm uninstall UltiCleaner` 后，本模块的 `/clean` 命令现在会被真正移除。此前本模块用一个只打印
  日志的方法替换了框架的卸载方法，因此该命令会一直保持生效，直到服务器重启（UltiKits/UltiCleaner#14）。

- `/clean status` 现在会显示 `tps.low-reduction`、`tps.critical-reduction` 中实际配置的 TPS 阈值降低百分比。
  此前那行警告无论这两个键被改成什么，都固定显示「30%」和「50%」，因此调高过任一项的运维看到的是一个
  模块并未在使用的数字（UltiKits/UltiCleaner#21）。

#### 移除

- 删除了 `/clean` 的别名 `clear`。它接管了原版的 `/clear` 命令，导致 `/clear <玩家>` 只显示本模块的帮助、不会清空背包。
  现在 `/clear` 重新归原版所有；本模块请使用 `/clean` 或 `/cleaner`（UltiKits/UltiCleaner#30）。

- 面向插件作者：删除了 `CleanCompleteEvent.CleanType.CHUNKS`。区块卸载功能删除后已没有任何代码能触发它，监听器里的
  `CHUNKS` 分支永远不会执行。引用了这个常量的插件需删掉该分支，才能基于本版本编译（UltiKits/UltiCleaner#16）。

- 从 `lang/en.yml` 与 `lang/zh.yml` 中删除了五个从未被任何代码显示的条目：`smart_clean_items`、`smart_clean_mobs`、
  `clean_complete`、`tps_low_warning`、`tps_critical_warning`。任何消息都不受影响；已解压的语言文件中的副本只是不再被读取。

- 移除了本模块自身的"UltiCleaner 已禁用！"控制台日志行及其 `cleaner_disabled` 语言键；
  打印该行的卸载覆写方法没有其他工作，因此直接删除，而非迁移到新的卸载钩子。

- **完整移除区块卸载功能。** 服务端引擎本身已经会卸载闲置区块，因此这个功能唯一够得着的，恰好是服务端
  刻意保留的那些区块。实测零玩家在线时三个世界共 147 个已加载区块，正好是每个世界 49 个出生点保留区块，
  而本模块的卸载条件把这 147 个全部排除，一个也不会卸载。这个条件所用的平台接口已弃用，它自己的说明也是同一句话：
  「除非区块在被使用，否则不会被加载超过 1 tick」。**移除不等于否决该功能**：测量结果与「何时把它补回来」
  的条件记录在 `UltiKits/UltiCleaner#27`（UltiKits/UltiCleaner#23、UltiKits/UltiCleaner#20）。逐项如下：
  - 命令 `/clean chunks` 已不存在，现在会落到未知子命令的帮助输出；
  - 每 30 秒执行一次的定时区块卸载任务；
  - `config/cleaner.yml` 中的配置项 `chunk.enabled`、`chunk.max-distance`、`chunk.batch-size`、
    `chunk.timeout` —— 这四个键仍留在你现有的配置文件里，但已不再生效（模块启动时会为每个残留键各记一条警告）；
  - 扩展点 `PreChunkUnloadEvent`，此前只有这个功能会触发它；
  - `/clean check` 的「可卸载区块」一行，以及 `chunk_unloaded`、`cmd_help_chunks`、
    `stats_chunks_unloadable` 三个语言键。
  `/clean check` 的「已加载区块」一行保留：它是一项普通的服务器统计数字，不是该功能的读数。

- 移除了 `config/cleaner.yml` 中的配置项 `messages.prefix`。此前没有任何代码读取它，因此从来没有任何消息
  用过它作前缀，删除它不会改变你看到的任何内容。清理广播里的前缀是那条广播自身文本的一部分——即同一文件中
  另外七个 `messages.*` 键，它们仍然从配置读取，也各自带着自己的标记（英文内置文本为 `[Cleaner]`，中文为 `[清理]`）
  ——所以要改前缀，就去改它所属的那条消息。这些广播现在会跟随服务器的 `language` 设置，见上文「变更」一节
  （UltiKits/UltiCleaner#17）。被删除的键仍留在你现有的配置文件里，但已不再生效；模块启动时会为它记一条警告
  （UltiKits/UltiCleaner#18）。

### v1.0.0 (2026-02-15)

初始发布。

新增：
- 定时物品清理，支持可配置间隔和倒计时警告
- 定时实体清理，支持按实体类型配置
- 物品白名单，保护指定类型的物品不被清理
- 忽略有自定义名称的物品和实体
- 忽略被拴绳栓住的实体和被驯服的实体
- 忽略最近掉落的物品（可配置时间窗口）
- 世界黑名单，指定世界不参与清理
- 智能清理，基于实体数量阈值自动触发
- TPS 自适应阈值调整，支持 1m/5m/15m 采样窗口
- 分批处理，每 tick 清理固定数量的实体，减少卡顿
- 清理进度显示（向 OP 发送进度消息）
- 区块卸载功能，自动卸载远离玩家的闲置区块
- 异步区块卸载与实体加载检测
- 四个自定义事件（PreItemCleanEvent、PreEntityCleanEvent、PreChunkUnloadEvent、CleanCompleteEvent）
- 所有清理消息可自定义，支持颜色代码
