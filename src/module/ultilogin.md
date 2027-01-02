<script setup>
import ManualDiagram from '../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# UltiLogin - 登录验证系统

想让玩家进服后先验证本服密码？服主可以用 UltiLogin 管理注册、登录和密码找回。默认在聊天栏输入命令，下图是可选的[登录对话框](#用对话框登录和注册)。

::: danger 服务器能进，不代表登录保护生效
**UltiLogin 没有加载时，它提供的登录限制全部失效。** 首次安装、重启或更换数据库时，先限制进服。按[装完一定要检查](#装完一定要检查)验证新老账号，再开放。老账号突然被要求注册时，立即停止测试，检查[存储是否正常](/guide/essentials/database#store-unusable)，不要重新注册。
:::

<div class="module-gallery">

![注册页有两个空密码框和明文显示提示](/images/modules/gallery/ultilogin-1-register-zh.webp "新玩家在注册面板输入两次密码即可创建账号。")

![登录页在密码框上方提示登录时限](/images/modules/gallery/ultilogin-2-login-zh.webp "已注册玩家可以在登录面板查看登录时限。")

![密码框上方的红色提示显示剩余次数为 4](/images/modules/gallery/ultilogin-3-attempts-zh.webp "密码输错一次后，登录面板提示还可尝试 4 次。")

</div>

需要 UltiTools-API 7.15.0 或更高版本。升级时先停服，备份配置和数据，移走旧的 UltiTools 和 UltiLogin JAR，放入新的 JAR，再启动服务器。UltiTools 7.x 无法加载为 6.x 编写的 UltiLogin。

::: warning 从旧版本升级？
先看[升级](#从旧版本升级)。升级前要先停服并备份。
:::

## 功能概述

<ManualDiagram kind="choice" title="进服时，谁先验证玩家身份？" :items="[
  ['正版服', '服务器先验证正版账号，再由 UltiLogin 检查本服登录状态'],
  ['离线服', '服务器不验证正版账号，UltiLogin 检查本服登录状态']
]" />

正版验证与本服密码是两件事。不要为了使用这个模块关闭正版验证。使用代理服时还要检查[同名连接和地址转发](#同一个名字再次连接会怎样)。

<ManualDiagram kind="choice" title="默认设置下，进服后会看到什么？" :items="[
  ['没有本服账号', '注册，成功后直接游戏'],
  ['已有账号，会话有效', '自动登录'],
  ['已有账号，需要验证', '输入密码，默认限时 60 秒'],
  ['同一地址的同一账号累计输错 5 次', '该组合默认锁定 15 分钟']
]" />

默认在 15 分钟内，同一地址有 5 个不同账号输错时，也会锁定整个地址。详见[登录封禁与升级配置](#登录封禁与升级配置)。登录前，移动、聊天、破坏和放置方块、攻击、使用物品和打开背包等操作受限，默认还有失明效果。模块为每个密码加入随机值后用 SHA-256 计算摘要保存。

## 安装

### 方法一：通过 UPM 安装（推荐）

管理员在游戏里执行 `/upm install UltiLogin`，用 `/upm pending` 确认已加入安装清单，再完整重启。控制台输入时去掉开头的 `/`。

### 方法二：手动安装

停服后，在 [UltiLogin 发布页](https://github.com/UltiKits/UltiLogin/releases/tag/v5.1.1)下载 `UltiLogin-5.1.1.jar`，放进 `plugins/UltiTools/plugins/`，再开服。

### 装完一定要检查

1. 看控制台有没有 `UltiLogin 已启用！`（英文为 `UltiLogin has been enabled!`）。
2. 执行 `/ul list`，确认列出 `UltiLogin 5.1.1`（手动安装上面的版本时）。
3. 用没有管理员权限的新账号按下面的步骤测试。已有玩家的服再用一个老账号验证原密码能用。若未加载，先处理控制台报错，再检查一遍。

![模块清单中有 UltiLogin 5.1.1](/images/modules/ultimodules-loaded-zh.webp "在 /ul list 的结果中找 UltiLogin 和版本号。")

## 快速开始

1. 新玩家看到注册提示后，在聊天栏输入 `/register <密码> <确认密码>`。把两个参数都换成同一个本服专用密码，不要输入尖括号。默认 6 到 32 个字符。不要用其他账号的密码，也不要在共享屏幕时输入。
2. 看到「注册成功！欢迎加入服务器！」后就能游戏。退出再进，注册本身不会创建免输密码的会话。
3. 看到登录提示时输入 `/login <密码>`。看到「登录成功！欢迎回来！」后再试一次重连。同一账号、同一地址默认在登录后 30 分钟内可以[自动登录](#会话保持-session-是什么意思)。

![聊天栏显示登录成功](/images/modules/ultilogin-success-zh.webp "看到这条消息就可以开始游戏。")

要[改密码](#修改密码)或[找回密码](#密码找回)，先给普通玩家[相应权限](#权限)。

如果想使用 GUI 数字键盘模式，在配置文件中将 `gui-mode.enabled` 设为 `true`，执行 `/ul reload UltiLogin` 后，下次提示时使用数字键盘；网页创建且尚无游戏密码的账号除外。已经有玩家注册的服务器，切换前先看[切换到键盘模式](#gui-数字键盘模式-可选)。

## 命令

### 玩家命令

下面的命令只能由玩家在游戏里执行。

| 命令 | 别名 | 说明 | 权限 |
|------|------|------|------|
| `/login <密码>` | `/l` | 登录账号 | 无需权限 |
| `/register <密码> <确认密码>` | `/reg` | 注册账号 | 无需权限 |
| `/changepassword <旧密码> <新密码> <确认新密码>` | `/changepw`, `/cpw` | 修改密码 | `ultilogin.changepassword` |
| `/panel` | - | 获取网页登录链接（需启用且服务器已登录 UltiCloud） | 无需权限 |
| `/setpassword <新密码> <确认新密码>` | `/setpw` | 已登录的无游戏密码账号设置首个密码 | 无需权限 |
| `/regs <邮箱>` | - | 绑定邮箱 | `ultilogin.email` |
| `/regs <验证码>` | - | 验证邮箱绑定 | `ultilogin.email` |
| `/recover` | - | 请求密码找回验证码 | `ultilogin.recover` |
| `/recover <验证码> <新密码> <确认密码>` | - | 用验证码重置密码 | `ultilogin.recover` |

### 管理员命令

| 命令 | 说明 |
|------|------|
| `/logadmin reset <玩家> [密码]` | 重置玩家密码（省略密码则随机生成） |
| `/logadmin forcelogin <玩家>` | 强制让在线玩家完成登录 |
| `/logadmin unregister <玩家>` | 删除玩家账号 |
| `/logadmin unbindemail <玩家>` | 清除玩家绑定的邮箱，保留账号 |
| `/logadmin info <玩家>` | 查看玩家账号详细信息 |

例如 `/logadmin reset Steve abc123`、`/logadmin info Steve`。

管理员命令别名：`/loginadmin`。所有管理员命令需要 `ultilogin.admin` 权限，支持玩家和控制台执行。

- `forcelogin` 要填在线玩家的完整名字，只写开头不行。
- `reset`、`info`、`unregister`、`unbindemail` 按账号里保存的名字查找，玩家不在线也可以。
- `unregister` 会永久删除账号，绑定的邮箱也一起删除，无法撤销。
- 开启数字键盘模式后，`reset` 指定的新密码必须是规定位数的数字，例如 `/logadmin reset Steve 1234`。

## 权限

这些权限节点未声明默认授权，默认仅 OP 拥有；普通玩家需显式授权。要使用下表的基础功能，请按需授予 `ultilogin.changepassword`、`ultilogin.email`、`ultilogin.recover`。例如用 LuckPerms 给默认玩家组授权：

```text
/lp group default permission set ultilogin.changepassword true
/lp group default permission set ultilogin.email true
/lp group default permission set ultilogin.recover true
```

| 权限节点 | 说明 | 默认 |
|----------|------|------|
| `ultilogin.changepassword` | 允许修改密码 | OP（需显式授权普通玩家） |
| `ultilogin.admin` | 管理员命令权限 | OP |
| `ultilogin.email` | 邮箱绑定功能 | OP（需显式授权普通玩家） |
| `ultilogin.recover` | 密码找回功能 | OP（需显式授权普通玩家） |

## 配置

### 登录主配置

文件路径：`plugins/UltiTools/pluginConfig/UltiLogin/config/login.yml`

:::warning 填错的值不会生效
文字留空，或数字超出范围时：

- **执行 `/ul reload UltiLogin`**：填错的文件会被拒绝，服务器继续用旧的值，回复会列出填错的键。
- **启动服务器**：模块照常加载，玩家仍然要登录。填错的键改用内置默认值，控制台会写明文件、键名、你写的值和实际用的值。

文件里填错的值不会被改动，要你自己改正，再执行 `/ul reload UltiLogin`。每次改完配置都看一眼回复和控制台。
:::

```yaml
# ==================== 基础设置 ====================

# 登录超时时间（单位：秒），超时将被踢出
# 范围：10-600
login-timeout: 60

# 启用会话功能（同一IP短期内无需重新登录）
session-enabled: true

# 会话过期时间（单位：分钟）
# 范围：1-1440
session-timeout: 30

# 同一IP最大注册账户数（0为不限制）
# 范围：0-100
max-register-per-ip: 0

# 登录和注册对话框（数字键盘优先）
dialog-enabled: false

# ==================== GUI 模式设置 ====================

gui-mode:
  # 启用 GUI 登录模式（数字键盘界面）
  enabled: false

  # GUI 模式密码位数（推荐 4-6 位，每一位是 0-9）
  # 范围：1-9
  password-length: 4

  # GUI 登录界面标题（支持颜色代码）
  title-login: "&6请输入密码"

  # GUI 注册界面标题
  title-register: "&6请设置密码"

  # GUI 确认密码界面标题
  title-confirm: "&6请再次输入密码"

# ==================== 命令模式密码设置 ====================

password:
  # 命令模式密码最小长度
  # 范围：4-32
  min-length: 6

  # 命令模式密码最大长度
  # 范围：6-128
  max-length: 32

# ==================== 登录安全保护 ====================

security:
  # 最大登录失败次数（0为不限制）
  # 范围：0-20
  max-login-attempts: 5

  # 登录失败封禁时长（单位：秒）
  # 范围：60-86400
  lockout-duration: 900

  # 封禁类型：IP / UUID / BOTH
  lockout-type: BOTH

# ==================== 位置设置 ====================

spawn-location:
  # 未登录时传送到指定位置
  enabled: false

  # 出生点世界名
  world: world

  # 出生点坐标
  x: 0
  y: 64  # 范围：-64 到 320
  z: 0

# ==================== 其他设置 ====================

# 未登录时允许执行的命令列表
allowed-commands:
  - login
  - l
  - register
  - reg
  - panel
  - regs
  - recover

# 未登录时给予失明效果
blind-effect: true

# ==================== UltiCloud 集成 ====================

ulticloud:
  # 启用 UltiCloud 集成（允许通过 /panel 命令打开网页面板登录）
  enabled: false

# ==================== 消息配置 ====================

messages:
  # 注册提示（命令模式）
  register-prompt: "&e请使用 /register <密码> <确认密码> 注册账号"

  # 注册提示（GUI模式）
  register-prompt-gui: "&e请在弹出的界面中设置密码"

  # 登录提示（命令模式）
  login-prompt: "&e请使用 /login <密码> 登录"

  # 登录提示（GUI模式）
  login-prompt-gui: "&e请在弹出的界面中输入密码"

  # 注册成功
  register-success: "&a注册成功！欢迎加入服务器！"

  # 登录成功
  login-success: "&a登录成功！欢迎回来！"

  # 已经登录
  already-logged: "&e你已经登录了！"

  # 未注册
  not-registered: "&c你还没有注册！请先注册。"

  # 已注册
  already-registered: "&c你已经注册过了！请直接登录。"

  # 密码不匹配
  password-mismatch: "&c两次输入的密码不一致！"

  # 密码太短（{MIN} 会被替换为最小长度）
  password-too-short: "&c密码太短！至少需要 {MIN} 个字符。"

  # 密码太长（{MAX} 会被替换为最大长度）
  password-too-long: "&c密码太长！最多 {MAX} 个字符。"

  # 超时踢出
  timeout-kick: "&c登录超时！请重新连接。"

  # 账户被锁定（{TIME} 会被替换为秒数）
  account-locked: "&c登录失败次数过多！请在 {TIME} 秒后重试。"

  # 剩余尝试次数（{COUNT} 会被替换为次数）
  attempts-remaining: "&c密码错误！剩余尝试次数: {COUNT}"

  # GUI密码无效（{LENGTH} 会被替换为位数）
  gui-password-invalid: "&c密码必须是 {LENGTH} 位数字！"

  # ==================== 管理员消息 ====================

  admin:
    # 管理员重置密码成功（{PLAYER}=玩家名, {PASSWORD}=新密码）
    password-reset: "&a已重置玩家 {PLAYER} 的密码为: {PASSWORD}"

    # 管理员强制登录
    force-login: "&a已强制登录玩家 {PLAYER}"

    # 管理员删除账号
    unregister: "&a已删除玩家 {PLAYER} 的账号"

    # 玩家不在线
    player-not-found: "&c找不到玩家 {PLAYER}"

    # 账号不存在
    account-not-found: "&c玩家 {PLAYER} 尚未注册"
```

#### 配置项速查（本语言默认值）

| 键 | 类型 | 默认值 | 说明 / 范围 |
|---|---|---|---|
| `login-timeout` | number | `60` | 登录超时时间（秒），超时将被踢出；范围：10-600 |
| `session-enabled` | boolean | `true` | 启用会话功能（同一IP短期内无需重新登录） |
| `session-timeout` | number | `30` | 会话过期时间（分钟）；范围：1-1440 |
| `max-register-per-ip` | number | `0` | 同一IP最大注册账户数（0为不限制，默认值）。许多玩家可能共用同一个公网 IP（运营商级 NAT，在中国大陆以及移动网络、校园网中很常见），设为大于 0 的值可能导致正常玩家无法注册。设置后也适用于通过 /panel 在网页上创建的账号；范围：0-100 |
| `dialog-enabled` | boolean | `false` | 关闭数字键盘时，弹出登录或注册对话框 |
| `gui-mode.enabled` | boolean | `false` | 启用GUI登录模式（数字键盘界面） |
| `gui-mode.password-length` | number | `4` | GUI模式密码位数（推荐4-6位，每一位是 0-9）；范围：1-9 |
| `gui-mode.title-login` | text | `"&6请输入密码"` | GUI登录界面标题 |
| `gui-mode.title-register` | text | `"&6请设置密码"` | GUI注册界面标题 |
| `gui-mode.title-confirm` | text | `"&6请再次输入密码"` | GUI确认密码界面标题 |
| `password.min-length` | number | `6` | 命令模式密码最小长度，不要大于 `max-length`，否则任何密码都不符合要求，玩家无法注册；启动和每次重载时控制台会警告；范围：4-32 |
| `password.max-length` | number | `32` | 命令模式密码最大长度；范围：6-128 |
| `security.max-login-attempts` | number | `5` | 最大登录失败次数（0为不限制）；范围：0-20 |
| `security.lockout-duration` | number | `900` | 登录失败封禁时长（秒）；范围：60-86400 |
| `security.lockout-type` | text | `BOTH` | 封禁类型：IP / UUID / BOTH（默认 BOTH）。IP 按地址计数并封禁；登录成功不会清除失败计数，计数在最近一次失败的 lockout-duration 秒后过期。UUID 按账号计数并封禁，成功清除自身账号计数。BOTH 在同一地址的同一账号失败达到 max-login-attempts 次时封禁该组合，在同一地址失败的不同账号达到 max-login-attempts 个时封禁整个地址；成功只清除自身组合计数，不清除地址集合。集合中每个账号在其最近一次失败的 lockout-duration 秒后过期。未封禁的组合和 UUID 计数不会随时间过期；每项封禁保留自身解锁时间，过期时重置对应计数 |
| `spawn-location.enabled` | boolean | `false` | 未登录时传送到指定位置 |
| `spawn-location.world` | text | `world` | 出生点世界；世界名写错时不会有警告，也不会传送 |
| `spawn-location.x` | number | `0` | 出生点X |
| `spawn-location.y` | number | `64` | 出生点Y；范围：-64 至 320 |
| `spawn-location.z` | number | `0` | 出生点Z |
| `allowed-commands` | list | `[login, l, register, reg, panel, regs, recover]` | 未登录时允许执行的命令；不区分大小写，不带 `/` |
| `blind-effect` | boolean | `true` | 未登录时给予失明效果 |
| `ulticloud.enabled` | boolean | `false` | 启用 UltiCloud 网页面板登录集成 |
| `messages.register-prompt` | text | `"&e请使用 /register <密码> <确认密码> 注册账号"` | 注册提示（命令模式） |
| `messages.register-prompt-gui` | text | `"&e请在弹出的界面中设置密码"` | 注册提示（GUI模式） |
| `messages.login-prompt` | text | `"&e请使用 /login <密码> 登录"` | 登录提示（命令模式） |
| `messages.login-prompt-gui` | text | `"&e请在弹出的界面中输入密码"` | 登录提示（GUI模式）。没有改过时，玩家看到的内置提示还会说明密码无法用键盘输入时怎么办；自己改写时可以用 `{LENGTH}` 表示位数 |
| `messages.register-success` | text | `"&a注册成功！欢迎加入服务器！"` | 注册成功 |
| `messages.login-success` | text | `"&a登录成功！欢迎回来！"` | 登录成功 |
| `messages.already-logged` | text | `"&e你已经登录了！"` | 已经登录 |
| `messages.not-registered` | text | `"&c你还没有注册！请先注册。"` | 未注册 |
| `messages.already-registered` | text | `"&c你已经注册过了！请直接登录。"` | 已注册 |
| `messages.password-mismatch` | text | `"&c两次输入的密码不一致！"` | 密码不匹配 |
| `messages.password-too-short` | text | `"&c密码太短！至少需要 {MIN} 个字符。"` | 密码太短 |
| `messages.password-too-long` | text | `"&c密码太长！最多 {MAX} 个字符。"` | 密码太长 |
| `messages.timeout-kick` | text | `"&c登录超时！请重新连接。"` | 超时踢出 |
| `messages.account-locked` | text | `"&c登录失败次数过多！请在 {TIME} 秒后重试。"` | 账户被锁定 |
| `messages.attempts-remaining` | text | `"&c密码错误！剩余尝试次数: {COUNT}"` | 剩余尝试次数 |
| `messages.gui-password-invalid` | text | `"&c密码必须是 {LENGTH} 位数字！"` | GUI密码无效 |
| `messages.admin.password-reset` | text | `"&a已重置玩家 {PLAYER} 的密码为: {PASSWORD}"` | 管理员重置密码成功 |
| `messages.admin.force-login` | text | `"&a已强制登录玩家 {PLAYER}"` | 管理员强制登录 |
| `messages.admin.unregister` | text | `"&a已删除玩家 {PLAYER} 的账号"` | 管理员删除账号 |
| `messages.admin.player-not-found` | text | `"&c找不到玩家 {PLAYER}"` | 玩家不存在 |
| `messages.admin.account-not-found` | text | `"&c玩家 {PLAYER} 尚未注册"` | 账号不存在 |

### 邮箱配置

文件路径：`plugins/UltiTools/pluginConfig/UltiLogin/config/email.yml`

邮箱功能用的是 UltiTools 主配置 `plugins/UltiTools/config.yml` 里的邮件设置。请先在那里设 `email.enable: true`，并填好 `email.smtp` 下的 `host`、`port`、`username`、`password` 等项和 `email.from` 下的发件人，然后重启服务器。`host` 留着示例值 `smtp.example.com` 等于没有配置。

```yaml
# ==================== 验证码设置 ====================

verification:
  # 验证码长度（范围：4-8）
  code-length: 6

  # 验证码有效期（单位：秒，范围：60-1800）
  code-expiry-seconds: 300

  # 每个验证码最大尝试次数（范围：1-10）
  max-attempts: 3

  # 重新发送验证码冷却时间（单位：秒，范围：30-600）
  cooldown-seconds: 60

# ==================== 邮箱域名黑名单 ====================

# 被屏蔽的临时邮箱域名
domain-blacklist:
  - 10minutemail.com
  - tempmail.com
  - guerrillamail.com
  - mailinator.com
  - throwaway.email

# ==================== 账号限制 ====================

# 每个邮箱最多绑定账号数（范围：1-10）
max-accounts-per-email: 1

# ==================== 绑定奖励 ====================

reward:
  # 启用绑定邮箱奖励
  enabled: false

  # 绑定奖励命令（%player% 会被替换为玩家名）
  commands:
    - "eco give %player% 500"
```

默认的奖励命令 `eco give` 需要安装 [UltiEconomy](./ultieconomy)。用别的经济插件时，请先换成那个插件的发钱命令，再把 `reward.enabled` 设为 `true`。

4.0.1 及更早版本生成的文件里是 `givemoney %player% 500`，它不是任何 UltiKits 模块的命令，更新后也不会自动修改，请自己改掉这一行，再执行 `/ul reload UltiLogin`。

奖励只在账号第一次绑定邮箱时发放。奖励命令不存在时，邮箱照常绑定，控制台会警告，写明是哪条命令、哪个玩家没有拿到奖励。命令能执行、只是自己回复失败的，不会有这条警告。

#### 配置项速查（本语言默认值）

| 键 | 类型 | 默认值 | 说明 / 范围 |
|---|---|---|---|
| `verification.code-length` | number | `6` | 验证码长度；范围：4-8 |
| `verification.code-expiry-seconds` | number | `300` | 验证码有效期（秒）；范围：60-1800 |
| `verification.max-attempts` | number | `3` | 每个验证码最大尝试次数；范围：1-10 |
| `verification.cooldown-seconds` | number | `60` | 重新发送验证码冷却时间（秒）；范围：30-600 |
| `domain-blacklist` | list | `[10minutemail.com, tempmail.com, guerrillamail.com, mailinator.com, throwaway.email]` | 邮箱域名黑名单（临时邮箱）；只匹配完全相同的域名，子域名要另外写 |
| `max-accounts-per-email` | number | `1` | 每个邮箱最多绑定账号数；范围：1-10 |
| `reward.enabled` | boolean | `false` | 启用绑定邮箱奖励 |
| `reward.commands` | list | `["eco give %player% 500"]` | 绑定奖励命令（%player% 替换为玩家名）；默认命令需要 UltiEconomy，见上文 |

## 使用教程

### 命令模式登录（默认）

按[快速开始](#快速开始)注册和登录。用 `/reg` 和 `/l` 也可以。

密码请不要以英文双引号 `"` 开头：开头的双引号会被当成“引住一段文字”的符号，不算密码的一部分，少了结尾的引号命令还会被拒绝。以前的密码如果以双引号开头而登录不了，请管理员执行 `/logadmin reset <玩家>`。

### 用对话框登录和注册

在 `plugins/UltiTools/pluginConfig/UltiLogin/config/login.yml` 中把顶层的 `dialog-enabled` 改为 `true`，保留 `gui-mode.enabled: false`，再执行 `/ul reload UltiLogin`。两项都开启时，数字键盘优先。在 `allowed-commands` 里保留 `login` 和 `register`。

加载[服务器材质包](/guide/essentials/module#dialog-panel)后，玩家看到页首所示的面板。未加载时会打开普通对话框，操作相同。

**客户端无法遮挡输入的密码。** 请避免共享屏幕，并关闭服务器 DEBUG 日志，以免记录密码。进服时登录窗可能会盖住材质包询问，可以先登录再处理询问。如果材质包正在加载，等加载完成再输入，以免窗口刷新。

按 Esc 或点「离开」，窗口会再次弹出。点「改用命令」会清空输入并在聊天栏列出可用命令。重新连接或凭据改变前，窗口不会再弹出，登录限制和超时仍然有效。

### GUI 数字键盘模式（可选）

数字键盘默认关闭。启用后，玩家加入时会自动弹出一个数字键盘界面。

**启用方法：** 在 `config/login.yml` 中设置 `gui-mode.enabled: true`，再执行 `/ul reload UltiLogin`。

**最好在开服前就定好用哪种模式。** 键盘只能输入固定位数的数字，用命令模式注册的密码如果含有字母，或者位数不同，就没法在键盘上输入。这些玩家要点键盘上的“退出”，再输入 `/login <密码>`。弹出键盘时的聊天提示、“退出”按钮的说明和输错后的提示都会这样告诉他们。

`allowed-commands` 里请保留 `login`。没有它，玩家登录前不能执行 `/login`，内置提示不再提到这个命令，点“退出”后键盘也会重新弹出。只留 `l` 也不行。

用键盘注册时，密码也必须是规定的位数（4.0.3 起）。已有账号不论密码长短都照常登录。键盘密码的位数少于规定的玩家，请让其用 `/changepassword` 重新设一个密码（需要 `ultilogin.changepassword` 权限），或由管理员执行 `/logadmin reset <玩家> <密码>` 重设。

如果想让所有玩家都能用键盘登录，请按这个顺序切换：

1. 先切换到键盘模式并重载。
2. 再给受影响的玩家逐个重置密码：`/logadmin reset <玩家>` 会生成一个位数正确的数字密码，把它告诉玩家。

顺序不能反：重置密码时按当前模式检查和生成。

![青金石和末影珍珠组成的数字键盘](/images/modules/ultilogin-keypad-zh.webp "末影珍珠代表 0，底行的空桶清空输入。")

**界面说明：**
- 键盘中央用青金石的数量表示 1 到 9，末影珍珠表示 0。
- 底行从左到右依次是退出（屏障）、清空（空桶）、输入进度（纸）和确认（绿宝石）。退出后仍需登录，可以用 `/login <密码>`。

**注册流程：**
1. 弹出界面标题为"请设置密码"
2. 依次点击数字按钮输入密码（默认 4 位）
3. 输入完毕自动进入确认阶段，标题变为"请再次输入密码"
4. 再次输入相同密码。还没输入就点「确认」，键盘会提示再输一次，保留第一次输入的密码。两次输入不同才会回到第一步。
5. 密码匹配则注册成功

**登录流程：**
1. 弹出界面标题为"请输入密码"
2. 依次点击数字按钮输入密码
3. 输入完毕自动提交验证。旧数字密码位数较少时，输完点「确认」即可登录。点「清空」会取消待提交的输入，即使重输相同数字也会重新计时。

按 Esc 关闭登录键盘，它会自动重新打开。点“退出”后，键盘不再弹出，直到玩家重新进服或密码被重置。这期间玩家仍未登录，登录倒计时照常走，超时会被踢出。

### 修改密码

1. 管理员先把 `ultilogin.changepassword` 授给玩家。
2. 登录后输入 `/changepassword <旧密码> <新密码> <确认新密码>`，也可以用 `/cpw`。按当前模式设置新密码，最后两项要相同。
3. 看到修改成功后，马上用 `/login <新密码>` 重新登录。旧会话已失效。输错会消耗尝试次数。

![改密后输错一次剩 4 次，随后登录成功](/images/modules/ultilogin-change-zh.webp "改密后请直接使用新密码，不要试旧密码。")

### 绑定邮箱

先让服主[启用邮件服务](#邮箱绑定不可用怎么办)，并给你 `ultilogin.email`。输入 `/regs` 查看用法。

![聊天栏显示绑定邮箱和输入验证码的两种用法](/images/modules/ultilogin-mail-zh.webp "先填地址，收到邮件后再填验证码。")

登录后可以绑定邮箱用于密码找回。**绑定成功后，玩家自己不能更换或解绑，请先确认邮箱地址是对的。** 绑错了或邮箱不能用了，请管理员[清除绑定的邮箱](#管理员操作)。

1. 输入 `/regs your@email.com`
2. 等到游戏里提示验证码已发送，再到邮箱里查看
3. 输入 `/regs 123456`（替换为实际验证码）
4. 看到绑定成功提示

注意事项：
- 必须先登录才能绑定邮箱
- 临时邮箱域名会被屏蔽
- 每个邮箱默认只能绑定 1 个账号
- 发送验证码有 60 秒冷却，邮件没有发出去时也一样；这时更早那封邮件里的验证码在有效期内仍能使用
- 验证码 300 秒内有效，最多输错 3 次
- 提示 `上一封验证码邮件还在发送中，请等待发送结果后再试。` 时，等结果出来再操作；找回密码时也一样
- 提示 `邮箱未绑定：无法更新你的账号记录，请联系管理员。` 时，邮箱没有绑定，也不会发奖励；请看控制台里的报错

### 密码找回

**已绑定邮箱**的玩家需要 `ultilogin.recover` 权限。服主还要在 `allowed-commands` 里保留 `recover`。

1. 在登录前输入 `/recover`，等游戏提示已发信，再查收验证码。默认有效期 5 分钟，最多试 3 次，重发间隔 60 秒。
2. 输入 `/recover <验证码> <新密码> <确认新密码>`。新密码必须符合当前模式的要求。
3. 成功后本次连接自动登录。下次进服用新密码。

没绑定邮箱或无法收信时，请管理员先通过可信渠道核实身份，再[重置密码](#管理员操作)。不要把验证码发给他人。

![聊天栏提示邮件服务未启用](/images/modules/ultilogin-recover-zh.webp "遇到此提示请先联系服主配置发信服务。")

### 管理员操作

**重置密码、强制登录、解绑或删除账号前，先在游戏外核实本人身份。** 删除账号无法撤销。重置时避免直播、共享屏幕和控制台日志泄露新密码。

![管理员命令菜单列出重置、强制登录、删除、解绑和查询](/images/modules/ultilogin-manage-zh.webp "在游戏里输入 /logadmin 查看用法。")

**重置玩家密码（指定密码）：**
```
/logadmin reset Steve newpassword
```

**重置玩家密码（随机生成）：**
```
/logadmin reset Steve
```
系统会生成一个随机密码并显示给管理员。请在游戏内执行重置：命令里的密码会在日志中用星号遮住，但在服务器控制台重置时，回复里仍会显示新密码，并留在日志里。

数字键盘模式下，指定的密码必须是规定位数的数字，例如 `/logadmin reset Steve 1234`。

**强制在线玩家登录（要写完整名字）：**
```
/logadmin forcelogin Steve
```

**删除玩家账号（永久删除，邮箱也一起删除；之后可以重新注册）：**
```
/logadmin unregister Steve
```

**清除玩家绑定的邮箱（账号和密码不变）：**
```
/logadmin unbindemail Steve
```
玩家在线或离线都可以，也可以在控制台执行。清除后，发到旧邮箱的验证码作废，玩家可以用 `/regs` 绑定新邮箱，但不会再拿一次绑定奖励。控制台会记录谁清除了谁的邮箱。

**查看玩家账号信息：**
```
/logadmin info Steve
```
显示玩家名、UUID、注册 IP、最后 IP、登录次数、邮箱绑定状态、注册和最后登录时间。

### 配置登录保护出生点

如果你希望未登录的玩家被传送到一个安全的区域（而不是停在他们退出时的位置）：

```yaml
spawn-location:
  enabled: true
  world: world
  x: 0
  y: 100
  z: 0
```

登录成功后，玩家会被自动传送回原来的位置。

## 常见问题

### 安装后不生效怎么办？

确认以下几点：
- JAR 文件放在 `plugins/UltiTools/plugins/` 目录下（不是 `plugins/` 根目录）
- 服务器已完全重启（不是 `/reload`）
- 控制台没有报错信息
- 确认已安装 UltiTools-API 7.15.0 或更高版本

本模块不检查 `server.properties` 里的 `online-mode`。不要为了用它而关闭正版验证。

### 改了配置文件没效果？

修改 `config/login.yml` 或 `config/email.yml` 后，需要执行 `/ul reload` 或重启服务器。然后看一眼回复和控制台：文件里有填错的值时，重载会被拒绝，服务器继续用旧的值；下次重启时，填错的键会改用内置默认值。请改对后再重载一次。

### 权限怎么设置？

- `/login` 和 `/register` 不需要任何权限，所有玩家都能使用
- `/changepassword` 需要 `ultilogin.changepassword` 权限（默认仅 OP 拥有，普通玩家需显式授权）
- `/logadmin` 系列需要 `ultilogin.admin` 权限（默认仅 OP，普通管理员需显式授权）
- `/regs` 需要 `ultilogin.email` 权限（默认仅 OP 拥有，普通玩家需显式授权）
- `/recover` 需要 `ultilogin.recover` 权限（默认仅 OP 拥有，普通玩家需显式授权）
- 使用权限插件（如 LuckPerms）按需调整
- 建议给管理员也用权限插件授权，不用 `/op`

### GUI 模式和命令模式有什么区别？

| 对比项 | 命令模式（默认） | GUI 模式 |
|--------|-----------------|----------|
| 密码类型 | 任意字符 | 纯数字（0-9） |
| 密码长度 | 6-32 字符（可配置） | 固定位数（默认 4 位） |
| 操作方式 | 输入命令 | 点击数字按钮 |
| 安全性 | 较高（密码复杂） | 较低（纯数字短密码） |
| 便利性 | 需要打字 | 点击即可 |

推荐对安全性要求高的服务器使用命令模式，对便利性要求高的服务器（如小游戏服）使用 GUI 模式。

### 会话保持（Session）是什么意思？

启用后，玩家用密码登录过一次，之后在一段时间内（默认 30 分钟）从同一个 IP 地址重新进服，就不用再输密码。

- 时间从上一次用密码或网页登录时算起，不是从退出服务器时算起。
- 注册、用 `/recover` 找回密码、管理员 `forcelogin` 都不会开始计时，下次进服仍要登录。
- 重启服务器会清除所有会话；修改或重置密码、删除账号后，该玩家的会话也会失效。

如果玩家共用公网 IP，或者代理（如 Velocity、BungeeCord）没有转发玩家的真实地址，建议设 `session-enabled: false`，然后执行 `/ul reload UltiLogin`。

### 管理员进服时为什么是生存模式？

4.0.3 起，创造模式的管理员登录前暂时是生存模式，登录后自动恢复创造模式；原来在飞的会保持悬停。没登录就退出或服务器重启，都不影响恢复。会话自动登录时一直是创造模式。这里说的管理员，是 OP 或拥有 `minecraft.commandblock` 权限的玩家。

想让管理员登录后留在生存模式，请等登录后再执行 `/gamemode survival`。

### 同一个名字再次连接会怎样？

- 玩家在线并已登录时，另一个 IP 地址用同一个名字连接会被拒绝，在线的玩家不受影响。控制台会记录玩家名和被拒绝的地址。
- 同一个 IP 地址的新连接会接替旧连接，掉线后可以马上重进。
- 设了 `session-enabled: false` 时，同一个 IP 地址的新连接也会被拒绝。掉线的玩家要等约 30 秒，等旧连接断开后再进。
- 开启正版验证的服务器不受影响。由代理端验证正版、后端服务器 `online-mode=false` 时，后端服务器仍按上面的规则处理。使用代理端时，请开启玩家地址转发，让 UltiLogin 能看到每个玩家自己的地址。

### 为什么提示现在不能注册？

4.0.3 起，模块会在 `plugins/UltiTools/pluginConfig/UltiLogin/` 里放一个文件 `accounts-exist.txt`，记住这里有过账号。如果文件还在、存储里却一个账号都没有，就暂停注册，免得账号只是暂时读不到时，玩家重新注册出另一份。控制台会写出这个文件的完整路径。请按情况处理：

- **存储配错了、换错了库、文件丢了，或数据库连不上**：先改回原来的存储或恢复备份，再重启。**不要删除这个文件。**
- **故意清空了账号**：删掉这个文件，马上就能注册，不用重启。用 `/logadmin unregister` 删掉最后一个账号时，文件会自动删除。
- **复制了整个插件文件夹来开新服**：也是删掉这个文件。

多台服务器共用一个数据库时，每台都有自己的文件，清空账号后每台都要删。

如果存储换成了一份不是空的旧备份，模块发现不了。第一次升级到 4.0.3 时存储已经是空的，会当作新服务器，不会暂停注册。换存储或恢复备份后，请先用一个老账号试登录，再开放服务器。

### 玩家被锁定了怎么解除？

如果玩家因登录失败次数过多被锁定：
- **等待锁定时间到期** - 默认 900 秒（15 分钟）
- **管理员强制登录** - 执行 `/logadmin forcelogin 玩家名` 可让玩家游戏，但不解除或缩短已有封禁；不是清除 IP 封禁的办法
- **重启服务器** - 锁定信息存储在内存中，重启后清除；所有玩家的会话也会一起清除，都要重新登录

### 邮箱绑定不可用怎么办？

邮箱功能依赖 UltiTools 框架的 EmailService。如果提示"邮件服务未启用"：
1. 打开 `plugins/UltiTools/config.yml`，确认 `email.enable` 是 `true`
2. 确认 `email.smtp` 下的服务器地址、端口、账号和密码都填对了，改完重启服务器
3. 检查服务器控制台是否有邮件相关报错

### 网页面板登录与首个游戏密码

玩家可以用 `/panel` 在网页上登录。使用前，服主要做两件事：在服务器控制台执行 `ulticloud login`，并在 `config/login.yml` 设置 `ulticloud.enabled: true`。没有登录 UltiCloud、连接失败或凭据被拒绝时，不会生成链接，请按游戏和控制台的提示处理。

1. 玩家执行 `/panel`，点击聊天中的链接。链接 10 分钟内有效；只打开链接不会登录。
2. 已关联的游戏名需要输入关联账号的密码，或在该账号记住过的设备上点击一次；已在游戏内登录的玩家可以由已登录的网站账号确认关联；没有本服 UltiLogin 账号的名字可以在网页新建账号。
3. 已有游戏账号、但既没在游戏内登录也没关联过时，网页会拒绝。请先执行 `/login`，再重新执行 `/panel`。
4. 网页新建账号后，本服会创建一个没有游戏密码的账号并让玩家登录，同时提示用 `/setpassword <新密码> <确认新密码>` 设一个游戏密码，例如 `/setpassword MyPass123 MyPass123`。它是连不上 UltiCloud 时用的备用密码，不要和 UltiKits 账号的密码相同。已经有密码的账号请用 `/changepassword`。没有设游戏密码时，`/login` 总会拒绝，但不算输错密码；键盘模式也不会弹出键盘。

需要知道的几点：

- 在网页上取消或拒绝后，这个链接就作废了，再执行一次 `/panel` 获取新链接。
- 链接作废后才在网页上完成的注册，仍会创建账号，但不会让任何人登录。再执行一次 `/panel` 即可。
- 玩家退出服务器后，他的链接作废。
- 链接有效期间，登录倒计时会暂停，最长 10 分钟；移动、聊天等限制不变。链接结束后按剩下的时间继续。
- 设置了 `max-register-per-ip` 时，会在生成链接之前先检查同一 IP 的注册数量。

![服务器未开启 UltiCloud 集成的提示](/images/modules/ultilogin-panel-zh.webp "默认关闭时，/panel 不会发出登录链接。")

可能看到的提示：

| 提示 | 怎么办 |
|------|--------|
| `刚才请求的面板链接太多了。请等一分钟再执行 /panel。` | 等一分钟再试 |
| `网页面板无法在这里为你登录。如果你的账号有游戏密码，请先用 /login 登录，再执行 /panel。` | 本服不能为这位玩家创建登录链接；先用 `/login` 登录 |
| `你取消了网页面板登录。如需继续，请重新执行 /panel 获取新链接。` | 重新执行 `/panel` |
| `更新你的游戏账号时出现错误，你尚未登录。请重新执行 /panel 登录。` | 重新执行 `/panel`；一直这样时，服主要先解决控制台里的数据库报错 |

### 登录封禁与升级配置

新文件的 `max-register-per-ip` 为 `0`（不限），因为校园、移动网络等玩家可能共用公网地址。已有的 `3` 等取值不改写；若主动设上限，网页注册也受限，达到上限时不会生成 `/panel` 注册链接。

`security.lockout-type` 新默认是 `BOTH`：同一地址与同一账号组成一对，失败达到阈值封禁该组合；同一地址失败的不同账号数达到阈值，另封禁整个地址。`UUID` 仅按账号，`IP` 按地址共享。成功只清除自身 UUID 或组合计数，不清除 IP 计数或 BOTH 地址集合，也不缩短已有封禁。IP 计数及地址集合每个成员在各自最近失败的 `lockout-duration` 秒后过期；未锁定的 UUID/组合计数不随时间过期，对应成功或封禁到期才重置。

升级保留现有模式（含 `IP`、小写 `uuid`），不会自动启用新默认。若要切换，主动写入 `security.lockout-type: BOTH` 后执行 `/ul reload UltiLogin`。值忽略大小写和两端空格；无法使用的值警告并仅在内存用 BOTH，文件不改写。`security.max-login-attempts: 0` 不建立新的失败计数或封禁，输错时提示密码错误；不是解除已有封禁的命令。未转发真实玩家地址的代理会使多名玩家共用地址防护；这些措施也不能阻止跨许多地址分散猜测。

`allowed-commands: []` 或 `~` 不能用来禁止所有命令：运行中回退到出厂非空列表并警告，保留磁盘原值。要增减放行命令，请逐条修改列表。

### 自定义提示文字

有两个地方可以改提示文字，选一个就行：

- **`messages/<语言>.yml`（推荐）**：打开或新建 `plugins/UltiTools/pluginConfig/UltiLogin/messages/zh.yml`（英文是 `en.yml`），只写要改的那几条，使用 MiniMessage 格式。例如改密码错误的提示：

  ```yaml
  login.auth.wrong_password: "<red>密码不对，再试一次。"
  ```

  没改的文字使用模块自带的，按每个玩家的语言显示。
- **`config/login.yml`**：里面的 3 个标题和 21 条消息可以直接改，颜色用 `&` 代码。改过的文字对所有玩家都一样，不再跟随玩家语言，并且优先于上面的文件。

改完执行 `/ul reload UltiLogin`。旧的 `lang/` 文件已经不读了；以前改过的，请按[迁移对照表](https://github.com/UltiKits/UltiLogin/blob/master/docs/migration-6x-to-7x.md)搬到 `messages/` 里。更多说明见[自定义语言与国际化](/guide/essentials/language)。

旧文件里的 `messages.wrong-password` 从来不起作用，留着会在启动和重载时警告，删掉即可。

### 日志、会话与其他说明

- 日志里，登录、注册、改密码、设置密码、绑定邮箱、找回密码、重置密码这些命令的参数会用星号遮住，例如 `/login ******`。UltiTools 7.10.0 起，`/logadmin` 后面的内容整个显示为 `***`，日志里看不出执行的是哪个子命令。但在服务器控制台执行 `logadmin reset` 时，回复里仍有新密码，所以请在游戏内重置。如果启动时有警告说日志过滤没有装上，就不要假定密码已被遮住。
- 会话自动登录也算已在游戏内登录。共用公网 IP 的服务器请关闭会话（`session-enabled: false`），并让玩家尽早关联自己的名字。
- 数据库写入出错时，`/login` 登录或邮箱绑定会停下，玩家会看到出错提示。请先解决控制台里的数据库报错，再让玩家重试。
- 更新 JAR 必须重启；`/ul reload UltiLogin` 只重读配置和提示文字。

## 从旧版本升级

1. 停止服务器。
2. 备份账号数据库和整个 `plugins/UltiTools/pluginConfig/UltiLogin/` 文件夹。其中的 `pending-returns/` 记着还没登录的玩家原来的位置，也要一起备份。
3. 移走旧的 UltiTools 和 UltiLogin JAR，放入新的 JAR。
4. 启动服务器，按[装完一定要检查](#装完一定要检查)里的方法检查。

:::warning 从 4.0.1 或更早版本升级，请检查这两个文件
- **`config/login.yml` 的 `allowed-commands`**：条目不再区分大小写。以前因为写了大写字母而没有生效的条目，升级后会开始放行。请看一遍列表，删掉不想在登录前放行的命令。
- **`config/email.yml` 的 `reward.commands`**：已有文件里的命令不会自动修改。如果里面还是 `givemoney %player% 500`，请自己改成 `eco give %player% 500`（需要 [UltiEconomy](./ultieconomy)），或改成你的经济插件的发钱命令，再执行 `/ul reload UltiLogin`。
- 如果以前因为这两个文件里有留空的文字或超出范围的数字，模块没有启动，升级后它会启动，写错的键改用内置默认值。请按控制台列出的键改正文件。
:::

如果在 `lang/` 里改过提示文字，请看[自定义提示文字](#自定义提示文字)。使用 SQLite 时，UltiTools 7.8.0 起默认 `sqlite.synchronous: NORMAL`：断电或操作系统崩溃可能丢掉最后几次写入。想要每次都落盘，在 `plugins/UltiTools/config.yml` 里设为 `FULL` 并重启。

## 更新日志

### v5.1.1 (2027-01-01)

注册第二步空着点「确认」不再丢失第一次输入的密码。登录时自动提交和手动确认同时触发，密码错误只算一次。点「清空」会取消待提交的输入。升级前请停服并备份配置和账号数据，替换 UltiLogin JAR 后重启，无需迁移。需要 UltiTools-API 7.15.0 或更高版本。详见[完整更新说明](https://github.com/UltiKits/UltiLogin/blob/v5.1.1/CHANGELOG.md#511---2027-01-01)。

### v5.1.0 (2027-01-01)

登录和注册键盘的数字居中排列，青金石表示 1 到 9，末影珍珠表示 0。底栏从左到右是退出、清空、输入进度和确认。默认标题改为深色，自定义标题格式不变。需要 UltiTools-API 7.15.0 或更高版本。详见[完整更新说明](https://github.com/UltiKits/UltiLogin/blob/v5.1.0/CHANGELOG.md#510---2027-01-01)。

### v5.0.0 (2026-12-31)

需要 UltiTools-API 7.15.0 或更高版本。新增登录和注册对话框，默认关闭。输入的密码会明文显示，请关闭服务器 DEBUG 日志。详见[完整更新说明](https://github.com/UltiKits/UltiLogin/blob/v5.0.0/CHANGELOG.md#500---2026-12-31)。

### v4.0.3 (2026-12-26)

不用改配置，已有的账号和密码保持不变。以后故意清空账号，或复制整个插件文件夹开新服时，要多删一个文件，见[为什么提示现在不能注册？](#为什么提示现在不能注册)。完整说明见 [GitHub Release](https://github.com/UltiKits/UltiLogin/releases/tag/v4.0.3)。

- 创造模式的管理员登录前暂时是生存模式，登录后恢复，见[管理员进服时为什么是生存模式？](#管理员进服时为什么是生存模式)。
- 未登录的玩家不能攻击生物、玩家、画、展示框、盔甲架、末影水晶、船和矿车，不能打掉拴在栅栏上的拴绳，也不能改变自己的游戏模式和游戏规则。
- 未登录的玩家不会捡起箭、三叉戟和经验，身上的物品也不会损耗耐久。
- 修改或重置密码、删除账号使登录失效时，打开的容器会关闭，正在使用的物品会放下，旁观者会回到自己的视角。
- 玩家在线并已登录时，另一个 IP 地址不能用同一个名字接替他，见[同一个名字再次连接会怎样？](#同一个名字再次连接会怎样)。
- 用数字键盘注册时，密码必须输满规定的位数。
- 验证码邮件没有发出去时，也要等冷却时间过了才能再发。
- 服务器以前有过账号、存储里却一个都没有时，暂停注册，控制台会说明原因和处理办法。
- 修复：玩家在背包自带的 2×2 合成格里放着东西下线时，东西会丢失。现在会掉在下线的位置，鼠标上拿着的东西也一样。

### v4.0.2 (2026-12-25)

升级后要检查的内容见[从旧版本升级](#从旧版本升级)。完整说明见 [GitHub Release](https://github.com/UltiKits/UltiLogin/releases/tag/v4.0.2)。

- 新增 `/logadmin unbindemail <玩家>`：清除玩家绑定的邮箱，账号的其他内容不变。
- 数字键盘会告诉密码无法用键盘输入的玩家怎么登录：点“退出”，再输入 `/login <密码>`。点“退出”后键盘不再弹出，直到玩家重新进服或密码被重置；按 Esc 仍会弹回。
- 新生成的 `email.yml` 里，绑定奖励改为 `eco give %player% 500`。**已有文件里的 `givemoney` 不会自动修改。**
- 绑定奖励的命令不存在时，控制台会警告，写明是哪条命令、哪个玩家没有拿到奖励。
- `login.yml`、`email.yml` 里有留空的文字或超出范围的数字时，模块照常启动，该键改用内置默认值，控制台会列出来。重载时仍拒绝这样的文件，并列出填错的键。

### v4.0.1 (2026-12-25)

完整说明见 [GitHub Release](https://github.com/UltiKits/UltiLogin/releases/tag/v4.0.1)。

- **`allowed-commands` 的条目不再区分大小写**：写成 `Login` 也会放行 `/login`。
- `/regs` 和 `/recover` 发邮件时不再让整个服务器等待。邮件发完后玩家才收到结果，在此之前会提示邮件还在发送中。
- 账号记录没有更新成功时，不再提示邮箱绑定成功，也不发奖励。
- 网页面板登录保存账号出错时，玩家保持未登录，并被提示重新执行 `/panel`。
- `password.min-length` 大于 `password.max-length` 时，启动和每次重载都会在控制台警告。

### v4.0.0 (2026-12-23)

- 需要 UltiTools-API 7.8.0 或更高版本。升级前请先读[从旧版本升级](#从旧版本升级)。
- `/logadmin forcelogin` 现在要写在线玩家的完整名字。
- 开启登录出生点时，玩家没登录就退出，或者服务器在他登录前停止，下次登录后仍会回到原来的位置。位置记在 `pending-returns/` 里。
- 没有开启登录出生点时，登录后不再把已被传送走的玩家拉回去。
- 数字键盘增加了 0 键；快速双击不会多输入一位。
- 玩家重新进服后，不再出现上一次留下的登录提示。
- 用 `/recover` 找回密码成功后算作一次登录。
- 日志里 `/regs` 的参数也会遮住。
- 网页注册创建账号出错时，会提示玩家再执行一次 `/panel`。
- 数据库出错时，`/login` 登录和邮箱绑定会停下，并告诉玩家出错了，不再显示成功。

### v3.0.0 (2026-12-06)

- 需要 Paper 26.3、Java 25 和 UltiTools-API 7.1.0 或更高版本。
- 提示文字按每个玩家的语言显示，不再把自带文字写回 `login.yml`。旧的 `lang/` 改动不会自动导入，请搬到 `messages/<语言>.yml`。
- 命令参数开头的双引号现在表示引住一段文字。以双引号开头的旧密码需要由管理员重置。
- 在数字键盘上快速点击时，每一下都算数。

### v2.1.0 (2026-11-09)

- 需要 UltiTools-API 6.3.1 或更高版本；Minecraft 1.21 之前的服务器需要 6.4.0 或更高版本。
- 2.0.0 的 `/panel` 在 UltiTools-API 6.3.1 及以后的版本上不能用，从这个版本起恢复。
- 在网页上取消后，链接立即作废；重新执行 `/panel` 获取新链接。请求太频繁或不能在这里登录时，会有对应的提示。
- 设置了 `max-register-per-ip` 时，先检查数量，再生成链接。
- `/setpassword` 的提示说明了它是连不上 UltiCloud 时用的备用密码。
- 发往 UltiCloud 的命令记录里，密码参数会被遮住。
- 修复未登录玩家可能从方块边缘掉下去的问题。

### v2.0.0 (2026-10-22)

:::tip
以下是当时的说明。其中关于 `lang/` 文件、以及自带文字写入 `login.yml` 的内容只适用于 UltiTools 6.x；现在的做法见[自定义提示文字](#自定义提示文字)。
:::

#### 新增

- `/setpassword <新密码> <确认>`（别名 `/setpw`）为通过 `/panel` 在网页上创建的账号设置第一个游戏密码。仅在玩家已登录且账号没有游戏密码时可用，密码规则与 `/register` 相同；之后即可用 `/login` 登录。已有密码的账号会被提示使用 `/changepassword`。

- 网页注册视同 UltiLogin 注册。名字在本服务器上没有 UltiLogin 账号的玩家在 `/panel` 页面上新建 UltiKits 账号后，游戏会为其创建一个没有游戏密码的 UltiLogin 账号、让其登录，并提示一次用 `/setpassword` 设置游戏密码。在设置游戏密码之前，无论输入什么 `/login` 都会拒绝该账号，且不计为密码错误。若玩家先在游戏内注册，则保留该账号不变。设置了 `max-register-per-ip` 时同样适用。在 `gui-mode.enabled: true` 下，这样的账号不会弹出任何数字都无法通过的数字键盘：进入服务器及每次再次提示时，玩家都会被告知用 `/panel` 登录，然后设置游戏密码。

- `/panel` 链接在网页上的每种结果都会在游戏内显示：网页取消、网页拒绝（附原因）、链接过期、登录成功，或服务器的 UltiCloud 凭据被拒绝（同时写入控制台）。未登录的玩家持有待处理链接期间，登录倒计时暂停；链接被取消、拒绝或过期后，按暂停时剩余的时间继续，绝不重新计满。其他限制保持不变。玩家离开服务器后其待处理链接作废，此后在网页上完成的登录不会让任何人登录。

#### 变更

- **登录封禁重构（UltiKits/UltiLogin#50）：** BOTH 改为按（地址、账号 UUID）组合计数并封禁，同一账号在其他地址不受该组合封禁影响；同一地址失败的不同账号数达到 `max-login-attempts` 时另封禁整个地址。成功只清除自身组合计数，不清除地址集合。IP 模式成功不再清除共用地址计数，修复成功登录清零绕过；IP 计数和 BOTH 的每个地址集合成员在最近一次失败的 `lockout-duration` 秒后过期。未封禁的 UUID/组合计数仍只在自身成功或对应封禁到期时重置。新文件或缺少键时默认 BOTH；现有值（含 IP、小写 uuid）逐字节保留，无效值只警告并在内存回退到 BOTH。已识别的旧出厂注释更新，自写注释不覆盖。

- **`/panel` 要求服务器先登录 UltiCloud。** 创建和轮询链接都使用服务器所有者的凭据；没有匿名回退，也不为旧插件保留宽限期。服务器未登录时不生成链接，玩家会被提示请服主在控制台执行 `ulticloud login`。创建失败会按剩余时间静默恢复登录倒计时，不会重新给予完整超时。凭据被拒绝（HTTP 401/403）时会在游戏内及控制台提示，绝不改用无凭据请求重试。仅打开链接不会让玩家登录：网页会要求输入关联账号的密码、使用该账号让其记住的设备（点击一次）、由已登录账号确认（仅限已在游戏内登录的玩家），或新建账号（仅限没有 UltiLogin 账号的名字）。已有 UltiLogin 账号、但既未在游戏内登录也未关联的名字会被拒绝，直到玩家先执行一次 `/login`。正常网站账号登录、浏览器链接验证／完成／取消，以及游戏 `/login` 均保留。

- UltiLogin 2.0.0 需要 UltiTools-API 6.3.0 或更高版本，`plugin.yml` 中的 `api-version` 从上一个发布版本 1.0.0 的 `620` 提高到 `630`。更早的框架无法加载本模块；请先升级 UltiTools，再安装本模块。新的模块 JAR 需要重启服务器，`/ul reload` 只会重载配置（UltiKits/UltiTools-Reborn#544）。

- `plugin.yml` 现在声明 `identify-string: ultilogin`，即本模块在 UltiCloud 模块目录中的条目键。框架的更新检查和 `/upm update` 会跳过未声明该键的模块，因此本模块现在会参与两者：带有同一键的更高发布版本会在启动时提示，并可用 `/upm update` 安装（UltiKits/UltiTools-Reborn#474）。

- `config/login.yml` 中的 `max-register-per-ip` 出厂值由 `3` 改为 `0`（不限制同一 IP 的注册数）。许多玩家可能共用同一个公网 IP（运营商级 NAT，在中国大陆以及移动网络、校园网中很常见），限制可能导致正常玩家无法注册；该键上方的注释现已写明这一点。只有缺少该键的文件才写入新默认值：文件中已有的值（包括 `3`）保持不变，只替换旧版本写在其上方的注释。设置限制后，它同样适用于通过 `/panel` 在网页上创建的账号：网页会显示注册成功，但游戏内拒绝创建账号，玩家会看到 IP 上限提示。

- `config/login.yml` 中的 `allowed-commands: []`（或 `~`）不再让未登录玩家的所有命令都被拒绝。该设置声明了 `@NotEmpty`，自 UltiTools 6.3.0 起框架把此类列表的空值视为不可用：模块改用出厂列表（`login, l, register, reg, panel, regs, recover`），并记录一条 WARNING，写明 `allowed-commands`、你写下的值与该默认值；文件保持你写的原样。此前 `[]` 按空列表加载，连 `/login` 与 `/register` 也会被拒绝；`~` 会使用默认列表，但文件会被改写。想放行更少的命令，请逐条列出；想放行更多，请追加（UltiKits/UltiLogin#52）。

- `config/login.yml` 中的消息与标题设置——三个界面标题（`gui-mode.title-login`、`gui-mode.title-register`、`gui-mode.title-confirm`）与二十一条消息（`messages.register-prompt`、`register-prompt-gui`、`login-prompt`、`login-prompt-gui`、`register-success`、`login-success`、`already-logged`、`not-registered`、`already-registered`、`password-mismatch`、`password-too-short`、`password-too-long`、`timeout-kick`、`account-locked`、`attempts-remaining`、`gui-password-invalid`，以及 `messages.admin.password-reset`、`force-login`、`unregister`、`player-not-found`、`account-not-found`）——在模块启动时按服务器语言写入，文件内容即模块显示的内容；此前它们是写死的中文，`language: en` 对它们不起作用。仍为内置文本（任一语言的内置文本，或旧版本的出厂默认值）的设置会跟随 `language`：模块启动或执行 `/ul reload` 后改写为当前语言的文本。你改过的设置保持不变。若想保留内置文本又不让它跟随语言，请至少改动一个字符（UltiKits/UltiLogin#20）。写入的是本模块的内置文本：请在 `config/login.yml` 中修改这些设置；修改已解压的语言文件不会改变它们（旧版本同样从不从语言文件读取它们）。

- `language: en` 现在对本模块显示或记录的全部内容生效：`/login`、`/register`、`/changepassword`、`/logadmin`、`/panel` 的帮助，`/changepassword` 与 `/logadmin` 的回复，`/logadmin info` 信息块，IP 注册数达到上限时的拒绝提示，会话自动登录提示，登录与注册数字键盘（物品名称、说明、确认步骤与注册失败提示），七个命令描述以及控制台日志。其中大部分原先在任何语言下都是写死的中文，而语言文件中其实已有其中许多内容的无人读取的英文文本；控制台日志原先写死为英文，现在也跟随 `language: zh`（UltiKits/UltiLogin#20）。

- 登录与注册数字键盘的按钮现在在任何语言以及你自定义的标题下都能正常使用；键盘如何识别见 `### Fixed` 中 UltiKits/UltiLogin#35 一条。此前的识别方式是物品栏标题是否包含"密码"、"登录"或"注册"：标题不含这些词的键盘会取消每一次点击——标题跟随 `language` 后英文标题也会如此；而其他插件的物品栏只要标题恰好含有其中一个词，未登录的玩家就能在其中点击（UltiKits/UltiLogin#20）。

- `/recover <验证码> <密码> <确认密码>` 输错验证码时，现在会显示剩余尝试次数，例如 `验证码错误！剩余尝试次数: 2`。此前找回密码流程从未填入该值，直接显示占位符 `{COUNT}`；`/regs <验证码>` 一直是正常的（UltiKits/UltiLogin#21）。

- 未登录的玩家现在无法再为盔甲架穿脱物品、对实体身体的精确位置进行交互，也无法交换主手与副手的物品。此前这三种操作均可执行：登录保护已经拦截了普通的实体交互，但 Bukkit 通过各自独立的事件分发上述操作，因此原有的拦截从未收到它们。其中被报告并复现的是盔甲架穿戴——未登录玩家成功把一个方块装备到盔甲架上，其手持物品数量随之减少一个。

- 登录前书写告示牌现在会被拒绝。其他插件可以为尚未登录的玩家打开告示牌编辑界面，这一路径不经过该玩家自身的任何交互，因此此前没有任何拦截。除写入之外，打开编辑界面本身也会被拒绝。

- 登录前书写成书现在会被拒绝。未登录玩家确实能打开成书编辑界面——该界面由客户端自行打开，不询问服务器，因此任何拦截都无法阻止它打开——写入随后会独立到达服务器，而此前没有任何拦截。编辑界面仍会打开，但输入的正文与签名不再产生任何效果，成书保持空白。

- 以下操作在登录前同样会被拒绝，但并未证实存在可触发的路径，也可能本就不存在：在物品栏内拖拽物品、中键取物、将手持物品与装备栏互换，以及配方书点击。此处选择明确拒绝，而不是继续依赖"其他拦截使其无法触发"这一预期（UltiKits/UltiLogin#24）。

- 执行 `/upm uninstall UltiLogin` 后，本模块的命令（`/login`、`/register`、`/changepassword`、`/logadmin`、`/recover`、`/regs`、`/panel`）现在会被真正移除，其 `LoginProtectionListener` 监听器也不再触发。此前本模块用一个只打印日志的方法替换了框架的卸载方法，因此两者都会一直保持生效，直到服务器重启（UltiKits/UltiLogin#29）。

- 设置 `security.max-login-attempts: 0`（不限制尝试次数）时，输错密码现在回复“密码错误！请重试。”，不再在实际未封禁时声称账号已锁定。该回复取自本模块语言文件的 `wrong_password`，跟随 `language`。设置次数上限时，输错密码会显示剩余次数，只有实际达到封禁条件时才显示 `messages.account-locked`（UltiKits/UltiLogin#23）。

#### 移除

- 移除 `lang/en.yml` 与 `lang/zh.yml`。框架只读取 `lang/en.json` 与 `lang/zh.json`，两个 YAML 文件中的每一条都是同语言 JSON 文件中某一条的副本，因此修改它们从未产生任何效果。若你在磁盘上自定义过 `lang/*.yml`，请把这些修改放进自定义语言文件，而不是官方的 `lang/*.json`：在同一 `lang/` 目录中把官方文件复制为以其语言代码加连字符开头、扩展名不变的文件（例如 `lang/zh-myserver.json`），并在 `plugins/UltiTools/config.yml` 中设置 `language: zh-myserver`。在官方文件中做的修改会在每次启动和模块重载恢复该文件时被撤销，只保留在其 `.bak` 中（UltiKits/UltiTools-Reborn#616）。

- 移除 `email_bind_reward` 与 `panel_auth_success` 两个语言条目。从未有代码读取它们，因此移除它们不会改变玩家看到的任何内容。

- 移除本模块卸载时输出的"UltiLogin 已禁用！"控制台行、`/ul reload UltiLogin` 时输出的 "UltiLogin 配置已重载！"控制台行，以及未被读取的 `login_disabled`、`login_reloaded` 语言键。UltiTools 6.3.0 会为每个模块输出一行重载日志（`Module 'UltiLogin' reloaded.`）。重载仍会像以前一样把 `login.yml` 重新读入运行中的模块：此前本模块的重载方法已先调用框架的重载方法完成这一步（UltiKits/UltiLogin#29）。

- 移除 `config/login.yml` 中的 `messages.wrong-password` 设置项。它在任何版本中都从未生效：没有任何代码读取它，修改它从未改变玩家看到的内容。现在新增的"密码错误"回复（见 `### Fixed`）改为从本模块的语言文件读取文本——`config` 文件夹旁 `lang/<语言>.json` 中的 `wrong_password` 条目——因此会跟随服务器的 `language` 设置，要自定义它，请把官方语言文件复制为以其语言代码加连字符开头的文件（例如 `lang/zh-myserver.json`），在副本中修改 `wrong_password`，并在 `plugins/UltiTools/config.yml` 中设置 `language: zh-myserver`；直接修改官方文件的改动会在下次启动或模块重载时被恢复，修改过的文件保留为 `.bak`（UltiKits/UltiTools-Reborn#616）。从旧版本升级的服务器，其 `login.yml` 中仍会保留该键，因为框架从不删除运维文件中的键；只要该键还在，本模块会在启动时以及每次重载本模块时（`/ul reload` 或 `/ul reload UltiLogin`）记录一条警告，指出文件与键名，直接删除该键即可（UltiKits/UltiLogin#23）。

#### 修复

- 密码不再以明文进入服务器日志。Paper 会把玩家输入的每条命令写入控制台和 `logs/latest.log`，UltiTools-API 6.3.0 还会把控制台同步到 UltiPanel 面板日志流，因此 `/login`、`/register`、`/changepassword`、`/setpassword`、`/recover` 和 `/logadmin reset`（含所有别名）过去会连同密码一起被记录。现在模块启用期间，服务器 Log4j 根日志器上的过滤器会把这些命令的参数替换为 `******`（`Steve issued server command: /login ******`），不区分大小写、带任何命名空间前缀均可；其他命令照常记录，模块卸载时过滤器随之移除。有两条路径未覆盖，已写入"已知限制"：通过面板远程控制台发送的重置，以及在控制台执行 `logadmin reset` 时的回复（UltiKits/UltiLogin#57）。

- 失败登录次数现在按 `security.lockout-type` 所封禁的对象计数。使用 `UUID` 时按账号计数：一个账号被封禁后，同一地址上的其他账号不再只差一次输错就被封禁，一个账号输错密码也不再算到另一个账号头上；`messages.attempts-remaining` 同样按账号。使用 `IP` 时仍按地址计数（同一地址背后的账号共用，设计如此）。使用 `BOTH` 时按（地址、账号 UUID）组合计数，另统计每个地址上失败的不同账号数，详见上面的登录封禁重构；显示的剩余次数按组合计数（UltiKits/UltiLogin#48、UltiKits/UltiLogin#45）。

- 账号记录已不存在时的写入，现在在所有存储类型上都按失败处理。多台服务器共用数据库时，另一台服务器的 `/logadmin unregister` 恰好发生在本模块读与写之间，过去这次写入会悄悄落空。六处写入（登录、面板登录、`/changepassword`、管理员重置密码、找回密码重置、绑定邮箱）现在都会先输出该处原有的错误日志，再附上“已存储的账号记录已不存在，未写入任何内容”，并沿用该处对失败写入原有的结果：管理员或找回重置不会给出新密码，`/changepassword` 不会改动任何内容；登录、面板登录和绑定邮箱则和写入失败时一样继续（绑定丢失的玩家仍会被告知绑定成功并领取奖励）（UltiKits/UltiLogin#47）。

- `config/login.yml` 与 `config/email.yml` 中各配置项上方的注释（分别 42 条和 8 条）现在取自模块的语言文件：`language: en` 的服务器全新安装时写入英文注释（此前所有语言下都写入纯中文注释）。框架在这些项上写下的注释（包括旧版本写下的中文注释，`security.lockout-type` 上方的旧注释也在内，UltiKits/UltiLogin#51）会在下次启动时、以及你修改 `language` 并执行不带参数的 `/ul reload` 后切换为服务器语言；配置值不变，你自己写的注释保持原样（UltiKits/UltiTools-Reborn#611）。`security.lockout-type` 上方的注释同时写明各类型计数和封禁的对象（见失败登录次数一条）（UltiKits/UltiLogin#46、UltiKits/UltiLogin#45）。

- 关于本版本已不再读取的配置项的控制台警告现在按原样给出文件路径：此前路径先于 `{KEY}`、`{REASON}` 占位符插入，安装目录名含这两个占位符的服务器会看到不存在的路径。现在同一行的所有占位符一次性替换（与 UltiKits/UltiMail#37 相同的修复）。

- 插件 NPC 不再被当作未登录玩家：带有 Citizens 等 NPC 插件所设 `NPC` 元数据的玩家型 NPC 不受登录保护的任何限制——可以受伤、乘骑和移动，也不会收到登录提示或因超时被踢出。此前这样的 NPC 无敌、无法乘骑，行驶中的载具还会让其下车（UltiKits/UltiLogin#42）。

- 在 `security.lockout-type: UUID` 下，封禁到期后玩家重新获得完整的 `security.max-login-attempts` 次机会。此前失败计数被保留，封禁结束后第一次输错密码就会立即再次锁定（UltiKits/UltiLogin#38）。

- `config/login.yml` 中无法使用的 `security.lockout-type`（忽略大小写及两端空格后，仍不是 `IP`、`UUID` 或 `BOTH` 的值）现在仅在内存中回退到 `BOTH`。模块在启动和 `/ul reload` 时会在控制台警告中原样引用该值，文件不变。此前无法识别的值会关闭登录封禁，而密码错误的回复仍称账号已被锁定（UltiKits/UltiLogin#37）。

- 注册窗口（`gui-mode.enabled: true`）在输入第一次密码后会显示 `gui-mode.title-confirm`，密码不一致后重新显示 `gui-mode.title-register`：页面以新标题重新打开窗口，已输入的内容保留。此前标题只被记录，已打开的窗口仍显示最初的标题，两个阶段看起来一样（UltiKits/UltiLogin#25）。

- 未登录玩家不能再在登录界面整理自己的背包。登录或注册数字键盘打开时，玩家自己背包那几行的点击此前是被允许的，因为键盘是按整个窗口的标题识别的，而窗口包含玩家自己的背包行。现在按打开的是哪个窗口识别——本模块自己的登录或注册页面，无论标题如何——并且只允许点击键盘本身；标题看起来像键盘的其他物品栏不再对未登录玩家打开（UltiKits/UltiLogin#35）。

- 未登录玩家不能再被载具带着移动。此前矿车乘客、船的第二座乘客、被铁轨或水流带着走的玩家会在未登录状态下跨方块移动，因为只有操控载具的玩家会被拦住；坐在行驶中的矿车里下线的玩家重进时会被放回矿车并继续移动。现在未登录玩家不乘坐任何载具：上载具被拒绝，坐着下线的玩家重进后一刻会被请下载具（载具留在原处），登录被撤销时会下载具，行驶中的矿车或船会让这样的乘客下车。登录后可以重新上载具（UltiKits/UltiLogin#41）。

### v1.0.0 (2026-02-15)

首次发布，包含登录验证系统的核心功能。

- 新增：玩家注册和登录，支持命令模式和 GUI 数字键盘模式
- 新增：SHA-256 + Salt 密码加密存储
- 新增：IP 会话保持（同一 IP 短期重连免登录）
- 新增：登录超时自动踢出
- 新增：登录前全操作保护（移动、聊天、破坏、交互等全部阻止）
- 新增：未登录时失明效果
- 新增：未登录时传送到指定出生点
- 新增：登录失败锁定机制（支持 IP / UUID / BOTH 封禁）
- 新增：同一 IP 注册数量限制
- 新增：修改密码命令（`/changepassword`）
- 新增：管理员命令（重置密码、强制登录、删除账号、查看信息）
- 新增：GUI 数字键盘登录模式（可选）
- 新增：邮箱绑定（`/regs <邮箱>`）和验证码验证
- 新增：邮箱密码找回（`/recover`）
- 新增：邮箱绑定奖励（可配置命令奖励）
- 新增：临时邮箱域名黑名单
- 新增：UltiCloud 面板集成（`/panel` 命令）
- 新增：登录前允许命令白名单
- 新增：所有消息可自定义（配置文件中的 messages 部分）
- 新增：中英文双语支持
