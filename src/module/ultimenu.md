# UltiMenu - 自定义 GUI 菜单

UltiMenu 是 UltiTools 框架的自定义 GUI 菜单模块，允许服务器管理员通过简单的 YAML 配置文件创建任意数量的图形界面菜单。每个菜单支持按钮命令执行、经济扣费、子菜单跳转、物品绑定打开和 PlaceholderAPI 变量，无需编写任何 Java 代码即可实现丰富的菜单交互。

<div class="module-gallery">

![海港横幅下的六个按钮分成两列](/images/modules/gallery/ultimenu-1-main-zh.webp "主菜单用 6 个图文按钮集中展示常用功能。")

![樱花横幅下有世界列表、出生点、随机传送和返回选项](/images/modules/gallery/ultimenu-2-sub-zh.webp "点击「出发探险」打开樱花主题的子菜单，随时可以返回。")

![左侧是菜单配置，右侧是对应的游戏菜单](/images/modules/gallery/ultimenu-3-yaml-zh.webp "对照完整的菜单 YAML，查看标题、横幅和 6 个按钮如何呈现。")

</div>

::: warning 从旧版本升级？
先看[升级](#升级)。升级前要先停服并备份。
:::

## 功能概览

UltiMenu 采用"一个菜单一个文件"的设计，所有菜单定义文件存放在 `menus/` 目录下。默认的箱子菜单可以配置 1-6 行（9-54 格）的大小、自定义标题、权限控制和物品绑定。按钮功能丰富：可以设置物品图标（Material）、显示名称、描述文本（lore）、玩家命令和控制台命令、Vault 经济扣费、子菜单跳转、独立权限和自定义模型数据（CustomModelData，用于资源包）。所有文本内容均支持 `&` 颜色代码和 PlaceholderAPI 变量。玩家可以用 `/menu <菜单名>`、菜单自己的独立命令（如 `/shop`）、右键点击绑定的物品，或其他菜单里的按钮打开菜单。

## 安装

### 方式一：通过 UPM 安装（推荐）

在服务器控制台或游戏内执行：

```
/upm install UltiMenu
```

### 方式二：手动安装

1. 先安装[最新版 UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/latest)。UltiMenu 需要 UltiTools-API 7.15.0 或更高版本，详见[版本要求](/guide/compatibility)
2. 从 [UltiMenu 发布页](https://github.com/UltiKits/UltiMenu/releases/latest)下载最新的 JAR 文件，放入 `plugins/UltiTools/plugins/` 目录
3. 重启服务器
4. 首次启动后会在 `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/` 目录生成 `example.yml` 和 `quick.yml` 示例菜单

> 注意：新安装模块需要完整重启服务器，`/ul reload` 只能重载配置文件。`/upm install` 会选择你当前的 UltiTools 能加载的版本，装好后同样要重启。

示例菜单只在 `menus` 目录不存在时生成，已有目录不会改动。里面的按钮不需要其他插件或菜单文件就能用。

示例的语言由 UltiTools 的 `fallback-language` 决定：中文（包括 `zh-CN`、`zh_TW` 等写法）得到中文示例，其他语言得到英文示例。它是 `auto` 时跟随 `language`；两项都是 `auto` 时按服务器时区选择，许多云主机使用 UTC，得到的是英文。想要中文示例，请在首次启动前设置 `fallback-language: zh`。

模块有两个名字：安装和 `/upm update` 使用 `ultimenu`，重载和卸载使用 `UltiTools-Menu`。`/upm uninstall UltiTools-Menu` 在下次重启时才卸载，重启之前 `/menu` 和绑定物品照常可用。

## 快速开始

以下是创建你自己的菜单的完整步骤：

**1. 创建菜单文件**

在 `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/` 目录下创建一个新文件，比如 `shop.yml`：

```yaml
# 菜单标题，支持颜色代码和 PlaceholderAPI
title: "&6&l商店菜单"
# 菜单大小，必须是 9 的倍数（9/18/27/36/45/54）
size: 27

buttons:
  diamond:
    item: DIAMOND
    position: 13
    name: "&b&l购买钻石"
    lore:
      - "&7点击购买一颗钻石"
      - "&7价格：&e$500"
    price: 500
    console-commands:
      - "give {player} diamond 1"
```

**2. 加载菜单**

执行命令重载菜单：

```
/menu reload
```

**3. 打开菜单**

在游戏内执行：

```
/menu shop
```

现在你可以看到一个包含钻石购买按钮的菜单了。点击钻石按钮会扣除 500 金币并给予玩家一颗钻石。扣费需要 Vault 和一个经济插件。

### 给普通玩家授权

打开任何菜单都需要 `ultikits.menu.use`，它默认只给 OP。用 LuckPerms 给默认玩家组授权：

```
/lp group default permission set ultikits.menu.use true
```

菜单自己的 `permission` 是额外的要求，不设置它也仍然需要 `ultikits.menu.use`。玩家看到「你没有权限打开此菜单：需要 ultikits.menu.use」时，缺的是基础权限；看到「你没有权限打开此菜单！」时，缺的是菜单自己的权限。

## 用对话框打开菜单

在 `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/` 下新建 `quick.yml`。如果已有这个示例，直接使用即可。不写 `style: modern` 时，菜单仍用箱子。

面板使用统一的标题颜色。普通对话框和箱子菜单保留你设置的标题颜色。新生成的经典示例使用箱子的默认标题颜色，已有菜单不变。

```yaml
style: modern
title: 随身手册
buttons:
  help: {item: BOOK, name: 帮助, player-commands: help}
  list: {item: PAPER, name: 在线玩家, player-commands: list}
  menus: {item: MAP, name: 更多菜单, player-commands: menu list}
```

管理员执行 `/menu reload`（需要 `ultikits.menu.admin` 和 `ultikits.menu.use`）。有 `ultikits.menu.use` 的玩家执行 `/menu quick`，点「帮助」就会以自己的权限执行 `/help`。未加载[服务器材质包](/guide/essentials/module#dialog-panel)时，玩家看到普通对话框，操作相同。

每页最多放 8 个按钮。**收费按钮点下就扣款，没有确认页。** 如果按钮命令会打开另一个对话框，保留默认的 `close-on-click: true`，不要同时设置 `open-menu`，以免菜单刷新盖住新窗口。

## 命令

基础命令：`/menu`。需要权限 `ultikits.menu.use`。玩家和控制台均可执行列表和重载命令，打开菜单仅限玩家。

| 命令 | 说明 | 执行者 |
|------|------|--------|
| `/menu <菜单名>` | 快捷打开指定菜单 | 仅玩家 |
| `/menu open <菜单名>` | 显式打开指定菜单 | 仅玩家 |
| `/<open-command>` | 打开设置了 `open-command` 的菜单，不带参数 | 仅玩家 |
| `/menu list` | 列出所有已加载的菜单 | 玩家/控制台 |
| `/menu reload` | 重新加载所有菜单配置（需要 use 与 `ultikits.menu.admin` 权限） | 玩家/控制台 |

例如 `/menu shop`、`/menu open shop`。菜单里写了 `open-command: shop` 时，也可以用 `/shop`。

> 菜单名是 YAML 文件名（不含 `.yml` 后缀），不区分大小写。例如文件 `Shop.yml` 的菜单名是 `shop`。名为 `list`、`open`、`reload` 或 `help` 的菜单只能用 `/menu open <菜单名>` 打开。

## 配置文件

### 全局配置 - config/config.yml

位于 `plugins/UltiTools/pluginConfig/UltiTools-Menu/config/config.yml`：

```yaml
# 全局点击防抖时间（单位：毫秒，范围：50-5000）
# 防止玩家快速连点导致重复执行
click_cooldown_ms: 200
```

一个菜单里的所有按钮共用这个冷却时间。按钮打开另一个菜单时，冷却会延续到新菜单；如果把它设为几秒，玩家进入新菜单后也要等冷却结束才能点击。玩家自己用命令或绑定物品打开的菜单从无冷却开始。

修改后执行 `/ul reload UltiTools-Menu`，再重新打开菜单。

### 菜单文件 - menus/*.yml

所有菜单文件位于 `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/` 目录。每个 `.yml` 文件代表一个菜单。只读取直接放在这个目录里的 `.yml` 文件，子目录和 `.yaml` 文件不会加载。修改后执行 `/menu reload`。

以下是完整的菜单文件结构说明：

```yaml
# 菜单标题，支持 & 颜色代码和 PlaceholderAPI 变量
# {player} 会被替换为玩家名
title: "&6&lServer Menu &r&7- {player}"

# 菜单大小，必须是 9 的倍数：9 / 18 / 27 / 36 / 45 / 54
size: 27

# 打开菜单所需权限（可选，null 或留空只是不增加菜单权限，仍需 ultikits.menu.use）
permission: null

# 独立命令（可选）：玩家可以用 /servermenu 打开此菜单
open-command: servermenu

# 物品绑定（可选）— 玩家右键点击匹配的物品时自动打开此菜单
bind-item: COMPASS  # 绑定物品类型（Material 名称）
bind-name: "&6Server Menu"  # 绑定物品的显示名称（可选，用于精确匹配）
bind-lore: "&eRight-click to open"  # 绑定物品的 lore 关键词（可选，包含匹配）

# 按钮定义
buttons:
  info:  # 按钮唯一标识
    item: BOOK  # 物品类型（Material 名称，必填）
    position: 10  # 在菜单中的位置，0 到 size-1 的整数，不加引号，从左上角开始，从左到右从上到下
    name: "&b&lServer Info"  # 按钮显示名称，支持颜色代码和 PlaceholderAPI
    lore:  # 按钮描述文本（列表），支持颜色代码和 PlaceholderAPI
      - "&7Welcome to the server!"
      - "&7Online: &a%server_online%"
    player-commands: []  # 以玩家身份执行的命令列表
    console-commands: []  # 以控制台身份执行的命令列表
    price: 0  # 点击扣费金额，只写数字（需要 Vault，0 = 免费）
    close-on-click: false  # 点击后是否关闭菜单（默认 true）

  spawn:
    item: ENDER_PEARL
    position: 12
    name: "&d&lSpawn"
    lore:
      - "&7Teleport to spawn"
      - "&7Cost: &aFree"
    player-commands:  # 玩家命令，不带开头的 /，{player} 会被替换为玩家名
      - "spawn"  # 由 UltiEssentials 提供
    console-commands: []
    price: 0

  kit-starter:
    item: IRON_SWORD
    position: 14
    name: "&e&lStarter Kit"
    lore:
      - "&7Get starter items"
      - "&7Cost: &c$100"
    player-commands: []
    console-commands:  # 控制台命令，不带开头的 /，{player} 会被替换为玩家名
      - "give {player} iron_sword 1"
      - "give {player} iron_pickaxe 1"
      - "give {player} bread 16"
    price: 100  # 需要扣除 100 金币

  rules:
    item: WRITABLE_BOOK
    position: 16
    name: "&c&lServer Rules"
    lore:
      - "&7Click to view rules"
    open-menu: rules  # 点击后打开另一个菜单（菜单名对应 menus/rules.yml，需要自己创建）
    price: 0

  vip-item:
    item: GOLD_INGOT
    position: 22
    name: "&6&lVIP Item"
    lore:
      - "&7Only VIP players can use"
    permission: "server.vip"  # 按钮独立权限，没有权限的玩家点击会提示无权限
    console-commands:
      - "give {player} diamond 5"
    custom-model-data: 1001  # 自定义模型数据（资源包使用，默认 0 = 不设置）
```

### 按钮属性参考

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `item` | Material 名称 | 是 | - | 按钮图标物品类型 |
| `position` | 整数 (0 到 `size`-1) | 否 | 0 | 按钮在菜单中的位置。必须是不加引号的整数；超出范围、`"11"` 或 `11.0` 都会跳过该按钮并记录警告 |
| `name` | 字符串 | 否 | 空 | 按钮显示名称 |
| `lore` | 字符串列表 | 否 | 空 | 按钮描述文本。以 `&` 开头或含有冒号加空格的行要加引号，否则这一行可能缺字或不显示 |
| `player-commands` | 字符串列表，或一行文字 | 否 | 空 | 以玩家身份执行的命令，不带开头的 `/`。只有一条时可以直接写成一行文字；写成其他类型会跳过该按钮并记录警告 |
| `console-commands` | 字符串列表，或一行文字 | 否 | 空 | 以控制台身份执行的命令，写法与 `player-commands` 相同 |
| `price` | 小数 | 否 | 0 | 点击扣费金额。必须是纯数字；`"500"`、`$500`、`1,000` 都会跳过该按钮并记录警告。不写则免费 |
| `open-menu` | 字符串 | 否 | null | 点击后打开的子菜单名 |
| `close-on-click` | 布尔值 | 否 | true | 点击后是否关闭菜单。对带 `open-menu` 的按钮无效：打开新菜单时当前菜单总会关闭 |
| `permission` | 字符串 | 否 | null | 使用按钮所需权限 |
| `custom-model-data` | 整数 | 否 | 0 | 自定义模型数据 |

> 命令中的 `{player}` 会被替换为点击按钮的玩家名。PlaceholderAPI 变量（如 `%player_name%`）也可在命令中使用。命令写成 `give …`，不要写成 `/give …`，否则服务器找不到该命令。大小写要与实际命令一致。命令里有冒号加空格时，给整条命令加引号，例如 `- "say 规则: 友善待人"`。

`size`、`close-on-click` 和 `custom-model-data` 的值也不要加引号。类型不对时，菜单照常加载，但这一项改用默认值（`size` 为 27），控制台会写明文件、键名和原来的值。

菜单的 `title`、`permission`、`bind-name`、`bind-lore`，以及按钮的 `name`、`permission`、`open-menu`，都要写成一行文字，拿不准时加上引号。写成列表、缩进块或没加引号的日期时，控制台会警告，写明文件、键名和值，按钮上的键还会写明是哪个按钮。这个值仍会当作文字使用，所以 `permission` 写错的菜单或按钮不对玩家开放。改好后执行 `/menu reload`。

### 菜单的独立命令

在菜单文件顶层写 `open-command: shop`，再执行 `/menu reload`，玩家就能用 `/shop` 打开这个菜单；`/ultimenu:shop` 作用相同。

- 名称不带斜杠，以英文字母开头，最多 32 个字符，只能用英文字母、数字、`_` 和 `-`；不能用 `menu`
- 仅限玩家使用，不带参数，同样需要 `ultikits.menu.use` 和菜单自己的 `permission`
- 名称已被其他插件或另一个菜单占用时，这个命令不会注册，控制台会写明原因；菜单仍可用其他方式打开

### 点击按钮后发生什么

点击时依次检查冷却、按钮权限和目标子菜单。子菜单不存在或玩家无权进入时，不扣费、不执行命令，当前菜单保持打开。

收费按钮还会检查它的每条命令在服务器上是否存在。只要缺一条，这次点击就会被拒绝：不扣费，不执行任何命令，不打开子菜单，当前菜单保持打开。玩家看到「这个按钮暂时不能用，没有扣费。」，控制台写明缺的是哪条命令。免费按钮不做这项检查，其余命令照常执行。

检查通过后才扣费、关闭菜单（设置了 `close-on-click: false` 的按钮除外），再执行命令和打开子菜单。

命令没有成功时，是否退款取决于情况：

- 命令执行时抛出错误：退款一次，其余命令和子菜单不再执行，已执行的命令不会撤销
- 玩家在命令执行前离开：退款，命令不执行
- 命令存在，但执行者无权使用，或命令报告失败：**不退款**。收费按钮请先用普通玩家的账号测试一遍

命令没有成功时，控制台通常会记录一条警告，写明菜单、按钮、玩家和命令。但命令自己拒绝执行者时（例如由控制台执行仅玩家可用的命令）没有警告，所以没有警告不等于命令成功。

模块卸载或关服时如果有无法安全退回的扣款，控制台会记录 `需手动退款给 <玩家>（<uuid>），菜单 <菜单>，金额 <金额>。尚未尝试入账。`（控制台为英文时是 `Manual refund required for …`）。关服后请在日志中查找这一行，并手动退款。

退款本身没有成功时，控制台会记录另外几种消息，也请在日志中搜索：

| 搜索 | 英文控制台 | 含义 |
|---|---|---|
| `未尝试向` | `was not attempted` | 没有可用的经济系统，没有尝试退款 |
| `无法向` | `Could not refund` | 经济系统拒绝入账或报错，不会重试 |
| `无法确认退款` | `Could not confirm refund` | 命令抛出错误后，退款没有确认成功 |

经济系统报错时，钱也可能已经到账，手动退款前请先核对玩家的余额。

### 两种重载

| 命令 | 重新读取的内容 |
|---|---|
| `/menu reload` | `menus/` 里的菜单文件和独立命令 |
| `/ul reload UltiTools-Menu` | `config.yml` 和自定义提示文字 |

执行 `/menu reload` 后，玩家之前已经打开的菜单不再执行按钮，菜单文件没有改动也一样。点击时不扣款、不执行命令，菜单会关闭，玩家看到「菜单已重新加载，请重新打开。」，重新打开即可。

如果点击生效后菜单才重载，例如由按钮自己的命令触发，命令仍会执行，价格照收，但不再打开该按钮的子菜单，玩家会看到同一条提示。

### 自定义提示文字

把要改的条目写进 `plugins/UltiTools/pluginConfig/UltiTools-Menu/messages/zh.yml`（英文为 `en.yml`），使用 MiniMessage 格式，然后执行 `/ul reload UltiTools-Menu`。做法见[自定义语言](/guide/essentials/language)。从 6.x 搬运旧文字时，用[新旧键名对照表](https://github.com/UltiKits/UltiMenu/blob/master/docs/migration-6x-to-7x.md)查找新键名。菜单文件里你自己写的标题和描述不会自动翻译。

## 使用教程

### 场景一：创建商店菜单

创建文件 `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/shop.yml`：

```yaml
title: "&6&l商 店"
size: 27

buttons:
  bread:
    item: BREAD
    position: 10
    name: "&e面包 x16"
    lore:
      - "&7购买 16 个面包"
      - "&7价格：&e$50"
    price: 50
    console-commands:
      - "give {player} bread 16"

  iron-set:
    item: IRON_CHESTPLATE
    position: 12
    name: "&f铁甲套装"
    lore:
      - "&7购买完整铁甲套装"
      - "&7价格：&e$500"
    price: 500
    console-commands:
      - "give {player} iron_helmet 1"
      - "give {player} iron_chestplate 1"
      - "give {player} iron_leggings 1"
      - "give {player} iron_boots 1"

  diamond-sword:
    item: DIAMOND_SWORD
    position: 14
    name: "&b&l钻石剑"
    lore:
      - "&7购买一把钻石剑"
      - "&7价格：&e$1000"
      - ""
      - "&c需要 VIP 权限"
    price: 1000
    permission: "server.vip"
    console-commands:
      - "give {player} diamond_sword 1"
```

### 场景二：创建多级子菜单

先创建主菜单 `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/main.yml`：

```yaml
title: "&6&l服务器主菜单"
size: 27

buttons:
  shop:
    item: EMERALD
    position: 11
    name: "&a&l商店"
    lore:
      - "&7打开商店菜单"
    open-menu: shop

  teleport:
    item: ENDER_PEARL
    position: 13
    name: "&d&l传送"
    lore:
      - "&7打开传送菜单"
    open-menu: teleport

  info:
    item: BOOK
    position: 15
    name: "&b&l服务器信息"
    lore:
      - "&7服务器地址：play.example.com"
      - "&7当前在线：&a%server_online%"
    close-on-click: false
```

然后创建子菜单 `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/teleport.yml`：

```yaml
title: "&d&l传送菜单"
size: 27

buttons:
  spawn:
    item: RED_BED
    position: 11
    name: "&c&l出生点"
    lore:
      - "&7传送到出生点"
    player-commands:
      - "spawn"

  home:
    item: OAK_DOOR
    position: 13
    name: "&6&l我的家"
    lore:
      - "&7传送到家"
    player-commands:
      - "home"

  back:
    item: ARROW
    position: 22
    name: "&7返回主菜单"
    open-menu: main
```

现在执行 `/menu main` 就可以看到主菜单，点击"传送"按钮会打开传送子菜单。

`spawn` 和 `home` 命令来自 UltiEssentials，需要另外安装。玩家分别需要 `ultiessentials.spawn.teleport` 和 `ultiessentials.home` 权限；管理员要先用 `/setspawn` 设置出生点，玩家要先用 `/sethome` 设置家（需要 `ultiessentials.sethome`）。

### 场景三：物品绑定菜单

如果你想让玩家拿着特定物品右键就能打开菜单，添加绑定配置：

```yaml
title: "&6&l导航菜单"
size: 27
bind-item: COMPASS  # 绑定到指南针
bind-name: "&6导航仪"  # 可选：还要求物品名称匹配

buttons:
  # ... 你的按钮配置
```

给玩家一个名为"导航仪"（使用 `&6` 颜色代码）的指南针，右键点击即可打开此菜单。

> 绑定匹配逻辑：先匹配物品类型（`bind-item`），如果设置了 `bind-name` 则还要求显示名称匹配（颜色代码无关），如果设置了 `bind-lore` 则要求 lore 中包含指定文本。

先检查主手，再检查副手，所以副手拿着绑定物品时右键也会打开菜单。不要让两个菜单使用相同的绑定，否则打开哪一个是不确定的。`bind-item` 写错或不是物品时，控制台会提示并忽略这个绑定，菜单仍可用其他方式打开。

### 场景四：带费用的 VIP 功能菜单

此例全部使用原版的 `effect` 命令，不需要其他插件。如果要换成其他插件的命令，先在控制台里试一遍：很多命令只允许玩家使用，由控制台执行时不起作用，而收费按钮不会退款。

```yaml
title: "&6&lVIP 特权中心"
size: 45
permission: "server.vip"

buttons:
  fly:
    item: ELYTRA
    position: 20
    name: "&b&l缓降 (10分钟)"
    lore:
      - "&7获得缓降效果 10 分钟"
      - "&7费用：&e$2000"
    price: 2000
    console-commands:
      - "effect give {player} slow_falling 600 0"

  heal:
    item: GOLDEN_APPLE
    position: 22
    name: "&c&l满血恢复"
    lore:
      - "&7完全恢复生命值"
      - "&7费用：&e$100"
    price: 100
    console-commands:
      - "effect give {player} instant_health 1 10"

  night-vision:
    item: ENDER_EYE
    position: 24
    name: "&9&l夜视 (5分钟)"
    lore:
      - "&7获得 5 分钟夜视效果"
      - "&7费用：&e$500"
    price: 500
    console-commands:
      - "effect give {player} night_vision 300 1"
```

## 权限

| 权限节点 | 说明 | 默认 |
|----------|------|------|
| `ultikits.menu.use` | 所有路径打开菜单和 `/menu` 命令 | OP（普通玩家需授权） |
| `ultikits.menu.admin` | 使用 `/menu reload` 重载菜单配置 | OP |

此外，每个菜单和按钮都可以通过 `permission` 字段设置额外的自定义权限。

## 软依赖

| 插件 | 用途 |
|------|------|
| [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/) | 在菜单标题、按钮名称、lore 和命令中使用 `%xxx%` 变量；需要 2.12.3 或更高版本 |
| [Vault](https://www.spigotmc.org/resources/vault.34315/) | 按钮点击扣费功能（`price` 字段） |

不安装 PlaceholderAPI 时，`%xxx%` 变量会原样显示，但 `{player}` 占位符始终可用。不安装 Vault 时，设置了 `price` 的按钮点击会提示"经济系统不可用"。

## 常见问题

### 安装后不生效怎么办？

请按以下步骤排查：
1. 确认 UltiTools 版本满足要求：UltiMenu 需要 7.15.0 或更高版本
2. 确认 JAR 文件放在了 `plugins/UltiTools/plugins/` 目录（不是 `plugins/` 根目录）
3. 重启服务器（不是 `/ul reload`，新安装模块需要完整重启）
4. 检查控制台日志是否有 UltiMenu 相关的报错信息
5. 确认 `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/` 目录下有 `.yml` 文件

### 改了配置文件没效果？

执行 `/menu reload` 重新加载所有菜单文件。如果还是没效果，检查 YAML 格式是否正确——缩进必须使用空格而不是 Tab，冒号后面要有空格。控制台会显示加载失败的菜单及错误原因。

### 按钮从菜单里消失了？

在控制台日志里搜索 `跳过`（英文控制台是 `Skipping button`），会写明文件、按钮和原因。常见原因是 `price` 或 `position` 加了引号，或命令里有冒号加空格却没加引号，改法见[升级前检查菜单文件](#升级前检查菜单文件)。改好后执行 `/menu reload`。

### 点击收费按钮提示“暂时不能用”？

这个按钮有一条命令在服务器上不存在。控制台会写明是哪一条：检查拼写和大小写、对应的插件是否已安装，以及命令前是否多写了 `/`。

### 权限怎么设置？

UltiMenu 的权限通过你使用的权限插件来管理。例如在 LuckPerms 中：

```
/lp group default permission set ultikits.menu.use true
/lp group admin permission set ultikits.menu.admin true
/lp group vip permission set server.vip true
```

### 菜单大小报错怎么办？

菜单大小（`size`）必须是 9 的倍数，且范围为 9-54：
- `9` = 1 行
- `18` = 2 行
- `27` = 3 行（默认）
- `36` = 4 行
- `45` = 5 行
- `54` = 6 行

其他数值会导致菜单加载失败，控制台会提示 `菜单大小 … 无效`（控制台为英文时是 `Invalid menu size`）。

### 按钮物品名称（Material）写什么？

物品名称使用 Minecraft 的 Material 枚举名，全部大写，用下划线分隔。例如：
- `DIAMOND_SWORD`（钻石剑）
- `IRON_CHESTPLATE`（铁胸甲）
- `ENDER_PEARL`（末影珍珠）
- `OAK_PLANKS`（橡木板）
- `GOLDEN_APPLE`（金苹果）

完整列表参考 [Paper Material 文档](https://jd.papermc.io/paper/26.3/org/bukkit/Material.html)。写错名称时控制台会提示 `物品材质无效`（英文为 `has invalid material`）；名称存在但不是物品时，提示 `的材质不是物品`（英文为 `uses a material that is not an item`）。

### 经济扣费不生效？

确保以下条件满足：
1. 安装了 Vault 插件
2. 安装了支持 Vault 的经济插件（如 EssentialsX、UltiEconomy 等）
3. 按钮的 `price` 是大于 0 的纯数字，不带引号、货币符号或千位分隔符

### 子菜单打不开？

检查 `open-menu` 的值是否与目标菜单文件名匹配。例如 `open-menu: rules` 需要存在 `menus/rules.yml` 文件；4.0.0 及更早版本生成的示例菜单有这个按钮，但不附带该文件，需要自己创建。菜单名不区分大小写。

## 升级

1. 关闭服务器，备份整个 `plugins/UltiTools/` 目录
2. 移走旧的 UltiTools 和 UltiMenu JAR，放入新的 JAR
3. 启动服务器，查看控制台有没有菜单相关的警告

::: warning 从 4.0.1 或更早版本升级：先检查 menus/ 里的每个 .yml 文件
- **以前没生效的命令会开始执行。** `player-commands` 或 `console-commands` 直接写成一行文字（不是列表）时，4.0.1 及更早版本会忽略它；现在玩家一点按钮就会执行，`console-commands` 由控制台执行。不想执行的，升级前删掉。
- **有些按钮会从菜单里消失，免费按钮也一样。** `price` 不是纯数字，或命令的写法无法识别时，整个按钮都会跳过。
- **收费按钮可能会点不动。** 只要它有一条命令在服务器上不存在，这次点击就会被拒绝：不扣费，也不执行任何命令。

检查方法见[升级前检查菜单文件](#升级前检查菜单文件)。
:::

从 6.x 升级时，先看[升级到 7.x](/guide/upgrade)。已有的配置和菜单文件不会被改动。升级后按你原来的版本检查：

- **从 3.0.0 或更早版本升级**：按钮的 `position` 必须是不带引号的整数。以前 `11.0` 会舍去小数，`"11"` 会放到 0 号格；现在两种写法都会跳过该按钮并记录警告
- **从 2.x 或更早版本升级**：旧的 `lang/` 自定义文字不再读取，见[自定义提示文字](#自定义提示文字)
- **从 1.0.0 升级**：所有打开菜单的方式都要求 `ultikits.menu.use`，包括绑定物品。没有授权的玩家右键绑定物品会被拦截，请按[给普通玩家授权](#给普通玩家授权)操作
- **菜单文件里还有顶层的 `command: servermenu`**：它从未生效，每次加载都会警告，直接删除即可。想给菜单单独的命令，请用 `open-command`

### 升级前检查菜单文件

在 `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/` 的每个 `.yml` 文件里，搜索 `price:`、`player-commands:` 和 `console-commands:`，对照下表：

| 文件里的写法 | 升级后 | 怎么改 |
|---|---|---|
| `price: "500"`、`price: $500`、`price: 1,000` | 按钮消失 | 写成纯数字：`price: 500`、`price: 1000` |
| `console-commands: "give {player} diamond 1"` | 点击时执行这条命令 | 确认确实要执行；不要就删掉这一行 |
| `console-commands:` 的下一行直接写命令，前面没有 `-` | 点击时执行这条命令 | 确认确实要执行；不要就把键名和命令一起删掉 |
| `- say 规则: 友善待人`（列表里的命令含有冒号加空格，又没加引号） | 按钮消失 | 给整条命令加引号：`- "say 规则: 友善待人"` |
| `- say 规则:`（列表里的命令以冒号结尾，又没加引号） | 按钮消失 | 给整条命令加引号：`- "say 规则:"` |
| `- /give {player} diamond 1`、命令拼错、大小写不对，或对应的插件没装 | 收费按钮拒绝点击 | 去掉 `/`，按实际命令书写 |

Linux 和 macOS 可以在服务器目录执行下面两条命令。第一条列出所有价格，以及和键名写在同一行的命令，其中 `[]` 是空列表，不用管；第二条列出没加引号，又含有冒号加空格或以冒号结尾的列表条目，描述文本（`lore`）里的也会列出，同样需要加引号：

```bash
grep -nE '^ *(price|player-commands|console-commands): *[^[:space:]]' plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/*.yml
grep -nE "^ *- *[^ \"'#].*:([[:space:]]|$)" plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/*.yml
```

命令写在键名下一行、前面又没有 `-` 的，这两条命令都列不出来，升级后也没有警告。请在每个文件里逐个查看 `player-commands:` 和 `console-commands:` 的下一行。

升级并启动后，再在控制台日志里搜索 `跳过`（英文控制台是 `Skipping button`）。每个消失的按钮都有一行，写明文件、按钮和原因。改好文件后执行 `/menu reload`，警告不再出现就说明改对了。最后把每个收费按钮都点一遍：命令不存在时，控制台会写明缺哪一条。

## 更新日志

这里只列服主看得到的变化，完整说明见 [UltiMenu 发布页](https://github.com/UltiKits/UltiMenu/releases)。

### v5.1.0 (2027-01-01)

新生成的经典示例菜单使用箱子默认标题颜色，标题缩短为 `菜单 - {player}` 或 `Menu - {player}`，为玩家名留出更多空间。已有菜单和自定义颜色不变。需要 UltiTools-API 7.15.0 或更高版本。详见[完整更新说明](https://github.com/UltiKits/UltiMenu/blob/v5.1.0/CHANGELOG.md#510---2027-01-01)。

### v5.0.0 (2026-12-31)

需要 UltiTools-API 7.15.0 或更高版本。单个菜单可用 `style: modern` 开启自动分页的对话框。原有箱子菜单不变。付费按钮点击后直接扣款。详见[完整更新说明](https://github.com/UltiKits/UltiMenu/blob/v5.0.0/CHANGELOG.md#500---2026-12-31)。

### v4.0.3 (2026-12-25)

- 执行 `/menu reload` 后，玩家之前已经打开的菜单不再执行按钮：点击不扣款，菜单关闭并提示重新打开
- 点击生效后菜单才重载的，命令照常执行，价格照收，但不再打开子菜单，见[两种重载](#两种重载)
- `title`、`permission`、`name`、`open-menu` 等应写一行文字的设置写成列表、缩进块或没加引号的日期时，控制台会警告；这个值仍和以前一样当作文字使用
- 一个菜单文件里有用 YAML 别名写成、包含自己的值时，不再导致所有菜单都无法加载。文件因此无法读取时，只跳过这个文件并警告

完整说明见 [4.0.3 发布页](https://github.com/UltiKits/UltiMenu/releases/tag/v4.0.3)。

### v4.0.2 (2026-12-25)

升级前请先[检查菜单文件](#升级前检查菜单文件)。

- 收费按钮在扣费前检查命令是否存在。只要有一条不存在，就拒绝这次点击：不扣费，不执行任何命令，并在控制台写明缺哪一条
- `player-commands` 和 `console-commands` 可以直接写一行文字，当作一条命令。以前这样写会被忽略，升级后会开始执行
- 命令的写法无法识别时，跳过整个按钮并记录警告，免费按钮也一样；以前只丢掉那条命令，没有提示
- 命令列表里的空白条目会被忽略
- `size`、`close-on-click`、`custom-model-data`、`lore` 等的值类型不对时，控制台会写明文件、键名和原值；使用的默认值不变

完整说明见 [4.0.2 发布页](https://github.com/UltiKits/UltiMenu/releases/tag/v4.0.2)。

### v4.0.1 (2026-12-25)

- `price` 不是纯数字（例如 `"500"`、`$500`、`1,000`）时，跳过该按钮并记录警告；以前按钮会变成免费
- 命令不存在、执行者无权使用或命令报告失败时，控制台会记录警告
- `position` 无效的警告会保留原值的引号，方便看出是引号的问题
- 控制台语言为 `zh-CN`、`zh_TW` 等写法时，首次启动生成中文示例菜单
- 新的示例菜单不需要其他插件或菜单文件，已有的菜单文件不会改动

完整说明见 [4.0.1 发布页](https://github.com/UltiKits/UltiMenu/releases/tag/v4.0.1)。

### v4.0.0 (2026-12-23)

- 需要 UltiTools 7.8.0 或更高版本
- `position` 不是整数或超出菜单大小时，只跳过该按钮并记录警告；此前 `11.0` 会舍去小数，`"11"` 会放到 0 号格，超出范围会让整个菜单打不开
- 收费按钮的命令抛出错误时退款一次，并告诉玩家退款是否成功
- 模块卸载或关服时无法安全退回的扣款，会在控制台记录“需手动退款”
- 经济插件无法格式化金额时，收费按钮也能正常使用
- 点击冷却按两次点击的实际间隔计算，并会延续到按钮打开的新菜单

### v3.0.0 (2026-12-06)

- 需要 UltiTools 7.1.0 或更高版本、Paper 26.3 和 Java 25；如果安装了 PlaceholderAPI，需要 2.12.3 或更高版本
- 新增 `open-command`，可以给菜单设置独立命令，例如 `/shop`
- 旧的 `lang/` 自定义文字不再读取，改为写在 `messages/` 目录
- 250 毫秒内对同一按钮的第二次左键点击会被忽略，双击不再触发按钮；菜单打开时可以整理自己的背包
- 玩家在按钮生效前关闭菜单，则不扣费、不执行命令；扣费后、命令执行前离开服务器，则退款
- 材质名称写错和材质不是物品，现在分别提示

### v2.0.0 (2026-10-21)

#### 变更

- 本版本需要 UltiTools 6.3.0 或更高版本，并在 `plugin.yml` 中声明 `api-version: 630`（已发布的 1.0.0 声明的是 `620`）。更早的框架会在模块的启动逻辑
  运行之前拒绝加载它，并给出 UltiTools 版本过旧的警告；拒绝信息以 `plugin.yml` 的 `name:` 即 `UltiTools-Menu` 指代本模块。
  README 标明框架最低版本为 UltiTools 6.3.0 或更高版本（UltiKits/UltiTools-Reborn#544）。

- `plugin.yml` 现在声明 `identify-string: ultimenu`，即本模块在 UltiCloud 模块目录中的条目键。框架的更新检查和
  `/upm update` 会跳过未声明该键的模块，因此本模块现在会参与两者：带有同一键的更高发布版本会在启动时提示，
  并可用 `/upm update` 安装（UltiKits/UltiTools-Reborn#474）。

- 菜单按钮的 `player-commands` 现在在点击之后的下一个服务器 tick 执行；若按钮会关闭菜单，关闭也先于命令执行，与 `console-commands`、`open-menu`
  一致。UltiTools 6.3.0 在命令被分派的那一刻就运行模块命令的正文，在点击中执行会让命令在点击事件内打开菜单，随后按钮自己的关闭
  又会把它关掉，所以打开其他模块菜单的按钮（例如 `player-commands: ["kits"]`）原本会打开失败或被立刻关掉。命令的顺序与 `{player}`/PlaceholderAPI 替换不变，
  唯一区别是命令的效果比点击晚一个 tick（UltiKits/UltiMenu#28）。

- 因缺少 `ultikits.menu.use` 而被拒绝打开菜单的玩家，现在会看到点名该权限的提示：「你没有权限打开此菜单：需要
  ultikits.menu.use。」菜单自身的 `permission` 键仍给出「你没有权限打开此菜单！」。此前两种拒绝都用后者，玩家和运维都无法
  判断应授予哪个权限（UltiKits/UltiMenu#21）。

- 首次启动时复制到新建 `menus/` 目录的示例菜单现在跟随服务器的 `language`：jar 内附带 `menus/en/example.yml` 与
  `menus/zh/example.yml`，没有对应语言的示例时使用英文版。此前无论 `language` 为何都是英文。已有的 `menus/` 目录不会被改动，
  现有安装保留原有菜单（UltiKits/UltiMenu#26）。

- （以下 `lang/` 做法只适用于 UltiTools 6.x，7.x 请看[自定义语言](/guide/essentials/language)。）语言键已从中文句子改为 ASCII 键（例如 `menu.list.header`）。如果你在自己的语言文件中自定义过本模块的消息——即把官方文件复制一份，文件名以该文件的语言代码加连字符开头
  （例如 `lang/zh-myserver.json`），并在 `plugins/UltiTools/config.yml` 中设置 `language: zh-myserver` 选择它——请把改动重新套到新键上；
  在此之前，改名的消息显示文件名开头那种官方语言的文本。文件名不以官方语言代码加连字符开头的副本仍会被读取，但其中缺少的消息
  都显示英文，并记录一条警告。
  直接在官方语言文件（`lang/en.json`、`lang/zh.json`）中做的修改不会保留：框架会在每次启动以及每次模块重载时恢复官方文件，并把修改过的文件
  保留为 `.bak`（UltiKits/UltiTools-Reborn#616）。从未自定义过消息的服务器无需任何操作。

#### 移除

- 每个菜单的 `command` 键从未生效，现已移除；可从现有菜单文件中删除。菜单定义文件可以设置顶层 `command` 键，
  随附的 `menus/example.yml` 也设置了 `command: servermenu`，但本模块从未根据它注册任何命令，因此 `/servermenu`
  从未存在。打开菜单的方式与以前完全相同：`/menu <名称>`、`/menu open <名称>`、匹配的绑定物品，或另一个菜单按钮的
  `open-menu`。随附示例不再设置该键。移除该设置并不代表否决这项功能：为菜单单独绑定斜杠命令的需求已记录为
  UltiKits/UltiMenu#23，3.0.0 起由 `open-command` 提供（UltiKits/UltiMenu#12）。

- 仍设置 `command` 的菜单文件现在每次加载时（每次启动以及每次 `/menu reload`）都会输出一条警告，点名模块、文件与
  该键。从代码中移除一个键并不会把它从任何人的文件中移除，若没有这条警告，设置过该键的服主将看不到任何移除的痕迹。
  在更早版本上首次启动的服务器，其 `menus/example.yml` 中仍保留旧示例的 `command: servermenu` 一行，在删除该行
  之前会一直看到针对该文件的这条警告（UltiKits/UltiMenu#12）。

#### 修复

- `language: en` 现在对 `/menu` 命令描述、以及控制台执行 `/menu <name>` 时收到的拒绝提示生效（二者都没有英文条目，
  因此任何语言下都显示中文句子，UltiKits/UltiMenu#11）；也对 `/menu help` 的五行帮助与菜单服务的显示名称（原先写死为中文）生效。
  `language: zh` 现在也对未写 `title` 的菜单文件所得的默认标题（`Menu`）以及加载菜单文件时写出的控制台日志生效（原先写死为英文）：
  菜单大小无效、按钮未指定物品或物品材质无效、复制示例菜单失败，以及残留 `command` 键的警告。
  英文措辞不变；`language: zh` 下为中文，只有文件名、路径与出错的取值按原样打印。

- 使用 `/upm uninstall UltiTools-Menu` 卸载本模块后，其命令（`/menu`）现在会被真正移除，其绑定物品监听器
  也不再触发；本模块自身没有卸载工作。此前本模块的空卸载方法替换了框架的卸载方法，因此两者都会一直生效到
  服务器重启（UltiKits/UltiMenu#16）。

- 同时设置了 `price` 与 `open-menu` 的按钮，在导航被拒绝时不再扣费。子菜单现在会在扣费以及执行该按钮的玩家
  命令和控制台命令之前完成解析与权限校验，因此指向不存在或玩家无权进入的菜单的按钮既不扣费也不执行任何命令。
  此前扣费、“已扣除”提示和命令都会先发生，拒绝提示随后出现，且不退款，每次点击都会重复
  （UltiKits/UltiMenu#20）。

#### 安全

- 现在每条打开菜单的路径都要求 `ultikits.menu.use`，并且每条路径都会检查菜单自身的 `permission` 键。此前
  有两条路径未作检查：绑定物品会为任何持有匹配物品的玩家打开未设置 `permission` 键的菜单，即使该玩家被明确
  拒绝了 `ultikits.menu.use`（UltiKits/UltiMenu#14）；按钮的 `open-menu` 键打开其所指菜单时不做任何检查，
  因此菜单自身的 `permission` 键无法限制谁能从父菜单进入（UltiKits/UltiMenu#15）。**此前依赖免权限绑定
  物品的服主，现在必须为使用这些物品的玩家授予 `ultikits.menu.use`。** 在授予之前，匹配的绑定物品右键会被
  拦截（不会产生其原本的使用效果），持有者每次右键都会收到无权限提示——这通常就是此问题被反馈时的表现。该
  权限节点未在 `plugin.yml` 中声明，因此默认只有管理员拥有。

### v1.0.0 (2026-02-18)

- 新增：多文件 YAML 菜单系统，每个菜单一个配置文件
- 新增：可配置菜单大小（9/18/27/36/45/54 格）
- 新增：按钮支持物品图标、显示名称、描述文本（lore）
- 新增：按钮支持玩家命令和控制台命令执行
- 新增：Vault 经济集成，支持按钮点击扣费
- 新增：子菜单跳转功能（open-menu）
- 新增：物品绑定打开菜单，支持物品类型、名称和 lore 匹配
- 新增：PlaceholderAPI 变量支持（标题、按钮名称、lore、命令）
- 新增：按钮和菜单独立权限控制
- 新增：自定义模型数据（custom-model-data）支持
- 新增：可配置全局点击防抖
- 新增：首次启动自动生成示例菜单
