<script setup>
import ManualDiagram from '../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# UltiEssentials

用 UltiEssentials 让玩家设家、互相传送、去公共地标。服主还可以设置头顶称号、管理封禁和保护箱子。先选要开放的功能，再给玩家相应权限。

<div class="module-gallery">

![四个家分两列显示名称和坐标，右上角标有 4/5](/images/modules/gallery/ultiessentials-1-homes-zh.webp "图中已用 4 个家的名额，还剩 1 个。")

![五个地标中包括集市和竞技场](/images/modules/gallery/ultiessentials-2-warps-zh.webp "地标列表提供 5 个公共目的地。")

![樱花树下的玩家头顶有称号，右侧是计分板](/images/modules/gallery/ultiessentials-3-hud-zh.webp "侧边栏、头顶称号和 Tab 列表同时显示在线玩家与角色信息。")

</div>

::: warning 从旧版本升级？
先看[升级](#从旧版本升级)。升级前要先停服并备份。
:::

## 功能概述

| 想做什么 | 在 `features` 下找哪些设置 |
|---|---|
| 设家、请求传送、去地标、返回 | `home`、`tpa`、`warp`、`back` |
| 出生点、主城、随机传送、召回 | `spawn`、`lobby`、`wild`、`recall` |
| 头顶称号、侧边栏、Tab 玩家列表、服务器列表介绍 | `nameprefix`、`scoreboard`、`tab-bar`、`motd` |
| 飞行、回血与饱食度、速度、游戏模式、隐身 | `fly`、`heal`、`speed`、`gamemode`、`hide` |
| 查看背包、白名单、封禁、箱子锁 | `invsee`、`whitelist`、`ban`、`chestlock` |
| 命令别名、定时命令、死亡惩罚 | `commandalias`、`scheduled-commands`、`deathpunish` |

## 安装

需要 [UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/tag/v7.18.0) 7.15.0 或更高版本。还没装框架？先看[快速上手](/guide/quick-start)。PlaceholderAPI 是可选的，安装时请用 2.12.3 或更高版本。

- **通过 UPM 安装**。游戏管理员（OP）输入 `/upm install UltiEssentials`，用 `/upm pending` 确认请求，再重启。控制台输入命令时去掉开头的 `/`。
- **手动安装**。停服后，从 [UltiEssentials 发布页](https://github.com/UltiKits/UltiEssentials/releases/tag/v5.1.1)下载 `UltiEssentials-5.1.1.jar`，把旧包移出 `plugins/UltiTools/plugins/`，放入新包再开服。

两种方式选一种。执行 `/ul list`，确认有 `UltiEssentials` 和版本号。换 JAR 必须重启。

## 快速入门

### 只开放需要的功能

先备份 `plugins/UltiTools/pluginConfig/UltiEssentials/config/essentials.yml`。以下设置都在这个文件的 `features` 下。新服默认关闭头顶称号、定时命令和死亡惩罚，上表其他功能默认开启。

<ManualDiagram kind="choice" title="要限制谁？" :items="[
  ['只让部分玩家用', '按命令分配权限'],
  ['全服停用一项功能', '修改该项的 enabled，再重载']
]" />

::: danger 先检查已有的保护
关闭 `ban.enabled` 会停止检查本模块的封禁，已封禁玩家可能进服。关闭 `chestlock.enabled` 会停止保护已经上锁的容器。不要为了精简命令把这两项一起关掉。
:::

例如只给普通玩家开放设家和回家，保持 `home.enabled` 为 `true`，只授予下面三项权限。若想全服停用随机传送，把已有的 `wild` 下的 `enabled` 改为 `false`，保留距离和冷却设置。**不要用片段覆盖整个文件，也不要添加第二个 `features`。**

保存后执行 `/ul reload UltiEssentials`。用原本能执行 `/wild` 的账号确认已停用。要恢复，改回原值再重载。

### 用普通玩家设一个家

1. 在装有 [LuckPerms](/guide/essentials/permission) 的服务器控制台，逐行运行以下命令。默认组的所有玩家都会得到这些权限。

```text
lp group default permission set ultiessentials.sethome true
lp group default permission set ultiessentials.home true
lp group default permission set ultiessentials.homes true
```

2. 用非 OP 玩家站在家门口，输入 `/sethome base`。第一次会看到 `1/3`。**已有同名的家会被移到这里**，测试请用新名字。

![聊天栏确认已设置 base，已用 1 个家的名额](/images/modules/ultiessentials-sethome-zh.webp "看到 base 和 1/3，说明第一个家已保存。")

3. 走远几格，输入 `/homes`，点 `base`。原地等 3 秒，确认回到了家门口。也可以直接输入 `/home base`。

![回家倒计时结束后提示传送成功](/images/modules/ultiessentials-home-zh.webp "等到传送成功再移动。")

## 使用教程

### 使用家系统 {#教程二-使用家系统}

`/sethome` 不加名字时设置默认家。还可以用 `/sethome farm` 留下农场位置，用 `/home farm` 回去。允许删除时另给 `ultiessentials.delhome`，然后用 `/delhome farm` 删除。删除前先用 `/homes` 核对名称和坐标。

用 `/homes` 打开家的列表。悬停查看完整名称、世界和坐标，点一个家即可传送。每页最多 8 个家。未加载[服务器材质包](/guide/essentials/module#dialog-panel)时，玩家看到普通对话框，操作相同。

客户端无法显示对话框时，用 `/home <名称>` 或 `/warp <名称>` 传送。

默认每个玩家最多可设置 3 个家（可在配置中修改 `features.home.default-max-homes`）。OP 默认不限数量，测试普通玩家的上限请用非 OP 账号。

### 使用 TPA 传送 {#教程三-使用-tpa-传送}

TPA 是需要对方同意的传送请求。要让玩家能互相邀请、接受和拒绝，给双方以下权限。

```text
lp group default permission set ultiessentials.tpa true
lp group default permission set ultiessentials.tpahere true
lp group default permission set ultiessentials.tpaccept true
lp group default permission set ultiessentials.tpdeny true
```

- 想去 Sam 身边，输入 `/tpa Sam`。让 Sam 输入 `/tpaccept`，你就会过去。
- 想请 Sam 过来，输入 `/tpahere Sam`。他同意后会来到你身边。
- 接收方可用 `/tpdeny` 拒绝。请求默认 30 秒过期，发送后要等 10 秒才能再发。任一方离线，请求就会清除。

![玩家向 Sam 发出传送请求并等待同意](/images/modules/ultiessentials-ask-zh.webp "发起方运行 /tpa Sam 后，先等 Sam 答复。")

![收到 Sam 的传送请求，提示可同意或拒绝](/images/modules/ultiessentials-receive-zh.webp "换成 Sam 发起时，你会看到接受和拒绝两条命令。")

### 创建和使用地标点 {#教程四-创建和使用地标点}

1. 管理员在安全的落脚点执行 `/setwarp shop`。只让特定玩家去的地标可以加权限名，例如 `/setwarp vip vip.warp.access`，然后只给指定玩家 `vip.warp.access`。
2. 要让普通玩家查看和使用地标，在控制台运行以下命令。

```text
lp group default permission set ultiessentials.warp.list true
lp group default permission set ultiessentials.warp.use true
```

3. 普通玩家在别处输入 `/warps`，点 `shop`，或输入 `/warp shop`，等 3 秒到达。列表每页最多 8 个，只显示有权去的地标。要撤销，管理员执行 `/delwarp shop` 并查列表。

**列表权限只管打开列表。** 点目的地还需要回家或传送权限。家和地标共用 `features.home.cancel-on-move`，默认移动超过 1 格就取消。点击按钮直接传送，若其他插件只拦截输入的命令，例如战斗中禁用回家，还要检查它是否拦截传送本身。

`features.warp.enabled: false` 会停用创建和传送。已有地标仍能列出和删除。要限制这两项，分别收回 `ultiessentials.warp.list` 和 `ultiessentials.warp.delete`。

### 给玩家加头顶称号 {#name-tags}

**已有队伍时先在副本上测试。** 称号会把玩家移到新的计分板队伍，可能影响原队伍。先记下队伍成员，停用称号后核对并按需恢复。

只改 `essentials.yml` 下已有的 `features.nameprefix`。下面给全服统一加金色前缀，不需要变量扩展。

```yaml
features:
  nameprefix:
    enabled: true
    prefix-format: "&6[Guide] &r"
    suffix-format: ""
    update-interval: 5
```

执行 `/ul reload UltiEssentials`，请另一位玩家看你的头顶，约 5 秒内应看到 `[Guide]`。改回 `enabled: false` 再重载可关闭。

头顶称号的默认格式使用 `%vault_prefix%`，需要 PlaceholderAPI 和它的 Vault 扩展（`/papi ecloud download Vault`，再执行 `/papi reload`）。没有它们时，变量会原样显示。前缀和后缀各自最多 64 个字符，超出部分会被截掉。

### 设置出生点和主城 {#教程一-设置出生点和主城}

**默认会改变死亡重生位置。** 如果要保留床和重生锚，先把 [spawn.yml](#出生点配置-config-spawn-yml) 里的 `spawn.teleport-on-respawn` 改为 `false` 并重载。

1. 管理员分别站在出生点和主城的安全位置，依次输入 `/setspawn` 和 `/setlobby`。默认新玩家首次进服会去出生点。
2. 授予 `ultiessentials.spawn.teleport` 和 `ultiessentials.lobby.teleport` 后，请普通玩家分别执行 `/spawn` 和 `/lobby` 核对位置。

### 配置定时命令 {#教程五-配置定时命令}

**先在控制台试好每条命令。** 本节和下一节的配置示例都只替换 `features` 下的对应部分。修改后执行 `/ul reload UltiEssentials`。

在 `config/essentials.yml` 中启用定时命令：

```yaml
features:
  scheduled-commands:
    enabled: true
    commands:
      - "300:say 用 /spawn 返回出生点。"          # 每300秒执行一次
      - "600:say 温馨提示：请遵守服务器规则！"  # 每600秒执行一次
      - "3600:save-all"                       # 每小时自动保存
```

格式为 `间隔秒数:控制台命令`。命令以控制台身份执行，拥有所有权限。

### 配置死亡惩罚 {#教程六-配置死亡惩罚}

::: danger 这个例子会扣钱并改变死亡掉落
先备份玩家和经济数据，在副本上用非 OP 测试。需要 Vault 和支持它的经济插件才能扣款。`money.max: 0` 表示不设上限。只想关掉扣款请把 `money.enabled` 设为 `false`。
:::

```yaml
features:
  deathpunish:
    enabled: true
    money:
      enabled: true          # 死亡扣钱（需要 Vault）
      percent: 10.0          # 扣除 10% 余额
      max: 1000.0            # 最多扣 1000
    item:
      enabled: true
      drop-chance: 50.0      # 50% 概率掉落每组掉落物
      keep-other: true       # 没掉落的保留
      whitelist:
        - "DIAMOND_SWORD"    # 钻石剑不掉落
    exp:
      enabled: true
      percent: 20.0          # 死亡处掉落的经验减少，减少量为总经验的 20%
    world-whitelist:
      - "world_creative"     # 创造世界不惩罚
```

- `exp` 只减少死亡处掉落的经验球，不会另外扣除玩家的经验。
- 玩家收到的死亡惩罚提示只写实际扣掉的金币和经验。经济插件拒绝扣款，或死亡时没有掉落经验，就不写那一项；什么都没扣、也没有物品掉落时，不发提示。
- `whitelist` 只在 `keep-other: true` 时保住物品。设为 `false` 后，模块不会保留原掉落列表里的任何物品。
- 拥有 `ultiessentials.deathpunish.bypass` 权限的玩家不受死亡惩罚影响。OP 默认拥有它，所以请用非 OP 账号测试。

![死亡惩罚提示显示经验损失](/images/modules/ultiessentials-penalty-zh.webp "这里只开启了经验惩罚。玩家有 100 点经验，按 20% 计算，死亡时少掉落 20 点。")

### 使用箱子锁 {#教程七-使用箱子锁}

1. 在 5 格以内看向你想要锁定的箱子（或其他容器）
2. 输入 `/lock`。放置容器本身不会创建锁，也不会让你成为锁的所有者。无论容器是谁放置的，第一个拥有 `ultiessentials.lock` 权限并成功上锁的玩家就是锁的所有者。
3. 要查看锁定信息，输入 `/unlock info`。
4. 要移除锁，看向箱子并输入 `/unlock`。锁的所有者或拥有 `ultiessentials.lock.admin` 权限的管理员可以移除锁。两者都需要 `ultiessentials.lock` 权限才能使用此命令。

![聊天栏依次显示上锁、所有者和解锁结果](/images/modules/ultiessentials-locks-zh.webp "先核对锁的所有者，再解锁。")

可以上锁的方块：箱子、陷阱箱、木桶、各种颜色的潜影盒、熔炉、高炉、烟熏炉、漏斗、投掷器、发射器和酿造台。

上锁的容器不会被爆炸破坏，不能被活塞推动，漏斗也不能从里面抽走物品。

要让管理员直接打开或破坏其他玩家锁定的容器，请将 `features.chestlock.admin-bypass` 设为 `true`，并授予该管理员 `ultiessentials.lock.admin` 权限。

**关闭 `admin-bypass` 后，管理员也不能直接打开或破坏其他玩家锁定的容器。** 同时拥有 `ultiessentials.lock` 和 `ultiessentials.lock.admin` 的管理员仍可先用 `/unlock` 解锁，再打开或破坏容器。

## 命令列表

以在线玩家为目标的命令需要填写完整名字，不分大小写。例如 Steve 在线时，`/tpa Ste` 会提示玩家不在线。

### 传送类命令

下面的命令只能由玩家在游戏里执行。

| 命令 | 描述 | 权限 |
|------|------|------|
| `/back` | 返回上一个传送位置（仅记录本模块的传送，退出即清除） | `ultiessentials.back` |
| `/spawn` | 传送到出生点。新安装后要先用 `/setspawn` 设置，否则提示“出生点世界不存在” | `ultiessentials.spawn.teleport` |
| `/setspawn` | 将当前位置设为出生点 | `ultiessentials.spawn.set` |
| `/lobby` 或 `/hub` | 传送到主城。使用 `/setlobby` 之前，会传送到 `world` 世界的 0, 64, 0 | `ultiessentials.lobby.teleport` |
| `/setlobby` 或 `/sethub` | 将当前位置设为主城 | `ultiessentials.lobby.set` |
| `/wild` 或 `/rtp` | 以你当前的位置为圆心，随机传送到野外安全位置（默认 60 秒冷却，可配置）。最多尝试 10 个地点，都不合适时提示稍后再试 | `ultiessentials.wild` |
| `/recall <玩家>` | 把一名在线玩家立即传送到你身边，不需要对方同意 | `ultiessentials.recall.other` |

![提示已传送到上一个位置](/images/modules/ultiessentials-back-zh.webp "回家后执行 /back，就能返回出发点。")

### 家系统命令

下面的命令只能由玩家在游戏里执行。

| 命令 | 描述 | 权限 |
|------|------|------|
| `/home` 或 `/h` | 传送到默认的家（名为 "home"），若无则传送到第一个家 | `ultiessentials.home` |
| `/home <名称>` | 传送到指定名称的家 | `ultiessentials.home` |
| `/sethome` 或 `/sh` | 设置默认家（名为 "home"） | `ultiessentials.sethome` |
| `/sethome <名称>` | 设置一个带名称的家。已有同名的家时，把它移到当前位置 | `ultiessentials.sethome` |
| `/delhome <名称>` | 删除一个家（别名：`/deletehome`、`/rmhome`） | `ultiessentials.delhome` |
| `/homes` 或 `/homelist` | 列出所有家及坐标 | `ultiessentials.homes` |

家的名称最长 32 个字符，不分大小写。

### TPA 传送请求命令

下面的命令只能由玩家在游戏里执行。

| 命令 | 描述 | 权限 |
|------|------|------|
| `/tpa <玩家>` | 请求传送到某玩家身边 | `ultiessentials.tpa` |
| `/tpahere <玩家>` 或 `/tphere <玩家>` | 请求某玩家传送到你身边 | `ultiessentials.tpahere` |
| `/tpaccept` | 接受传送请求（别名：`/tpyes`、`/tpok`） | `ultiessentials.tpaccept` |
| `/tpdeny` | 拒绝传送请求（别名：`/tpno`、`/tpcancel`） | `ultiessentials.tpdeny` |

### 地标系统命令

下面的命令只能由玩家在游戏里执行。

| 命令 | 描述 | 权限 |
|------|------|------|
| `/warp <名称>` | 传送到地标点 | `ultiessentials.warp.use` |
| `/warps` | 列出所有可用的地标点（别名：`/warplist`、`/listwarp`） | `ultiessentials.warp.list` |
| `/setwarp <名称> [权限]` | 在当前位置创建地标点，可选指定访问权限（别名：`/swarp`、`/addwarp`） | `ultiessentials.warp.set` |
| `/delwarp <名称>` | 删除地标点（别名：`/deletewarp`、`/rmwarp`、`/removewarp`） | `ultiessentials.warp.delete` |

地标点名称最长 32 个字符，不分大小写。已有同名地标点时，`/setwarp` 会拒绝；想移动它，先用 `/delwarp` 删除再重新创建。

### 玩家状态命令

表中 `+` 表示两项权限都要给。例如，只给 `ultiessentials.fly.other` 还不能执行 `/fly Steve`。

下面的命令只能由玩家在游戏里执行。

| 命令 | 描述 | 权限 |
|------|------|------|
| `/fly` | 切换自己的飞行模式 | `ultiessentials.fly` |
| `/fly <玩家>` | 切换其他玩家的飞行模式 | `ultiessentials.fly` + `ultiessentials.fly.other` |
| `/heal` | 恢复自己的生命值到满 | `ultiessentials.heal.self` |
| `/heal <玩家>` | 恢复其他玩家的生命值 | `ultiessentials.heal.self` + `ultiessentials.heal.other` |
| `/feed` | 恢复自己的饱食度到满 | `ultiessentials.heal.self` |
| `/feed <玩家>` | 恢复其他玩家的饱食度 | `ultiessentials.heal.self` + `ultiessentials.heal.other` |
| `/speed <0-10>` | 设置移动速度（0 为重置，1-10 为倍数） | `ultiessentials.speed` |
| `/speed reset` | 重置移动速度为默认值 | `ultiessentials.speed` |
| `/gm <模式>` | 切换自己的游戏模式 | `ultiessentials.gamemode.self` |
| `/gm <模式> <玩家>` | 切换其他玩家的游戏模式 | `ultiessentials.gamemode.self` + `ultiessentials.gamemode.other` |
| `/gms` | 快捷切换到生存模式 | `ultiessentials.gamemode.self` |
| `/gmc` | 快捷切换到创造模式 | `ultiessentials.gamemode.self` |
| `/gma` | 快捷切换自己到冒险模式 | `ultiessentials.gamemode.self` |
| `/gmsp` | 快捷切换到旁观模式 | `ultiessentials.gamemode.self` |
| `/hide` 或 `/vanish` | 切换隐身模式（对其他玩家不可见） | `ultiessentials.hide` |

![飞行模式先开启、再关闭](/images/modules/ultiessentials-flight-zh.webp "在地面上试两次 /fly，第二次关闭飞行。")

`/speed` 的数字是默认速度的倍数。步行速度最高只到 5 倍，所以 `/speed 5` 到 `/speed 10` 走起来一样快，飞行速度可以到 10 倍。能填的最大数字由 `features.speed.max-speed` 决定。

![速度设为 2 后重置为默认值](/images/modules/ultiessentials-speed-zh.webp "用 /speed 2 试试双倍速度，再用 /speed reset 恢复。")

游戏模式参数说明：`0` / `s` / `survival` = 生存，`1` / `c` / `creative` = 创造，`2` / `a` / `adventure` = 冒险，`3` / `sp` / `spectator` = 旁观。

### 封禁系统命令

下面的命令玩家和控制台都能执行。

| 命令 | 描述 | 权限 |
|------|------|------|
| `/ban <玩家> [原因]` | 永久封禁玩家（别名：`/eban`） | `ultiessentials.ban` |
| `/tempban <玩家> <时长> [原因]` | 临时封禁玩家（别名：`/tban`） | `ultiessentials.ban.temp` |
| `/unban <玩家>` | 解除玩家封禁 | `ultiessentials.unban` |
| `/banip <IP> [原因]` | 永久封禁一个 IP 地址，并踢出使用该地址的在线玩家 | `ultiessentials.banip` |
| `/unbanip <IP>` | 解除 IP 封禁 | `ultiessentials.unbanip` |
| `/banlist [页码]` | 查看封禁列表（别名：`/bans`） | `ultiessentials.banlist` |

- 只能封禁进过本服的玩家。从未进过服的名字会被拒绝。
- 原因可以写多个词，不用加引号，例如 `/ban Steve 多次破坏 他人建筑`。不写原因时记为“无理由”。
- 临时封禁时长的单位：`w` 周、`d` 天、`h` 小时、`m` 分钟、`s` 秒。可以组合使用，例如 `1d12h30m` = 1 天 12 小时 30 分钟。每个数字都要带单位：`1h30m` 有效，`1h30` 和 `30` 会被拒绝。
- `/unban` 和 `/unbanip` 只解除本模块的封禁，`/unban` 不分名字大小写。如果同一玩家或 IP 还在服务器自带的封禁名单里，命令会提示你；那部分要用原版的 `/minecraft:pardon` 或 `/minecraft:pardon-ip` 解除。

### 管理工具命令

`/armorsee` 在只读对话框里列出四个护甲位和副手，空位显示「无」。悬停可查看物品详情。对话框打不开时，如果双方仍在线、查看者存活且仍有权限、查看功能仍开启，就会改用只读箱子。

`/armorsee` 面板暂时用英文显示未自定义名称的物品，悬停可查看客户端语言对应的物品名。

下面的命令只能由玩家在游戏里执行。

| 命令 | 描述 | 权限 |
|------|------|------|
| `/invsee <玩家>` | 打开目标玩家的背包，可以直接取放物品 | `ultiessentials.invsee` |
| `/endersee <玩家>` 或 `/echest <玩家>` | 打开目标玩家的末影箱，可以直接取放物品 | `ultiessentials.endersee` |
| `/armorsee <玩家>` | 查看目标玩家的装备栏和副手（只读） | `ultiessentials.armorsee` |
| `/lock` | 锁定你正在看向的容器（箱子等） | `ultiessentials.lock` |
| `/unlock` | 解锁你正在看向的容器 | `ultiessentials.lock` |
| `/unlock info` | 查看容器的锁定信息 | `ultiessentials.lock` |
| `/scoreboard` | 切换计分板显示 | `ultiessentials.scoreboard` |
| `/scoreboard on` | 开启计分板 | `ultiessentials.scoreboard` |
| `/scoreboard off` | 关闭计分板 | `ultiessentials.scoreboard` |

![查看 Sam 背包时，上方格子里有面包和苹果](/images/modules/ultiessentials-invsee-zh.webp "/invsee Sam 打开的是对方正在使用的背包。移动物品会改变对方的背包。")

![装备查看窗口列出 Sam 的护甲和副手](/images/modules/ultiessentials-armor-zh.webp "只想检查装备时，用只读的 /armorsee Sam。")

### 白名单管理命令

下面的命令玩家和控制台都能执行，都需要 `ultiessentials.whitelist.manage`。

| 命令 | 描述 |
|------|------|
| `/wl add <玩家>` | 添加玩家到白名单 |
| `/wl remove <玩家>` | 从白名单移除玩家 |
| `/wl list` | 查看白名单列表 |
| `/wl on` | 启用白名单 |
| `/wl off` | 禁用白名单 |
| `/wl status` | 查看白名单状态 |

## 权限节点

在向默认玩家组授予 `ultiessentials.lock` 权限前，请先确定如何保护共享仓库和公共农场。该组的玩家可以给未上锁的容器上锁并成为锁的所有者，包括其他人放置的容器。

上面[命令列表](#命令列表)按功能列出了所需权限，默认只有 OP 拥有。普通玩家按需授权。除前面的家、地标和传送请求外，下面每行各开一项，只在控制台运行需要的行。

```text
lp group default permission set ultiessentials.back true
lp group default permission set ultiessentials.spawn.teleport true
lp group default permission set ultiessentials.lobby.teleport true
lp group default permission set ultiessentials.wild true
lp group default permission set ultiessentials.delhome true
lp group default permission set ultiessentials.lock true
lp group default permission set ultiessentials.scoreboard true
```

**额外权限**　只给确实需要的组。

| 权限 | 作用 |
|---|---|
| `ultiessentials.home.max.<number>` | 将家的数量上限设为 1 到 100 之间的数值。多个数值匹配时，取最大值。同时拥有 `ultiessentials.home.unlimited` 时不起作用。 |
| `ultiessentials.home.unlimited` | 允许设置不限数量的家，优先于数字上限。`/homes` 和 `/sethome` 把上限显示为“无限”。 |
| `ultiessentials.home.nowarmup` | 跳过传送到家时的预热。 |
| `ultiessentials.warp.nowarmup` | 跳过地标传送的预热。 |
| `ultiessentials.hide.see` | 看见隐身玩家 |
| `ultiessentials.lock.admin` | [何时可以直接打开或破坏容器，何时要先解锁](#教程七-使用箱子锁) |
| `ultiessentials.deathpunish.bypass` | 绕过死亡惩罚 |

## 配置文件

所有配置文件位于 `plugins/UltiTools/pluginConfig/UltiEssentials/` 目录下。

### 主配置 config/essentials.yml

::: details 展开完整默认配置，按需查找设置
```yaml
features:
  # ===== 传送类功能 =====
  back:
    enabled: true                    # 启用 /back 返回命令
  spawn:
    enabled: true                    # 启用 /spawn 出生点命令
  lobby:
    enabled: true                    # 启用 /lobby 主城命令
  recall:
    enabled: true                    # 启用 /recall 召回命令
  wild:
    enabled: true                    # 启用 /wild 随机传送
    max-range: 10000                 # 随机传送最大范围（单位：方块，100-100000）
    min-range: 100                   # 随机传送最小范围（单位：方块，10-10000）
    cooldown: 60                     # 冷却时间（单位：秒，0 为不冷却）

  # ===== 玩家状态功能 =====
  fly:
    enabled: true                    # 启用 /fly 飞行命令
  heal:
    enabled: true                    # 启用 /heal 和 /feed 命令
  speed:
    enabled: true                    # 启用 /speed 速度命令
    max-speed: 10                    # 最大速度倍数（1-10）
  gamemode:
    enabled: true                    # 启用 /gm 游戏模式命令
  hide:
    enabled: true                    # 启用 /hide 隐身命令

  # ===== 管理工具 =====
  invsee:
    enabled: true                    # 启用 /invsee /endersee /armorsee 查看命令
  whitelist:
    enabled: true                    # 启用 /wl 白名单命令

  # ===== 服务器自定义 =====
  motd:
    enabled: true                    # 启用 MOTD 自定义
  tab-bar:
    enabled: true                    # 启用 Tab 栏自定义

  # ===== 家系统 =====
  home:
    enabled: true                    # 启用 /home 系统
    default-max-homes: 3             # 默认最大家数量（1-100）
    teleport-warmup: 3               # 传送预热时间（单位：秒，0-60，0 为立即传送）
    cancel-on-move: true             # 移动超过 1 格时取消传送预热，对地标同样有效

  # ===== TPA 传送请求 =====
  tpa:
    enabled: true                    # 启用 /tpa 传送请求
    timeout: 30                      # 请求超时时间（单位：秒，5-300）
    cooldown: 10                     # 发送请求冷却时间（单位：秒，0-600）
    allow-cross-world: true          # 允许跨世界 TPA

  # ===== 地标系统 =====
  warp:
    enabled: true                    # 启用 /warp 地标系统
    teleport-warmup: 3               # 地标传送预热时间（单位：秒，0-60）

  # ===== 封禁系统 =====
  ban:
    enabled: true                    # 启用封禁系统；关闭后登录时也不检查封禁
    broadcast-ban: true              # 封禁时广播消息
    broadcast-unban: true            # 解封时广播消息

  # ===== 计分板 =====
  scoreboard:
    enabled: true                    # 启用计分板功能
    auto-enable: true                # 玩家进入时自动启用计分板
    update-interval: 1               # 更新间隔（单位：秒，1-60）
    title: "&6&l服务器信息"           # 计分板标题（支持 PlaceholderAPI，不能留空）
    lines:                           # 计分板内容行（支持 PlaceholderAPI）
      - "&7欢迎, &e%player_name%"
      - "&7"
      - "&6在线玩家: &f%online_players%/%max_players%"
      - "&6当前世界: &f%player_world%"
      - "&7"
      - "&6生命值: &c%player_health%"
      - "&6饥饿值: &a%player_food%"
      - "&6等级: &e%player_level%"
      - "&7"
      - "&ewww.example.com"

  # ===== 定时命令 =====
  scheduled-commands:
    enabled: false                   # 启用定时命令执行
    commands:                        # 格式: 间隔秒数:命令
      - "300:say Server is online!"
      - "600:say Reminder: follow server rules!"

  # ===== 箱子锁 =====
  chestlock:
    enabled: true                    # 启用箱子锁功能
    admin-bypass: true               # 直接打开或破坏其他玩家锁定的容器还需要 ultiessentials.lock.admin 权限

  # ===== 死亡惩罚 =====
  deathpunish:
    enabled: false                   # 启用死亡惩罚（默认关闭）
    money:
      enabled: false                 # 启用金币惩罚（需要 Vault 经济插件）
      percent: 10.0                  # 扣除余额的百分比（0-100）
      max: 1000.0                    # 最多扣除的金币（0-1000000，0 为无限制）
    item:
      enabled: false                 # 启用物品掉落惩罚
      drop-chance: 50.0              # 物品掉落概率（百分比，0-100）
      keep-other: true               # 保留未掉落的物品
      whitelist:                     # 不会掉落的物品类型，只在 keep-other 为 true 时有效
        - "DIAMOND_SWORD"
        - "DIAMOND_PICKAXE"
    exp:
      enabled: false                 # 减少死亡处掉落的经验
      percent: 20.0                  # 按玩家总经验的百分比减少掉落（0-100）
    command:
      enabled: false                 # 启用命令惩罚
      commands:                      # 死亡时执行的命令（{PLAYER} 或 %player% 替换为玩家名）
        - "say {PLAYER} 死亡了!"
    world-whitelist:                 # 不进行惩罚的世界
      - "world_creative"

  # ===== 头顶称号 =====
  nameprefix:
    enabled: false                   # 启用头顶称号（默认关闭）
    prefix-format: "&7[&e%vault_prefix%&7] "  # 前缀格式（支持 PlaceholderAPI）
    suffix-format: ""                # 后缀格式（支持 PlaceholderAPI）
    update-interval: 5               # 更新间隔（单位：秒，1-60）

  data-repair:
    enabled: true                    # JSON 旧记录启动修复；SQLite 不受此开关控制

  # ===== 命令别名 =====
  commandalias:
    enabled: true                    # 启用命令别名
    aliases:                         # 别名映射（别名: 原命令）
      day: "time set day"
      night: "time set night"
```
:::

### 出生点配置 config/spawn.yml

```yaml
spawn:
  location:
    world: ""                        # 出生点世界名称；留空时由服务器决定
    x: 0.0                          # X 坐标
    y: 64.0                         # Y 坐标
    z: 0.0                          # Z 坐标
    yaw: 0.0                        # 水平朝向
    pitch: 0.0                      # 垂直朝向
  teleport-on-first-join: true       # 首次加入时传送到出生点
  teleport-on-respawn: true          # 重生时传送到出生点
```

新安装时 `world` 为空，玩家进服和重生的位置由服务器决定，床和重生锚可以正常使用。用 `/setspawn` 设置出生点以后，只要 `teleport-on-respawn` 是 `true`，玩家死亡后都会回到出生点，而不是自己的床。想保留床的作用，请把它设为 `false`。

从旧版本升级时，原有的值保持不变。旧文件里的 `world: "world"` 就是设置了出生点。

### 主城配置 config/lobby.yml

```yaml
lobby:
  location:
    world: "world"                   # 主城世界名称
    x: 0.0                          # X 坐标
    y: 64.0                         # Y 坐标
    z: 0.0                          # Z 坐标
    yaw: 0.0                        # 水平朝向
    pitch: 0.0                      # 垂直朝向
```

### MOTD 配置 config/motd.yml

```yaml
motd:
  line1: "&6Welcome to our server!"  # MOTD 第一行（支持颜色代码）
  line2: "&7Powered by UltiTools"    # MOTD 第二行
  max-players: -1                    # 显示的最大玩家数（-1 使用服务器默认值）
```

MOTD 不支持变量，`%online_players%` 这类写法会原样显示。

### Tab 栏配置 config/tabbar.yml

```yaml
tabbar:
  header: "&6=== 服务器名称 ==="      # Tab 栏头部（支持颜色代码）
  footer: "&7在线: &e%online%&7/&e%max%"  # Tab 栏底部（支持 %online% 和 %max% 变量）
```

玩家加入或退出时，所有在线玩家的 Tab 栏页眉和页脚都会刷新人数。若由其他插件管理页眉或页脚，请将 `features.tab-bar.enabled` 设为 `false`，以免进出服时覆盖其内容。

### 取值范围

::: warning 超出范围的后果
启动时，只要有一个值超出上面注释里的范围，或计分板标题留空，整个模块都不会加载，控制台会指出是哪个键。重载时，只要有一个这样的值，这次重载就会失败：同一文件里的其他修改也不生效，自定义文字、定时命令、计分板和头顶称号都不会刷新，模块继续使用原来的设置。改正后再重载一次。`features.wild.cooldown` 是例外，见[重载与运行行为](#重载与运行行为)。
:::

`features.wild.min-range` 必须小于 `max-range`。写反时模块仍会加载，但 `/wild` 会提示“随机传送范围配置无效”。

### 重载与运行行为

`/ul reload UltiEssentials` 重新读取配置、刷新语言并分别重启定时命令、计分板、头顶称号。一个失败不阻止另外两个，回复会说明部分重载并点名原因。定时命令间隔从重载重新计时，频繁重载会推迟它。重载后，下次有人加入或退出时，所有在线玩家都能看到新的 Tab 栏内容。修改框架的 `language` 后用完整 `/ul reload` 或重启，而非只重载模块。

`features.wild.cooldown` 默认 60 秒，范围 0-2147483647，0 不冷却；负数在启动时拒绝模块，重载时保留运行值并警告，其余重载继续。已开始的冷却保持原结束时间。`/wild` 异步加载候选区块，完成后安全检查与传送在主线程进行，提示高度是玩家脚的位置；离线或卸载后不会补传送。

`/back` 只记录本模块的 `/home`、`/warp`、`/spawn`、`/lobby`、`/wild`、`/recall`、接受的传送请求及 `/back`；不记录原版 `/tp` 或其他插件传送，退出即清除。

`features.ban.broadcast-ban: false` 将封禁原因只发给执行者，`broadcast-unban: false` 仍给执行者确认但不广播。

::: danger 关闭封禁检查会让已封禁玩家进服
`features.ban.enabled: false` 不只停用封禁命令，登录时也不再检查封禁，已封禁的玩家可以进服；`/banlist`、`/unban`、`/unbanip` 仍可使用。
:::

`features.ban.enabled: true` 时，玩家进服前要先查到玩家和 IP 的封禁记录。查询失败时（例如运行期间数据库中断），谁都进不来，没有被封禁的玩家也一样。玩家看到“服务器暂时无法完成登录，请过几分钟再试。”，控制台为每次被拒绝的登录记录一行原因。数据库在查询途中停止响应时，玩家可能要等约 30 秒，看到的是服务器自己的超时提示。数据库恢复后玩家重新连接即可，不用重启服务器。

`features.recall.enabled` 默认为 `true`，设为 `false` 可关闭 `/recall`。传送请求任一方离线即无提示地清除，之后 `/tpaccept`、`/tpdeny` 报告无待处理请求。

隐身对后加入者也生效，不能看见隐身者的人无法用传送请求或封禁补全发现他们，已隐身者即使关闭功能也能解除隐身。

`/setspawn`、`/setlobby` 只写所属 location 下的六个坐标项，其他行包括手改内容不变；写入被拒绝会提示未保存、记录原因并恢复命令前的运行坐标。

移动家、删除地标、解封或拆锁失败会如实提示，不要把失败当作已删除；大箱子两半共同检查锁，解锁要么全部成功，要么仍保持锁定。

命令别名只对玩家输入的命令有效，控制台和定时命令要写原命令。

侧边栏让先显示的插件保留位置；其他侧边栏关闭后才显示本模块侧边栏，`/scoreboard on` 会提示位置被占用，`off` 不移除别人的板。进服立刻 `off` 会保持到退出或 `on`。重载时若功能保持开启，个人显示选择不变；关功能会移除，重新开启按 auto-enable 对在线玩家应用。

开启侧边栏时仍能看到主计分板队伍前缀；本模块逐次更新而非重建，40 字符后才不同的两行也不会互相覆盖。它使用的私有计分板不供其他插件写入；自己的目标、位置或行被改动会恢复。单个玩家刷新异常只影响该玩家，每次刷新重试且不刷屏。

内置变量先替换，再由可选 PlaceholderAPI 替换第三方变量；未安装它不影响 `%online_players%` 等内置变量。

### 内置文字与语言

计分板、MOTD、Tab 栏、定时命令和死亡命令的默认值是内置文字。新文件里，MOTD 和定时命令是英文，其余是中文，与服务器语言无关。

- 没有改过的内置文字会在显示时翻译，配置文件的内容不会被改写。计分板和 Tab 栏按每位玩家的语言显示；MOTD、定时命令和死亡命令使用框架的 `fallback-language`。
- 想换成自己的文字，直接修改配置文件。改过的文字对所有玩家都一样。
- 空的计分板内容行列表、空的 Tab 头尾会保持为空。
- 五个配置文件中 79 个设置上方的自带注释跟随服务器语言，你手写的注释和配置值保持不变。

命令回复、踢出界面等其他消息不在这些配置文件里。要修改它们，创建 `plugins/UltiTools/pluginConfig/UltiEssentials/messages/zh.yml`，只写要改的条目，例如：

```yaml
essentials.spawn.success: "<green>已回到出生点"
```

保存后执行 `/ul reload UltiEssentials`。通用做法见[自定义语言与国际化](/guide/essentials/language)。UltiTools 7.x 不再读取 `lang/` 文件夹；也不要再设置 `language: zh-myserver`，它只会让所有玩家固定看到中文。

### 卸载

`/upm uninstall UltiEssentials` 在**下次重启时**才生效，重启前模块照常运行。重启前想撤销，执行 `/upm revoke UltiEssentials`。

关服时模块会解除隐身、停止定时命令并清理侧边栏和头顶称号。`up_` 开头的队伍会清空成员，但队伍本身可能保留，可用原版 `team remove` 删除。

## 常见问题

**Q: 安装后不生效怎么办？**

A: 请确认以下几点：(1) UltiTools-API 为 7.15.0 或更高版本；(2) JAR 文件放在 `plugins/UltiTools/plugins/` 目录下，不是 `plugins/` 目录下；(3) 重启了服务器（不是 `/ul reload`，新模块需要完整重启）。查看服务器控制台是否有“UltiEssentials 已启用！”，控制台语言为英文时是 `UltiEssentials enabled!`。

**Q: 改了配置文件没效果？**

A: 修改 `config/essentials.yml` 等配置文件后，执行 `/ul reload` 即可热加载。部分功能（如定时命令）重载后自动重新注册。重载后，下次有人加入或退出时，所有在线玩家都能看到新的 Tab 栏内容。如果回复重载失败，按提示改正不合法的值后再重载。如果仍然不生效，请完整重启服务器。

**Q: 权限怎么设置？**

A: UltiEssentials 使用标准的 Bukkit 权限系统，推荐配合 LuckPerms 使用。例如给所有玩家 TPA 权限：`/lp group default permission set ultiessentials.tpa true`。管理员命令默认需要 OP，也可通过权限插件精确分配。

**Q: `/back` 命令提示"没有可返回的位置"？**

A: `/back` 只记录本模块发起的传送（如 `/spawn`、`/home` 等），不会记录因死亡、传送门等方式产生的位置变化。此外，玩家退出游戏后位置记录会被清除。

**Q: TPA 请求一直超时怎么办？**

A: 默认超时时间为 30 秒，可以在 `features.tpa.timeout` 中调大。同时确认目标玩家有 `ultiessentials.tpaccept` 权限来接受请求。

**Q: 计分板和 PlaceholderAPI 变量不显示？**

A: `%online_players%` 等内置变量无需 PlaceholderAPI；其他扩展变量需要安装 PlaceholderAPI 及对应扩展。两者同时使用时先替换内置变量，再交给 PlaceholderAPI。

**Q: 定时命令不执行？**

A: 确认 `features.scheduled-commands.enabled` 设为 `true`。命令格式为 `间隔秒数:命令`，冒号前是数字，冒号后是控制台命令（不需要加 `/`）。查看控制台日志是否有“已安排定时命令”，控制台语言为英文时是 `Scheduled command`。

## 从旧版本升级

旧的家和传送点列表翻译不影响新对话框。请改用 `essentials.destinations.*`。详见[翻译变更](https://github.com/UltiKits/UltiEssentials/blob/v5.0.0/CHANGELOG.md#500---2026-12-31)。

1. 停止服务器，备份 `plugins/UltiTools/pluginConfig/UltiEssentials/` 目录和数据（数据库或数据文件）。
   **首次启动可能自动修复旧数据，没有试运行模式。** 请先读本节末尾的修复说明。
2. 移走旧的 UltiTools 和 UltiEssentials JAR，放入新的 JAR。更旧的 UltiTools 会拒绝加载新版模块。
3. 如果使用 JSON 存储，检查家、地标、封禁和箱子锁的数据目录：文件名与记录不符的文件（例如手工复制的 `<id>-copy.json`）会让模块无法加载。备份后把它们移出目录。
4. 启动服务器。`/ul reload` 不能加载新的 JAR，必须完整重启。UltiTools 会在启动时自动补上缺少的设置。只有控制台警告无法写入时，才需要对照默认配置手动补上相应设置。不要用整份示例覆盖自己的配置。

### 升级到 4.0.1 或 4.0.2

- **数据库中断时谁都进不了服**（4.0.2 起，开启封禁功能时）：查不到封禁记录就先不让进，没有被封禁的玩家也一样。数据库恢复后玩家重新连接即可，见[重载与运行行为](#重载与运行行为)。
- **OP 的家不再限制为 100 个**：同时拥有 `ultiessentials.home.unlimited` 和数字上限的玩家，现在按不限数量处理。想限制这类玩家，请收回 `ultiessentials.home.unlimited`；对 OP 则在权限插件里把它设为 `false`。
- **改过家的提示文字时**：在 `messages/` 目录的文件里，把 `essentials.homes.layout` 中的 `<max:'0'>` 改成 `<max>`，把 `essentials.home.count` 中的 `<maximum:'0'>` 改成 `<maximum>`，再执行 `/ul reload UltiEssentials`。不改的话玩家看到的文字仍然正确，但控制台会警告 `Invalid format for ultiessentials:essentials.homes.layout`。

### 升级到 4.0.0

- `/fly`、`/heal`、`/feed`、`/gm`、`/invsee`、`/endersee`、`/armorsee`、`/tpa`、`/tpahere` 必须填写在线玩家的完整名字（不分大小写）。请修改使用简写的脚本和菜单。
- `/ban` 和 `/tempban` 拒绝从未进过本服的玩家，不能再预先封禁某个名字。
- `/tempban` 的时长每一段都要带单位，`1h30` 这样的写法会被拒绝。
- 已有的 `config/spawn.yml` 保持原样。只有新安装才默认不指定出生点世界，见[出生点配置](#出生点配置-config-spawn-yml)。
- 同时安装 UltiMail 时，请使用 UltiMail 4.0.0 或更高版本，旧版也会占用 `/recall`。

### 从 2.0.0 或更早的版本升级

- UltiTools 7.x 不再读取 `lang/` 文件夹。改过的文字需要手工搬到 `plugins/UltiTools/pluginConfig/UltiEssentials/messages/<语言>.yml`，旧文字与新键名的对照见[迁移说明](https://github.com/UltiKits/UltiEssentials/blob/v5.1.1/docs/migration-6x-to-7x.md)。
- `/recall` 自 3.0.0 起可用，`features.recall.enabled` 默认为 `true`。不想开放时设为 `false`。
- 旧定时命令里的 `broadcast` 会原样执行。没有提供该命令的插件时，请改用 `say`。

### 从 1.0.0 升级

给需要控制他人飞行的管理员单独授予 `ultiessentials.fly.other`，自己的 `ultiessentials.fly` 不再授予这项能力。请使用 `/warp`、`/unban`、`/lock`、`/unlock`、`/scoreboard`：旧别名 `/w`、`/pardon`、`/l`、`/ul`、`/sb` 已删除，分别避免抢占原版私聊、原版解封、UltiLogin 登录、框架管理、UltiSideBar 侧边栏。`/ban`、`/banlist`、`/scoreboard` 则有意接管同名原版命令；原版用 `minecraft:ban`、`minecraft:banlist`、`minecraft:scoreboard`。

旧文件若含 `features.commandalias.aliases` 下的 `gmc`、`gms`、`gma`、`gmsp`，它们仍会把命令转发到原版 `/gamemode`，不受本模块的 `ultiessentials.gamemode.self` 控制。要使用模块快捷命令，逐行删掉这四条后执行 `/ul reload UltiEssentials`；已有配置不会自动删改。新的默认别名表只有 `day` 与 `night`。

启动会修复旧版缺少主键的家、地标、封禁和锁记录，让删除、移动家、解封和拆锁真正写入。JSON 存储可在首次启动前设置 `features.data-repair.enabled: false` 暂缓本模块修复，备份完成后再开启并重启；SQLite 由框架打开表时修复，不受此开关控制，MySQL 不会存有这种记录。没有试运行模式。检查逐类型汇总与逐条警告：无法安全修复的记录原样保留，仍可读但删除或更新可能继续失败；按警告定位，备份后由管理员处理。某次写入失败会使该类型全部保持原样，下次启动重试。

## 更新日志

完整记录见 [GitHub 发布页](https://github.com/UltiKits/UltiEssentials/releases)。

### v5.1.1 (2027-01-01)

玩家加入或退出时，所有在线玩家的 Tab 栏页眉和页脚都会刷新人数。若由其他插件管理页眉或页脚，请将 `features.tab-bar.enabled` 设为 `false`，以免进出服时覆盖其内容。自定义颜色、`%online%` 和 `%max%` 仍然有效。需要 UltiTools-API 7.15.0 或更高版本。详见[完整更新说明](https://github.com/UltiKits/UltiEssentials/blob/v5.1.1/CHANGELOG.md#511---2027-01-01)。

### v5.1.0 (2027-01-01)

`/armorsee` 的只读面板标明五个装备位置，空位显示「无」。悬停可查看详情。对话框打不开时改用只读箱子。需要 UltiTools-API 7.15.0 或更高版本。详见[完整更新说明](https://github.com/UltiKits/UltiEssentials/blob/v5.1.0/CHANGELOG.md#510---2027-01-01)。

### v5.0.0 (2026-12-31)

需要 UltiTools-API 7.15.0 或更高版本。`/homes` 和 `/warps` 每页显示最多 8 个目的地，点选即可传送。详见[完整更新说明](https://github.com/UltiKits/UltiEssentials/blob/v5.0.0/CHANGELOG.md#500---2026-12-31)。

### v4.0.2 (2026-12-25)

- 开启封禁功能时，封禁记录查不到就拒绝登录，并提示玩家过几分钟再试。数据库中断期间，没有被封禁的玩家也进不来，见[重载与运行行为](#重载与运行行为)。

完整说明见 [4.0.2 发布页](https://github.com/UltiKits/UltiEssentials/releases/tag/v4.0.2)。

### v4.0.1 (2026-12-25)

- 死亡惩罚提示只写实际扣掉的金币和经验，什么都没扣时不发提示。惩罚本身没有变化。
- `ultiessentials.home.unlimited` 优先于数字上限。OP 的家不再限制为 100 个。
- 家的数量不限时，`/homes` 和 `/sethome` 显示“无限”，不再显示 `2147483647`。

完整说明见 [4.0.1 发布页](https://github.com/UltiKits/UltiEssentials/releases/tag/v4.0.1)。

### v4.0.0 (2026-12-23)

- 需要 UltiTools 7.8.0 或更高版本。请先升级 UltiTools，再更换模块 JAR。
- 使用 JSON 存储时，数据目录中文件名与记录不符的文件会让模块无法加载，处理办法见[从旧版本升级](#从旧版本升级)。
- `/fly`、`/heal`、`/feed`、`/gm`、`/invsee`、`/endersee`、`/armorsee`、`/tpa`、`/tpahere` 需要在线玩家的完整名字。
- `/ban` 和 `/tempban` 拒绝从未进过本服的玩家。
- `/tempban` 拒绝缺少单位（如 `1h30`）或过大的时长。
- 封禁原因可以写多个词，不用加引号。
- `/unban` 不再区分名字大小写。
- 新安装默认不指定出生点世界，床和重生锚可以正常使用。已有的 `config/spawn.yml` 不变。
- `/wild` 不再把玩家送到世界边界外或下界顶层上方。
- 被其他插件取消的传送提示失败，不再提示成功；传送请求会保留，过期前可以再次接受。
- `/tpaccept` 会再次检查是否允许跨世界传送。
- 在 `/home` 或 `/warp` 倒计时中死亡会结束倒计时。
- Tab 补全会给出可见的玩家、游戏模式和自己的家，含空格的地标点名会加上引号。
- 头顶称号：两名玩家不会再共用同一个称号，重载或队伍被重建后称号保持正确。
- 缺少某项操作的权限时（例如 `/fly <玩家>`），回复会指出缺少哪个权限。

### v3.0.0 (2026-12-06)

- 需要 Paper 26.3、Java 25 和 UltiTools 7.1.0 或更高版本。如果使用 PlaceholderAPI，需要 2.12.3 或更高版本。
- 新增 `/recall <玩家>`，把在线玩家召到自己身边，由 `features.recall.enabled` 控制，默认开启。
- 新增 `/banip <IP> [原因]` 和 `/unbanip <IP>`。
- 不再读取 `lang/`。改过的文字需要手工搬到 `messages/<语言>.yml`。
- 内置文字在显示时翻译，不再改写配置文件。
- `/upm uninstall UltiEssentials` 改为下次重启时生效，重启前模块照常运行。
- `/armorsee` 的装备窗口改为只读，`/invsee` 和 `/endersee` 仍可修改物品。
- 死亡惩罚的 `keep-other: true` 生效时，没有掉落的物品和白名单物品会随玩家重生。
- 其他插件取消破坏时，箱子锁保留；只破坏大箱子的一半时，只移除那一半的锁。
- 在 `/home` 或 `/warp` 倒计时中下线会取消传送，重新进服后可以立即再次传送。
- `/unban` 只补全当前被封禁的玩家。

### v2.0.0 (2026-10-21)

以下内容描述 2.0.0 发布时的行为，其中涉及 `lang/`、内置文字改写和立即卸载的部分只适用于 UltiTools 6.x。

#### 变更

- `plugin.yml` 现在声明 `identify-string: ultiessentials`，即本模块在 UltiCloud 模块目录中的条目键。框架的更新检查和
  `/upm update` 会跳过未声明该键的模块，因此本模块现在会参与两者：带有同一键的更高发布版本会在启动时提示，
  并可用 `/upm update` 安装（UltiKits/UltiTools-Reborn#474）。README 中的 UltiTools-API 徽章和安装步骤现在写明
  UltiTools 6.3.0 或更高版本，与本模块已声明的 `api-version: 630` 一致（更早的框架会拒绝加载并给出 UltiTools 版本过旧的警告）。

#### 修复

- `/setspawn` 和 `/setlobby` 现在只写它们设置的六个坐标项（`spawn.location` 或 `lobby.location` 下的 `world`、`x`、`y`、`z`、
  `yaw`、`pitch`），不写其他内容；`config/spawn.yml` 或 `config/lobby.yml` 的其他每一行（包括服务器运行期间的手动修改）都逐字节
  保持不变。手动改过的坐标项会按命令的要求被替换。此前命令保存整个配置：手动改过的坐标项不会被写入，聊天却说已设置；
  框架拒绝的写入也被报告为成功。现在被拒绝的写入会回复「出生点未保存：&lt;原因&gt;。……」（或「主城未保存：……」），文件不变，
  运行中的坐标恢复为命令执行前的值，原因记录在服务器日志中；其他写入失败照旧回复，并同样撤回（UltiKits/UltiEssentials#72）。

- `/ul reload UltiEssentials` 在三个后台服务（定时命令、计分板、头顶称号）中有服务未能重启时，不再回复模块已重载：回复会说明
  这是一次部分重载，并指出是哪个服务、原因是什么；框架记录的也是部分重载警告而不是成功日志。其他服务仍会重启
  （UltiKits/UltiEssentials#66）。

- 本模块五个配置文件（`config/essentials.yml`、`config/lobby.yml`、`config/motd.yml`、`config/spawn.yml`、`config/tabbar.yml`）
  中 78 个配置项上方的注释现在取自模块的语言文件：`language: en` 的服务器全新安装时写入英文注释（此前所有语言下都是中文）。
  已有文件中这些配置项的注释会在下次启动时切换为服务器语言；配置值不变。只有本模块写入的注释会被切换——任一语言的语言文件文本，或 v1.0.0 在
  `features.wild.cooldown` 上方写入的较短注释（UltiKits/UltiEssentials#73）；你手写的注释逐字节保留
  （UltiKits/UltiEssentials#67）。

- 在 UltiTools-API 6.3.0 上使用 JSON 存储（`datasource.type: json`）时，启动修复重新能为 #34 修复之前写入的记录补上主键。
  6.3.0 读取记录时返回副本，修复因此什么都没写入、每次启动都记录一条错误，`/delhome`、`/delwarp`、`/unban` 以及主人拆除上锁
  容器对这些记录仍然无效。若某条记录的主键写入失败，该类型的所有记录保持原样，下次启动重试（UltiKits/UltiEssentials#69）。

- 本模块可在 UltiTools-API 6.3.0 上加载。6.3.0 删除了「已删除配置项」警告所读取的配置对象，本模块因此无法加载；现在改为
  向框架询问 `config/essentials.yml` 中是否仍有某个已删除的键，启动时和每次 `/ul reload` 时的警告与之前完全一致（值为空的
  键同样会报告），文件中没有时不报。框架无法读取或解析的文件只会出现框架自己的 `Cannot load` 日志，不再报已删除配置项
  （UltiKits/UltiEssentials#68）。

- `/back` 现在只会返回由本模块自己的命令发起的传送（`/home`、`/warp`、`/spawn`、`/lobby`、`/wild`、被接受的 `/tpa` 或
  `/tpahere`，以及 `/back` 本身）。其它插件的传送或原版 `/tp` 不再为 `/back` 记录返回点，因此重新进服后被其它来源传送
  也不会再让 `/back` 生效。连续两次 `/back` 仍会回到第一次 `/back` 出发的位置（UltiKits/UltiEssentials#39）。

- `/wild` 成功提示现在报告玩家落脚的高度（脚所在的位置）；此前报告的是下方一格的地面方块高度（UltiKits/UltiEssentials#33）。

- `/wild` 寻找落点时不再卡住服务器：每个候选区块都异步加载（新区块异步生成），加载完成后再在主线程做安全检查并传送；
  期间下线的玩家不会被传送；模块卸载时仍在等待区块的搜索不会再执行任何操作（UltiKits/UltiEssentials#24）。

- 隐身玩家不再能通过 `/tpa`、`/tpahere`（无权看见隐身玩家的发送者会被告知对方不在线，请求也不会送达）或 `/ban`、
  `/tempban` 的补全被发现；隐身玩家也总能解除隐身：`features.hide.enabled: false` 现在只拒绝新的隐身
  （UltiKits/UltiEssentials#56）。

- 卸载本模块（`/upm uninstall UltiEssentials`）现在还会取消待处理的 `/tpa`、`/tpahere` 请求的过期任务，双方不会再收到
  已卸载模块发出的过期提示；在卸载前一秒内加入的玩家也不会在卸载后被放上侧边栏或加入名字前缀队伍
  （UltiKits/UltiEssentials#51）。

- 装有 PlaceholderAPI 时，计分板现在会把内置变量（`%online_players%`、`%max_players%`、`%player_food%` 等）显示为数值，
  不再原样显示：计分板与名字前缀先填入本模块自己的变量，再交给 PlaceholderAPI（UltiKits/UltiEssentials#59）。

- 刚进服就执行的 `/scoreboard off` 现在会生效：侧边栏不会再被延迟的自动开启在片刻后重新显示，重载开启计分板功能时也不会。该选择持续到玩家退出或执行
  `/scoreboard on` 为止（UltiKits/UltiEssentials#45）。

- 侧边栏不再顶替其它插件的侧边栏（例如 UltiSideBar 的）：玩家先看到哪个侧边栏就保留哪个，另一个关闭后本侧边栏才显示。
  `/scoreboard on` 与 `/scoreboard` 在另一个计分板占用该位置时会如实说明，`/scoreboard off` 也不再移除其它插件的侧边栏。
  UltiSideBar 的侧边栏同时开启时，启动后控制台会有一行提示（UltiKits/UltiEssentials#40）。

- 本模块的侧边栏开启时，名字前缀（`features.nameprefix`）和主计分板上的其它队伍（原版 `/team` 队伍、其它插件的队伍）
  现在都会显示：侧边栏自己的计分板会带上服务器主计分板的队伍，并在每次刷新时跟随其变化；此前开着侧边栏的玩家
  看不到任何人的队伍前缀。与某个队伍成员名字完全相同的侧边栏行保持原样，不会带上该队伍的前缀（UltiKits/UltiEssentials#40）。

- 侧边栏不再每秒重建：每位玩家保留同一块侧边栏计分板并原地刷新，内容行只在变化时重写。若其他插件删除了侧边栏的目标、
  清空或占用了其显示位置、或重置了其内容行，下一次刷新会恢复它们；其他插件放在这块计分板上的内容（其队伍、目标和分数）
  不受影响（UltiKits/UltiEssentials#40）。

- 只在第 40 个字符之后才不同的两行计分板内容现在都会显示；此前第二行会顶替第一行（UltiKits/UltiEssentials#41）。

- `language: en` 现在对本模块的命令、封禁、踢出与控制台文本生效；此前大多数文本在任何语言下都显示中文
  （UltiKits/UltiEssentials#26）。162 条键在两份语言文件中都缺失的消息现在有中英文文本：所有命令的帮助与描述，
  家、地标点、传送请求、计分板、箱子锁与封禁命令的回复，以及传送预热与取消提示。原先写死为中文的文本现在进入语言文件：
  封禁玩家看到的踢出界面、封禁与临时封禁时长、封禁/临时封禁/解封广播、默认封禁原因与控制台操作者名称、
  `/warps` 中的权限标记、两种箱子锁拒绝提示以及死亡惩罚汇总。原先写死为英文的控制台日志现在也跟随 `language`：
  启动修复、重载与已删除设置的警告，定时命令、箱子锁、家、地标点、封禁、名称前缀与侧边栏的诊断信息。
  现有英文措辞保持不变，原先向英文玩家显示的中文句子除外。死亡惩罚汇总现在只在确有惩罚时发送（此前只要文本超过十个字符就发送）。传送预热提示为
  「&lt;n&gt; 秒后传送，请不要移动...」；此前显示原始键 `teleport_warmup`，取消时显示 `teleport_cancelled_moved`。

- 重载本模块（`/ul reload UltiEssentials`）现在会重新读取其配置文件并刷新语言文件，修改后的
  `features.speed.max-speed` 等配置无需重启即可生效。此前本模块的重载方法替换了框架的重载方法且只输出
  一行日志，这两步都不会执行。UltiTools 6.3.0 还会在此时报告 `@ConditionalOnConfig` 漂移并输出框架自身的
  模块重载日志（UltiKits/UltiEssentials#23）。

- `/ul reload UltiEssentials`（或 `/ul reload`）现在还会按重新读取的配置重启定时命令、计分板和头顶称号服务，
  因此修改 `features.scheduled-commands.enabled`、`features.scheduled-commands.commands`、
  `features.scoreboard.enabled`、`features.scoreboard.update-interval`、
  `features.nameprefix.enabled` 与 `features.nameprefix.update-interval` 后无需重启即可生效；通过
  `/ul reload UltiEssentials` 开启头顶称号后，称号现在会应用到在线玩家和之后加入的玩家（UltiKits/UltiEssentials#28）。
  与重启一样，重载会让每条定时命令的间隔重新开始计时。计分板在重载前后都保持开启时，每位在线玩家侧边栏的
  显示或隐藏状态保持不变，包括其通过 `/scoreboard` 做出的选择；关闭计分板的重载会移除所有侧边栏，开启计分板的
  重载会对已在线的玩家应用 `features.scoreboard.auto-enable`。三个服务中任一服务重载失败时会记录日志，另外两个
  服务仍会重载。

- 通过 `/scoreboard off` 或 `/scoreboard` 关闭侧边栏后，玩家现在会回到服务器的主计分板，头顶称号及主计分板上的
  其他队伍对该玩家变为可见。此前玩家会被分配一个空计分板，重新进入服务器前看不到这些内容
  （UltiKits/UltiEssentials#44）。

- 某位玩家的侧边栏或头顶称号无法刷新时（例如某个 PlaceholderAPI 扩展对该玩家抛出异常），不再会导致其他所有
  玩家的计分板和头顶称号停止刷新。该玩家会在每次更新时重试，失败只记录一次日志，直到该玩家刷新成功后再次失败
  才会重新记录。通过原版 `team remove` 命令删除的头顶称号队伍会在下次更新时重新创建（UltiKits/UltiEssentials#44）。

- 卸载本模块（`/upm uninstall UltiEssentials`）现在会由框架先注销命令、再注销监听器，本模块的命令会被
  真正移除，其监听器也不再触发。此前本模块的卸载方法替换了框架的卸载方法，因此执行
  `/upm uninstall UltiEssentials` 后，其命令和监听器都会保持生效，直到服务器重启（UltiKits/UltiEssentials#23）。

- `/upm uninstall UltiEssentials` 现在会停止本模块启动的全部重复后台任务：
  `features.scheduled-commands.commands` 中配置的条目不再向控制台派发命令，侧边栏刷新任务与头顶称号刷新
  任务都会停止，正在倒计时的预热传送会被取消而不是继续执行。拥有侧边栏的玩家会回到服务器的主计分板，本模块
  的头顶称号队伍会被清空成员，卸载后不会残留侧边栏或称号；已清空的 `up_` 队伍本身仍注册在主计分板上，可用
  原版 `team remove` 命令删除。此前这些任务都会继续对已卸载的模块运行，直到服务器重启，而卸载却报告成功。
  预热传送被取消的玩家会留在原地且不会收到提示。待处理传送请求的过期任务会被取消；入服时延迟添加侧边栏和
  头顶称号的任务在卸载后不再执行任何操作（UltiKits/UltiEssentials#51）。若其中
  某个服务停止失败或根本无法找到，其余服务仍会停止，并且卸载会如实报告该失败，而不是报告卸载干净
  （UltiKits/UltiEssentials#43）。

- `/ul reload UltiEssentials` 现在会在控制台以警告形式指出重载时找不到的服务——此前它只重载能找到的服务
  并一律报告成功，因此仍按旧配置运行的功能与已重载的功能在日志上无法区分。其余服务仍会正常重载
  （UltiKits/UltiEssentials#43）。

- `/delhome <名称>`、`/delwarp <名称>`、`/unban <玩家>`、`/unlock`、对已存在的家再次执行
  `/sethome <名称>`，以及破坏自己上锁的容器，现在都会真正改变已保存的数据。本模块写入的每条记录——家、地标点、
  封禁和容器锁——此前保存时主键为空，之后的删除或更新语句匹配不到任何行，已保存的记录原样保留：被删除的家仍会
  出现在 `/homes` 中，被解封的玩家登录时仍会被本模块自己的封禁提示拒绝，被破坏容器的锁会在重启后回来，移动已存在
  的家仍保留旧坐标。从本版本起写入的记录都带有该主键，更早版本写入的记录会在启动时修复一次
  （UltiKits/UltiEssentials#34、UltiKits/UltiEssentials#35、UltiKits/UltiEssentials#37）。

- `/fly <玩家>` 现在需要 `ultiessentials.fly.other` 权限，与玩家切换自己飞行所用的 `ultiessentials.fly`
  分开。此前两者共用同一个权限节点，因此只要服务器给普通玩家开放了自己飞行的权限，他们同时也能为任何在线玩家
  开启或关闭飞行，包括在其飞行途中将其关闭。请为应保留该能力的人授予 `ultiessentials.fly.other`——这与
  `/heal <玩家>`、`/gm <模式> <玩家>` 现有的做法一致（UltiKits/UltiEssentials#25）。

- 启动时，本模块现在会修复上一条所述在修复之前写入的记录，为每条记录补上保存时缺失的主键。它会为写入过记录的每类记录各输出一行日志并给出汇总，因此出现该行就说明确实写入了数据；
  被跳过的记录改为以警告形式逐条报告并说明原因。
  修复只进行一次：已修复的记录在之后的启动中不会再被处理。无法安全修复的记录会原样保留，并以警告形式报告——
  出现在记录自身没有标识、两条记录共用同一标识，或记录已带有与其标识不一致的主键时。此类记录仍可正常读取，
  但删除或更新仍会失败，警告中会指出该记录，便于手动重建（UltiKits/UltiEssentials#34）。

- `config/essentials.yml` 新增配置项 `features.data-repair.enabled`，默认 `true`：控制本模块是否对 JSON 存储执行上述启动修复。
  设为 `false` 会让这些 JSON 记录保持原样——在数据迁移进行中或尚未备份时很有用。日志会指明该配置项，
  这些未修复 JSON 记录的删除与更新在重新开启前仍会失败。使用 SQLite 时，UltiTools-API 6.3.0 会在打开数据表时
  修复缺失的主键，与此设置无关；MySQL 不会存在这类记录。本项没有“试运行”模式（UltiKits/UltiEssentials#34）。

- 删除、解封或解锁未能改变已保存的数据时，现在会明确说明，而不再报告该记录不存在。`/delhome`、`/delwarp`、
  `/unban` 此前会把"记录仍然存在"与"记录从未存在"报告为同一种结果，导致管理员在 `/homes` 或 `/banlist`
  仍列出该记录时就不再排查。现在三者各有专门的提示，与 `/unlock` 原有的做法一致。对已存在的家再次执行
  `/sethome <名称>` 会在之后核对已保存的坐标，若新位置未写入存储则报告失败，而不再确认一次仍会把玩家传送到
  旧位置的"移动"。解锁大箱子时，只有两半的记录都被移除才报告成功；任一半的记录仍然存在即报告失败并保持上锁
  （UltiKits/UltiEssentials#34、UltiKits/UltiEssentials#35、UltiKits/UltiEssentials#37）。

- 大箱子的锁现在从任意一侧都会生效，解锁则是要么两边都解、要么都不解。由于大箱子的两半共用一个容器，任一半上的
  锁定记录现在都会拒绝他人点击任意一块——此前检查只看被点击的那一块，因此两半记录不一致的容器可以从没有记录的
  一侧打开。解锁时会把保护该容器的所有记录放在同一个事务中一起移除：只要有一条无法移除，就一条都不移除，容器
  继续显示为已锁定，并报告失败，而不会留下解锁了一半的容器（UltiKits/UltiEssentials#37）。

- `config/essentials.yml` 中的 `features.ban.broadcast-ban` 与 `features.ban.broadcast-unban` 现在会生效。此前
  `/ban`、`/tempban` 与 `/unban` 无论这两项如何设置，都会把每次成功的封禁或解封广播给全服。两项默认均为 `true`，
  与这些命令一直以来的行为相同，因此除非其中一项为 `false`，否则没有任何变化——若你的文件中已将其中一项设为
  `false`，从本版本起即会生效。设置
  `features.ban.broadcast-ban: false` 后，封禁通知及原因改为只发送给执行者，而不再发给所有人——该通知是执行者
  唯一的确认信息，因此是改发而不是丢弃——服务器其他人不再看到它。无论如何设置，
  `/banlist` 都会列出该封禁。设置 `features.ban.broadcast-unban: false` 后，执行者仍会收到一直以来的解封确认，
  且不再进行任何广播（UltiKits/UltiEssentials#27）。

- 待处理的 `/tpa` 或 `/tpahere` 请求现在会在其发送者或目标离开服务器时立即清除。此前该请求会一直保留到
  `features.tpa.timeout`（默认 30 秒）结束，在此期间其目标会以"已有待处理请求"为由拒绝其他所有玩家的请求。
  清除时不会向仍在线的一方发送消息：此前超时结束时他们会收到"请求已超时"的提示，而在发送者离开后执行
  `/tpaccept` 的目标会被告知发送者已离线；现在请求直接消失，因此 `/tpaccept` 与 `/tpdeny` 会报告没有待处理的
  请求（UltiKits/UltiEssentials#30）。

- 使用 `/hide` 隐身的玩家现在对其隐身之后才加入的玩家同样保持隐身。此前 `/hide` 只对当时在线的玩家生效，之后
  加入的任何人都能看见隐身者。持有 `ultiessentials.hide.see` 的加入者仍能看见隐身玩家，与 `/hide` 执行时已在线
  的玩家一致（UltiKits/UltiEssentials#32）。

- `/upm uninstall UltiEssentials` 现在会让所有使用 `/hide` 隐身的玩家对所有人重新可见，并清空隐身状态。此前隐身
  效果会在模块卸载后继续存在——这些隐藏记录属于仍处于启用状态的 UltiTools 本身——因此隐身玩家仍对其隐身时在线的
  玩家不可见，却对之后加入的玩家可见，并且由于 `/hide` 已随模块一起卸载，只能重新登录才能解除隐身。隐身玩家不会
  收到提示（UltiKits/UltiEssentials#32）。

- `config/essentials.yml` 中的 `features.wild.cooldown` 现在决定 `/wild` 的冷却时间（秒）。此前冷却时间固定为
  60 秒，该配置项从未被读取。默认值仍为 `60`，现有配置文件中除非你改过，本来就是这个值——改过的值从本版本起生效。
  `0` 表示不冷却。`/ul reload UltiEssentials` 会让新值作用于下一次 `/wild`；已经开始的冷却保持其原有的结束时间，
  新值为 `0` 时也是如此。负数会在启动时阻止模块加载，错误信息会指明该配置项和数值。在
  `/ul reload UltiEssentials` 时负数不会生效：控制台会输出一条指明该配置项的警告，`/wild` 继续使用原来的冷却时间，
  重载的其余部分——文件中的其他设置、各服务的重启——照常完成。该设置原先声明了 3600 秒的上限，该上限已取消，
  最大可接受 2147483647 秒（UltiKits/UltiEssentials#27，依赖 UltiKits/UltiTools-Reborn#531）。

#### 变更

- `/ban`、`/banlist`、`/scoreboard` 有意接管同名原版命令，现已写入文档；原版命令仍可用 `minecraft:ban`、
  `minecraft:banlist`、`minecraft:scoreboard` 调用（UltiKits/UltiEssentials#61）。

- 变更：`config/essentials.yml`（计分板标题与内容、定时命令文字、死亡惩罚命令文字）、`config/tabbar.yml`
  （Tab 栏头尾）与 `config/motd.yml`（两行 MOTD）中的消息与标题设置在模块启动时按服务器语言写入，文件内容即模块显示的内容。
  仍为内置文本（任一语言的内置文本，或旧版本的出厂默认值）的设置会跟随 `language`：模块启动或执行 `/ul reload` 后改写为
  当前语言的文本。你改过的设置保持不变。若想保留内置文本又不让它跟随语言，请至少改动一个字符。改动已解压的语言文件
  不影响这些设置，请直接在配置文件中修改。空的计分板标题会在
  启动时被拒绝，与历来发布的每个版本一致（`@NotEmpty`）；空的 `features.scoreboard.lines`、`tabbar.header` 或
  `tabbar.footer` 保持为空且不显示任何内容，与历来发布的每个版本一致。

- 语言键已改为带点的 ASCII 键（例如 `essentials.home.set`）：包括所有中文句子形式的键，以及仍在使用的旧 ASCII 键 `teleport_success`。本模块的官方语言文件
  （`plugins/UltiTools/pluginConfig/UltiEssentials/` 下的 `lang/en.json` 和 `lang/zh.json`）归 UltiTools 所有：自 UltiTools-API 6.3.0 起，
  被修改过的官方文件会在每次启动时恢复为自带内容，修改过的副本作为备份保留并在服务器日志中注明，因此在其中所做的修改不会保留。
  要自定义消息，请把官方文件复制为以语言代码加连字符开头、只含 ASCII 字母、数字、`_` 和 `-` 的新名称
  （`zh.json` → `zh-myserver.json`），按新键修改副本，然后在 `plugins/UltiTools/config.yml` 中设置 `language: zh-myserver`
  （框架和所有模块共用这一个设置）。副本中没有的消息取自名称开头对应的官方文件（此处为 `zh`），没有该名称文件的模块使用其官方 `zh`。从未改过语言文件的服务器无需任何操作。

- 本模块 `plugin.yml` 的 `api-version` 从已发布 v1.0.0 的 `620` 升至 `630`，因此只能在 UltiTools 6.3.0 及以上版本加载。其 `/wild` 冷却使用了
  6.3.0 新增的框架功能；在旧版 UltiTools 上它会在没有任何冷却的情况下静默加载，因此现在改为直接拒绝加载
  （UltiKits/UltiEssentials#27、UltiKits/UltiTools-Reborn#531）。

#### 移除

- 删除三个与其它 UltiKits 组件冲突的别名：`/unlock` 的 `ul`（框架自己的 `/ul`）、`/lock` 的 `l`（UltiLogin 登录命令的 `/l`）、
  `/scoreboard` 的 `sb`（UltiSideBar 侧边栏命令的 `/sb`）。请使用 `/unlock`、`/lock`、`/scoreboard`（UltiKits/UltiEssentials#62）。

- 删除 `/warp` 的别名 `w`：`/w` 是原版的私聊快捷命令（`/w <玩家> <消息>`），该别名可能把它抢走。请使用 `/warp`
  （UltiKits/UltiEssentials#60）。

- 删除 `/unban` 的别名 `pardon`：`pardon` 是解除服务器自身封禁的原版命令，该别名会让这一标签视加载顺序进入本模块或原版。
  本模块的封禁请用 `/unban` 解除（UltiKits/UltiEssentials#48）。

- 删除两个没有任何命令调用的解封方法（按玩家 UUID 解封、按 IP 解封），以及 `/unban` 说明中指向不存在命令的
  `/unbanip` 一行。`/unban <玩家>` 不变（UltiKits/UltiEssentials#47）。IP 封禁和解封命令在 3.0.0 加入。

- 移除本模块卸载时输出的"UltiEssentials 已禁用！"控制台行、`/ul reload UltiEssentials` 时输出的
  "UltiEssentials 配置已重载！"控制台行，以及 `lang/en.json` 与 `lang/zh.json` 中对应的
  `UltiEssentials 已禁用！`、`UltiEssentials 配置已重载！` 两个语言键。UltiTools 6.3.0 会为每个模块输出
  一行重载日志（UltiKits/UltiEssentials#23）。

- 移除 `config/essentials.yml` 中的 `features.recall.enabled`。该设置从未生效：本模块没有 `/recall` 命令
  （UltiKits/UltiEssentials#27）。这一条只对 2.0.0 成立：3.0.0 起重新提供 `/recall` 和这项设置，请不要再删除它。

- 若上述已删除的设置仍保留在你的 `config/essentials.yml` 中（运行过旧版本的服务器都会如此），启动时以及每次
  `/ul reload UltiEssentials` 都会输出一条警告，指明模块、文件和键，并说明该设置的去向。从文件中删除该键
  即可消除警告；保留它不会产生其他任何影响（UltiKits/UltiEssentials#27）。

### v1.0.0 (2026-02-15)

- 新增：/back 返回上一次传送位置命令
- 新增：/spawn 和 /setspawn 出生点系统，支持首次加入传送和重生传送
- 新增：/lobby 和 /setlobby 主城系统
- 新增：/wild 随机传送，可配置范围、冷却时间，自动寻找安全位置
- 新增：/home 家系统，支持多个家、传送预热、移动取消
- 新增：/tpa、/tpahere、/tpaccept、/tpdeny TPA 传送请求系统，支持超时、冷却、跨世界控制
- 新增：/warp 地标系统，支持带权限的地标、地标列表
- 新增：/fly 飞行模式切换（支持为其他玩家切换）
- 新增：/heal、/feed 生命值和饱食度恢复
- 新增：/speed 移动速度调整（0-10 倍速）
- 新增：/gm 游戏模式切换及 /gms /gmc /gmsp 快捷命令
- 新增：/hide 隐身模式，支持 ultiessentials.hide.see 看穿权限
- 新增：/ban /tempban /unban /banlist 完整封禁系统
- 新增：/invsee /endersee /armorsee 远程查看玩家物品
- 新增：/wl 白名单管理（添加/移除/列表/启用/禁用/状态）
- 新增：/lock /unlock 箱子锁功能，管理员可配置绕过
- 新增：/scoreboard 计分板显示，支持 PlaceholderAPI
- 新增：MOTD 和 Tab 栏自定义
- 新增：头顶称号显示（NamePrefix），支持 PlaceholderAPI 和 Vault
- 新增：命令别名系统，可在配置中自定义
- 新增：定时命令执行服务
- 新增：死亡惩罚系统（金币/物品/经验/命令四种惩罚，世界白名单，绕过权限）
- 新增：中文和英文语言支持
