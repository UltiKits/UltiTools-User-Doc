# UltiMenu - 自定义 GUI 菜单

用 UltiMenu 把常用命令做成按钮。玩家点一下就能查看在线名单、打开下一级菜单，或花游戏币买东西。你只要编辑文本文件。

<div class="module-gallery">

![海港横幅下的六个按钮分成两列](/images/modules/gallery/ultimenu-1-main-zh.webp "主菜单用 6 个图文按钮集中展示常用功能。")

![樱花横幅下有世界列表、出生点、随机传送和返回选项](/images/modules/gallery/ultimenu-2-sub-zh.webp "点击「出发探险」打开樱花主题的子菜单，随时可以返回。")

</div>

::: warning 从旧版本升级？
先看[升级](#升级)。升级前要先停服并备份。
:::

## 功能概览

上图是服主自制的菜单。首次创建菜单目录时会生成两个示例，`/menu example` 打开箱子，`/menu quick` 打开对话框。下面先做一个不用经济插件的按钮。

## 安装

UltiMenu 需要 UltiTools 7.15.0 或更高版本。还没装框架？按[快速上手](/guide/quick-start)操作，做完就能直接跳到[快速开始](#快速开始)。

### 方式一：通过 UPM 安装（推荐）

以管理员（OP）身份输入 `/upm install UltiMenu`。用 `/upm pending` 确认请求已加入清单，然后重启服务器。在控制台输入命令时省略开头的 `/`。

### 方式二：手动安装

停服后，从 [UltiMenu 发布页](https://github.com/UltiKits/UltiMenu/releases/tag/v5.1.0)下载 `UltiMenu-5.1.0.jar`，放进 `plugins/UltiTools/plugins/`，再开服。

两种方式选一种。用 `/ul list` 确认出现 `UltiTools-Menu` 和版本号。安装、更新用 `UltiMenu`，重载用 `UltiTools-Menu`。换 JAR 必须重启。

## 快速开始

1. 以管理员（OP）身份在游戏里输入 `/menu example`。看到四个按钮后，按 Esc 关闭。缺少示例时直接做第 2 步。
2. 打开 `plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/`。下面所有菜单文件都直接放在这里。一个文件对应一个菜单，先新建 `welcome.yml`，贴入下面的内容。

`welcome.yml`

```yaml
title: "欢迎，{player}"
size: 9
open-command: handbook
buttons:
  online:
    item: PAPER
    position: 4
    name: "&b谁在线？"
    player-commands: list
```

3. 执行 `/menu reload`，再输入 `/menu welcome` 或 `/handbook`。标题里应该出现你的名字。
4. 点击中间的纸。菜单关闭，聊天栏列出在线玩家。

![欢迎菜单的正中间有一张纸，提示为“谁在线？”](/images/modules/ultimenu-book-zh.webp "第一格编号为 0，所以第 5 格写 position: 4。")

### 给普通玩家授权

默认只有 OP 能打开菜单。要给普通玩家授权，可以另装 [LuckPerms 权限插件](/guide/essentials/permission)。下面这条命令会把所有没有额外限制的菜单开放给默认组。先检查哪些按钮能执行控制台命令，确认安全后再到服务器控制台运行这条命令。

```text
lp group default permission set ultikits.menu.use true
```

**按钮用 `player-commands` 时，玩家还要有执行相应命令的权限。** 欢迎菜单（`welcome.yml`）和服务台（`desk.yml`）的纸按钮都要执行 `/list`。如果允许默认组的玩家查看在线名单，就在控制台运行下面这条命令。授权后，玩家也能直接输入 `/list`。

```text
lp group default permission set minecraft.command.list true
```

用非 OP 玩家试一次。如果点纸后菜单关闭却没有名单，用同一个账号在聊天栏输入 `/list`，检查能否查看。

## 使用教程

每个例子都能独立使用。按标出的文件名保存，已有同名文件先备份。用空格缩进，每层两个空格。每次保存后执行 `/menu reload`，再打开菜单。子菜单例子的两个文件要一起保存。

### 用对话框打开菜单

输入 `/menu pocket`，点「查看菜单列表」，聊天栏会列出已加载的菜单。

`pocket.yml`

```yaml
style: modern
title: "随身指南"
scene: harbor
theme: mint
buttons:
  menus:
    item: MAP
    name: "查看菜单列表"
    player-commands: menu list
```

![随身指南的海港横幅下面有一个查看菜单列表的按钮](/images/modules/ultimenu-panel-zh.webp "图中已加载面板材质包。没有材质包时，同一个按钮出现在普通对话框里。")

第一次打开对话框后，下次进服可能会收到[可选材质包提示](/guide/essentials/module#dialog-panel)。若按钮命令还要打开另一个对话框，保留 `close-on-click: true`，不要同时写 `open-menu`。

### 场景一：创建商店菜单

::: danger 收费按钮点下就扣款，没有确认页
商店和下面的 VIP 示例都需要 Vault 和支持它的经济插件。先在测试服检查余额、背包空位和实际到账情况。命令存在却执行失败时，玩家可能拿不到东西也不退款。

把命令写进 `console-commands` 前，先在控制台试一次。只允许玩家使用的命令会拒绝控制台执行，这时 UltiMenu 不会退款。详见[扣费与退款](#点击按钮后发生什么)。
:::

用 `/menu shop` 打开面包店。点击面包，核对背包多了 16 个面包，余额少了 50。

`shop.yml`

```yaml
title: "村庄面包店"
size: 9
buttons:
  bread:
    item: BREAD
    position: 4
    name: "&6面包 × 16"
    lore:
      - "&e点击购买，花费 50"
    price: 50
    console-commands:
      - "minecraft:give {player} bread 16"
```

![面包店按钮显示面包数量 16 和价格 50](/images/modules/ultimenu-shop-zh.webp "说明文字给玩家看，price 决定实际扣款。改价时两处一起改。")

### 场景二：创建多级子菜单

输入 `/menu main`。点木门进入服务台，点纸查看在线名单，或点箭头回到广场。这里的纸和欢迎菜单一样，需要 [`/list` 的权限](#给普通玩家授权)。

`main.yml`

```yaml
title: "村庄广场"
size: 9
buttons:
  visit:
    item: OAK_DOOR
    position: 4
    name: "&a打开服务台"
    open-menu: desk
```

![村庄广场中央的木门提示打开服务台](/images/modules/ultimenu-main-zh.webp "open-menu 填目标文件名，省略 .yml。")

`desk.yml`

```yaml
title: "服务台"
size: 9
buttons:
  online:
    item: PAPER
    position: 2
    name: "&b在线玩家"
    player-commands: list
  back:
    item: ARROW
    position: 6
    name: "&a返回广场"
    open-menu: main
```

![服务台中左边是纸，右边是返回广场的箭头](/images/modules/ultimenu-desk-zh.webp "箭头指回 main，两个菜单可以来回切换。")

### 场景三：物品绑定菜单

手持普通的钟，朝空中点右键。点向日葵即可查看菜单列表。

`clock.yml`

```yaml
title: "随身时钟"
size: 9
bind-item: CLOCK
buttons:
  time:
    item: SUNFLOWER
    position: 4
    name: "&e查看菜单列表"
    player-commands: menu list
```

![随身时钟菜单里有查看菜单列表的向日葵](/images/modules/ultimenu-clock-zh.webp "绑定普通的钟，玩家不用记打开菜单的命令。")

优先检查主手，再检查副手。不要让多个菜单匹配同一件物品。只想绑定特定的钟，可加 `bind-name` 要求名称相同，或加 `bind-lore` 要求某一行描述包含指定文字。比较时忽略颜色。

### 场景四：带费用的 VIP 功能菜单

先给测试玩家 `ultikits.menu.use` 和 `server.vip`，确认余额至少有 100。用 `/menu vip` 打开，**点击就会扣款**。点末影之眼，核对余额少了 100，并出现约 5 分钟的夜视效果。

`vip.yml`

```yaml
title: "VIP 探险补给"
size: 9
permission: server.vip
buttons:
  vision:
    item: ENDER_EYE
    position: 4
    name: "&b夜视 5 分钟"
    lore:
      - "&e点击使用，花费 100"
    price: 100
    console-commands:
      - "minecraft:effect give {player} night_vision 300"
```

![VIP 探险补给中的末影之眼标明夜视 5 分钟，花费 100](/images/modules/ultimenu-vip-zh.webp "把 permission 写在菜单顶层，限制整个菜单的访问。")

## 命令

| 命令 | 作用 | 谁能用 |
|---|---|---|
| `/menu <菜单名>` | 用文件名打开，省略 `.yml` | 玩家 |
| `/menu open <菜单名>` | 明确指定菜单名 | 玩家 |
| `/handbook` | 示例里用 `open-command` 设置的独立命令 | 玩家 |
| `/menu list` | 列出已加载的菜单 | 玩家和控制台 |
| `/menu reload` | 重读菜单，更新独立命令 | 管理员和控制台 |

菜单名不区分大小写。用 `/menu` 打开名为 `list`、`open`、`reload` 或 `help` 的菜单时，写全 `/menu open <菜单名>`。卸载用 `/upm uninstall UltiTools-Menu`，重启后生效。

## 权限

| 权限节点 | 说明 | 默认 |
|----------|------|------|
| `ultikits.menu.use` | 所有路径打开菜单和 `/menu` 命令 | OP（普通玩家需授权） |
| `ultikits.menu.admin` | 使用 `/menu reload` 重载菜单配置 | OP |

菜单或按钮上的 `permission` 增加一道限制。重载菜单要同时具备上面两项权限。

## 软依赖

只用免费按钮可以不装其他插件。收费需要 [Vault](https://github.com/MilkBowl/Vault/releases/tag/1.7.3) 和兼容的经济插件，例如 [UltiEconomy](/module/ultieconomy)。只有 Vault 仍然不能扣款。

`{player}` 直接替换为玩家名。要用 `%server_online%`，另装 [PlaceholderAPI](https://github.com/PlaceholderAPI/PlaceholderAPI/releases/tag/2.12.3)（2.12.3 或更高版本）和它的 Server 扩展。菜单标题、按钮名称、说明和命令里都能用变量。没有 PlaceholderAPI 时，百分号变量保留原文。

## 配置文件

### 全局配置 - config/config.yml

在 `plugins/UltiTools/pluginConfig/UltiTools-Menu/config/config.yml` 里，`click_cooldown_ms` 控制同一玩家两次点击之间的最短间隔，默认 200 毫秒，可填 50 到 5000。所有按钮共用这个间隔，点击进入子菜单也不会清零。用命令或物品重新打开时重新计时。

改完执行 `/ul reload UltiTools-Menu`，再打开菜单。

### 菜单文件 - menus/*.yml

只读 `menus/` 下第一层的 `.yml` 文件。用空格缩进，键名后面写冒号和空格。每个按钮在 `buttons` 下取一个不同的名字，比如 `bread`。

| 菜单设置 | 怎么填 |
|---|---|
| `title` | 窗口标题，可用 `{player}`。箱子和普通对话框可用 `&` 颜色代码，面板有统一的标题颜色 |
| `size` | 箱子格数，默认 27。每行 9 格，最多 6 行 |
| `style` | 省略时显示箱子。填 `modern` 改用对话框，按文件顺序排按钮，忽略 `size` 和 `position` |
| `permission` | 留空只要求基础权限 |
| `bind-item` | 右键打开菜单的物品类型。可再限定 `bind-name` 和 `bind-lore` |
| `open-command` | 这个菜单的独立命令 |

对话框每页最多 8 个按钮，分组和突出显示会占用空间。面板横幅 `scene` 可选 `lift`（默认）、`grove`、`harbor`、`none`。配色 `theme` 可选 `snow`（默认）、`apricot`、`blossom`、`mint` 或加引号的六位色值，如 `"#286954"`。

### 按钮属性参考

| 设置 | 默认 | 用法 |
|---|---|---|
| `item` | 必填 | 图标用的物品类型，例如 `PAPER` |
| `position` | 0 | 箱子从左上角开始，向右数完再换行。整数范围从 0 到格数减 1 |
| `name`、`lore` | 空 | 名称写一行，描述写成列表。对话框未填名称时可显示物品名。以 `&` 开头或包含冒号加空格的文字要加引号 |
| `player-commands` | 空 | 用玩家的权限执行。单条可写一行，多条写列表 |
| `console-commands` | 空 | 同上，但用控制台权限执行。不要让玩家控制命令内容 |
| `price` | 0 | 正数才扣款。只写数字，不加引号、货币符号或千位分隔符 |
| `open-menu` | 空 | 要打开的子菜单名 |
| `close-on-click` | `true` | 点击后关闭。改成 `false` 也不妨碍切换子菜单 |
| `permission` | 空 | 点这个按钮需要的额外权限 |
| `custom-model-data` | 0 | 箱子图标的自定义模型编号，面板使用基础图标 |

命令开头不写 `/`。按服务器上的命令名填写大小写。`size`、`position`、`custom-model-data` 填整数，`close-on-click` 填 `true` 或 `false`，都不加引号。菜单名、权限和绑定文字都用一行文本。写错类型时先查日志里的文件名、键名和按钮名。

### 菜单的独立命令

在文件顶层写 `open-command: handbook`，重载后玩家就能用 `/handbook` 或 `/ultimenu:handbook`，不带参数。仍然要有打开这个菜单的权限。

名称以英文字母开头，最多 32 个字符，只用英文字母、数字、`_`、`-`。不能用 `menu`。和其他命令重名时，控制台会警告，仍可用 `/menu welcome` 这类命令打开。

### 点击按钮后发生什么

1. 检查点击间隔、权限和目标子菜单。目标不存在或玩家无权打开时，不扣款，不执行命令。
2. 收费按钮还要检查所有命令是否存在。缺一条就拒绝整次点击，不扣款。控制台写明缺的命令。免费按钮跳过这项检查。
3. 检查通过才扣款。先执行玩家命令，再执行控制台命令，最后按设置进入子菜单。

**扣款后，命令存在但被拒绝或返回失败，不退款。** 命令抛出异常时，会尝试退款一次，余下命令和子菜单被跳过，已经执行的操作不会撤销。玩家在命令执行前离线也会触发退款处理。

关服或卸载后查下面的日志。经济插件即使报错也可能已经入账，**手动补款前先查余额**。

| 搜索中文日志 | 搜索英文日志 | 含义 |
|---|---|---|
| `需手动退款给` | `Manual refund required` | 无法安全退款，尚未尝试入账 |
| `未尝试向` | `was not attempted` | 没有可用的经济系统 |
| `无法向` | `Could not refund` | 经济插件拒绝或报错，不会重试 |
| `无法确认退款` | `Could not confirm refund` | 命令报错后，无法确认退款结果 |

### 两种重载

| 命令 | 重新读取的内容 |
|---|---|
| `/menu reload` | `menus/` 里的菜单文件和独立命令 |
| `/ul reload UltiTools-Menu` | `config.yml` 和自定义提示文字 |

执行 `/menu reload` 后，玩家之前已经打开的菜单不再执行按钮，菜单文件没有改动也一样。点击时不扣款、不执行命令，菜单会关闭，玩家看到「菜单已重新加载，请重新打开。」，重新打开即可。

如果点击生效后菜单才重载，例如由按钮自己的命令触发，重载本身不会退款或撤销命令。此时不会再打开该按钮的子菜单，玩家会看到同一条提示。

### 自定义提示文字

把要改的条目写进 `plugins/UltiTools/pluginConfig/UltiTools-Menu/messages/zh.yml`（英文为 `en.yml`），使用 MiniMessage 格式，然后执行 `/ul reload UltiTools-Menu`。做法见[自定义语言](/guide/essentials/language)。从 6.x 搬运旧文字时，用[新旧键名对照表](https://github.com/UltiKits/UltiMenu/blob/v5.1.0/docs/migration-6x-to-7x.md)查找新键名。菜单文件里你自己写的标题和描述不会自动翻译。

## 常见问题

### 安装后不生效怎么办？

先看 `/ul list`。没有 `UltiTools-Menu`，检查[安装目录和版本](#安装)，再查启动日志。已经加载就看 `/menu list`。

只有首次创建 `menus/` 时才会生成 `example.yml` 和 `quick.yml`。已有目录不会补文件。缺示例就从[快速开始](#快速开始)第 2 步做起。示例跟随框架的后备语言，想要中文请在第一次加载前设置 `fallback-language: zh`。两项语言设置都是 `auto` 时，服务器时区决定示例语言。

### 改了配置文件没效果？

先核对[重载命令](#两种重载)，关闭旧菜单再打开。检查文件后缀是不是 `.yml`、是否误放进子目录，缩进里有没有 Tab。想撤销改动，把新文件移出 `menus/` 或放回原件，再执行 `/menu reload`。

### 按钮从菜单里消失了？

搜日志里的文件名和按钮名，留意 `跳过` 或 `Skipping button`。检查物品、价格和位置，多个按钮别用同一个格子。例子见[升级前检查](#升级前检查菜单文件)。

### 点击收费按钮提示“暂时不能用”？

看到「这个按钮暂时不能用，没有扣费。」时，查控制台写的命令名。确认提供命令的插件已经加载，拼写和大小写正确，命令开头没有 `/`。

### 权限怎么设置？

先给[基础权限](#给普通玩家授权)，再给菜单和按钮要求的额外权限。比如 VIP 示例中的 `server.vip` 由你定义，只给指定玩家或组。不要把重载权限给所有人。

### 菜单大小报错怎么办？

箱子的 `size` 填 9、18、27、36、45 或 54。比如 9 格只能放在 0 到 8。填 10 会导致整个菜单加载失败，写成 `"9"` 会退回默认的 27 格。

### 按钮物品名称（Material）写什么？

在 [Paper 物品名称完整列表](https://jd.papermc.io/paper/26.3/org/bukkit/Material.html)里查物品的英文标识，如 `BREAD`、`OAK_DOOR`、`ENDER_EYE`。拼错名称或选了不能放进背包的方块，按钮就会被跳过。

### 经济扣费不生效？

先查 [Vault 和经济插件](#软依赖)，再看余额够不够、`price` 是不是没加引号的正数。`lore` 里的价格只是给玩家看的文字。

### 子菜单打不开？

核对 `open-menu` 指向的文件是否出现在 `/menu list`，再查目标菜单的权限。比如 `open-menu: desk` 需要 `desk.yml`。

## 升级

::: warning 从 4.0.1 或更早版本升级：先检查 menus/ 里的每个 .yml 文件
- **以前没生效的命令会开始执行。** `player-commands` 或 `console-commands` 直接写成一行文字（不是列表）时，4.0.1 及更早版本会忽略它；现在玩家一点按钮就会执行，`console-commands` 由控制台执行。不想执行的，升级前删掉。
- **有些按钮会从菜单里消失，免费按钮也一样。** `price` 不是纯数字，或命令的写法无法识别时，整个按钮都会跳过。
- **收费按钮可能会点不动。** 只要它有一条命令在服务器上不存在，这次点击就会被拒绝：不扣费，也不执行任何命令。

检查方法见[升级前检查菜单文件](#升级前检查菜单文件)。
:::

从 UltiTools 6.x 升级时，先看[升级到 7.x](/guide/upgrade)。备份好现有的配置和菜单文件。升级前按你原来的版本检查：

- **从 3.0.0 或更早版本升级**：按钮的 `position` 必须是不带引号的整数。以前 `11.0` 会舍去小数，`"11"` 会放到 0 号格；现在两种写法都会跳过该按钮并记录警告
- **从 2.x 或更早版本升级**：旧的 `lang/` 自定义文字不再读取，见[自定义提示文字](#自定义提示文字)
- **从 1.0.0 升级**：所有打开菜单的方式都要求 `ultikits.menu.use`，包括绑定物品。没有授权的玩家右键绑定物品会被拦截，请按[给普通玩家授权](#给普通玩家授权)操作
- **菜单文件里还有顶层的 `command: servermenu`**：它从未生效，每次加载都会警告，直接删除即可。想给菜单单独的命令，请用 `open-command`

1. 关闭服务器，备份整个 `plugins/UltiTools/` 目录
2. 把要升级的旧 JAR 移出插件目录，保留原件。把新 JAR 放入对应目录
3. 启动服务器，查看控制台有没有菜单相关的警告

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

在 Linux 和 macOS 上，可以从服务器目录执行下面两条搜索。第一条找和键名写在同一行的价格和命令。第二条找列表里可能漏写引号的条目，也包括描述文字。请逐个检查，搜索不能代替 YAML 校验。

```bash
grep -nE '^ *(price|player-commands|console-commands): *[^[:space:]]' plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/*.yml
grep -nE "^ *- *[^ \"'#].*:([[:space:]]|$)" plugins/UltiTools/pluginConfig/UltiTools-Menu/menus/*.yml
```

命令写在键名下一行、前面又没有 `-` 的，这两条命令都列不出来，升级后也没有警告。请在每个文件里逐个查看 `player-commands:` 和 `console-commands:` 的下一行。

升级启动后，在日志里搜文件名和 `跳过`。改好后执行 `/menu reload`，重新打开每个菜单。在测试服用普通玩家账号逐个试收费按钮，核对权限、实际结果和余额变化。只看日志没有警告，无法确认玩家拿到了东西。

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
