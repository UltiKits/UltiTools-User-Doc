# UltiMail - 游戏内邮件系统

用 UltiMail 给玩家留言或寄物品，对方离线也能寄。读信和领附件是两步，读过信不代表物品已经进了背包。

<div class="module-gallery">

![六封邮件中有两封未读，部分邮件标有待领取](/images/modules/gallery/ultimail-1-inbox-zh.webp "收件箱同时标出未读邮件和待领取的附件。")

![Luna 的信下方列出橡木原木、灯笼和绿宝石](/images/modules/gallery/ultimail-2-read-zh.webp "Luna 的来信下方有一次领取三组附件的按钮。")

![附件区放有三组物品，底行中央是纸张](/images/modules/gallery/ultimail-3-attach-zh.webp "用 /sendmail 选择多组附件需要 ultimail.admin.multiattach 权限，默认仅 OP 拥有。")

</div>

::: warning 从旧版本升级？
先看[升级](#升级)。升级前要先停服并备份。
:::

## 功能概览

玩家能在游戏里查看收件箱和发件箱。默认情况下，登录后有未读信就会收到可点击的提醒。管理员还可以群发通知，或给离线玩家寄一封回归邀请。

## 安装

先安装 [UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/latest) 7.15.0 或更高版本。下面两种方式选一种。

- **游戏里安装**。管理员（OP）执行 `/upm install ultimail`，由 UPM 选择兼容版本。用 `/upm pending` 核对，再重启服务器。
- **手动安装**。停服，把 [UltiMail 发布页](https://github.com/UltiKits/UltiMail/releases/latest)的 JAR 放入 `plugins/UltiTools/plugins/`，再开服。

输入 `/ul list`，确认出现 `UltiMail` 和版本号（本页用 5.1.1）。换 JAR 必须重启。

## 快速开始

准备 Alex 和 Steve 两个普通玩家，Steve 至少要进过一次这台服。先[授予收发权限](#权限节点)。

### 寄信和读信

1. Alex 输入 `/sendmail Steve 谢谢`，等提示再写正文。看到「正在查找玩家 Steve……」就稍等。找不到人时发送会停止。
2. Alex 在聊天栏直接输入 `出生点见`，不加斜杠，这就发出去了。不想发就改输 `cancel`。成功发出后才开始计算冷却，默认要等 10 秒才能再寄。
3. Steve 输入 `/mail inbox`，找到 Alex 寄来的「谢谢」，看清编号。如果是 1，就输入 `/mail read 1`，应看到「出生点见」。Alex 可用 `/mail sent` 查发件箱。

### 寄出和领取附件

1. Alex 主手拿 1 个苹果，输入 `/sendmail Steve Snack attach`。查找收件人期间别换物品，换了就不会发。
2. 看到正文提示时，确认苹果已从手中取走。在聊天栏输入 `Apple`。普通玩家寄出的是主手里的**一整叠**。有 `ultimail.admin.multiattach` 权限时，会改为打开[物品选择界面](#附件与附带命令)。
3. Steve 再输入 `/mail inbox`，找到「Snack」，核对编号并读信。背包留 1 格，假如编号为 1，执行 `/mail claim 1`。核对背包多了 1 个苹果，收件箱显示已领取。再领一次不会多拿。

**编号以最近一次 `/mail inbox` 列出的为准。** 有新信时，刷新列表后顺序可能会变。重新登录后也要重新列一次。背包满了先[腾空位再领](#q-领取附件时背包满了怎么办)。无法确认是否送达时先查日志，别重复寄。

![Alex 在正文提示后输入 Apple，聊天栏显示邮件已发送给 Steve](/images/modules/ultimail-sent-zh.webp "Alex 发送的是正文 Apple。附件来自输入命令时主手里的苹果。")

![Steve 的收件箱把 Snack 列为第 1 封，正文下方提示用 /mail claim 1 领取](/images/modules/ultimail-letter-zh.webp "读信后，苹果仍在信里。按这次列表里的编号领取。")

### 用界面读信

输入 `/mail read`，后面不带编号。

选择邮件查看全文。打开收件箱里的邮件会标为已读，并触发尚未执行的附带命令。要拿到物品，请另点「领取附件」。加载[服务器材质包](/guide/essentials/module#dialog-panel)后，玩家看到页首所示的面板。未加载时会打开普通对话框，操作相同。

收件箱和发件箱面板会按本页最长的名字调整姓名列宽。把鼠标移到邮件所在行可查看完整名字。

收件箱和发件箱的邮件详情面板暂时用英文显示未自定义名称的附件，悬停可查看客户端语言对应的物品名。

客户端无法显示对话框时，用 `/mail inbox` 查编号，再用 `/mail read <编号>` 阅读或用 `/mail claim <编号>` 领取附件。用命令阅读时，邮件会标为已读，待执行的附带命令会直接运行，不会要求确认。`/mail sent` 可列出已发邮件，查看发件全文仍需对话框。

## 命令

### 玩家命令

下面的命令只能由玩家在游戏里执行。

| 命令 | 说明 |
|------|------|
| `/mail` | 显示帮助信息 |
| `/mail inbox` | 以文字列表查看收件箱 |
| `/mail read` | 打开收件箱 GUI |
| `/mail read <编号>` | 阅读指定编号的邮件（先执行 `/mail inbox`） |
| `/mail sent` | 以文字列表查看发件箱；没有删除发件箱邮件的命令 |
| `/mail sentgui` | 打开发件箱 GUI |
| `/mail claim <编号>` | 领取指定邮件的附件物品（先执行 `/mail inbox`） |
| `/mail delete <编号>` | 删除指定邮件（先执行 `/mail inbox`；需先领取附件） |
| `/mail delall` | 删除所有邮件（跳过有未领取附件的） |
| `/mail delread` | 删除所有已读邮件（跳过有未领取附件的） |
| `/sendmail <玩家> <标题>` | 发送文字邮件（会进入正文输入模式） |
| `/sendmail <玩家> <标题> attach` | 发送带物品附件的邮件 |

例如 `/mail read 3`、`/mail claim 1`、`/sendmail Steve 你好呀`、`/sendmail Steve 礼物 attach`。

命令别名：`/mail` 和 `/inbox` 等效；`/sendmail` 和 `/sm` 等效。

### 管理员命令

| 命令 | 说明 | 仅玩家 |
|------|------|--------|
| `/mail sendall <内容>` | 向其他所有进过服务器的玩家群发文字邮件 | 是 |
| `/mail sendall <内容> items` | 群发带附件邮件（打开物品选择 GUI） | 是 |
| `/mail recall` | 向当前不在线的玩家发送游戏内召回邮件 | 否 |
| `/mail recall <消息>` | 用自定义正文发送召回邮件 | 否 |

例如 `/mail sendall 服务器明天维护`、`/mail sendall 节日礼物 items`、`/mail recall 新版本上线了，快回来看看`。

`/callback` 和 `/callback <消息>` 与 `/mail recall` 作用相同。`/recall` 不属于 UltiMail：它是 UltiEssentials 的命令，用来把一名在线玩家带到你身边。

群发邮件不会发给执行命令的人自己，也不受 `max-content-length` 和发送冷却限制。群发邮件的标题取自提示文字 `mail.sendall.sent`，可以[自定义](#自定义提示文字)；群发完成后你看到的提示也用同一条文字。

自定义召回消息里可以使用 `{SERVER}`（服务器名称）、`{SENDER}`（发送者）和 `{PLAYER}`（收件玩家）。它只替换正文，标题仍取自配置中的 `recall.subject`。

### 权限节点

下表权限默认只有 OP 拥有。使用 [LuckPerms](/guide/essentials/permission) 时，在控制台输入以下命令。只允许玩家收信、领附件和管理邮箱时，只给第一项。

```text
lp group default permission set ultimail.use true
lp group default permission set ultimail.send true
```

| 权限 | 说明 | 默认 |
|------|------|------|
| `ultimail.use` | 使用邮件系统（收件箱、发件箱、阅读、删除等） | OP（需显式授权普通玩家） |
| `ultimail.send` | 发送邮件 | OP（需显式授权普通玩家） |
| `ultimail.admin.sendall` | 群发邮件给全服玩家；还需要 `ultimail.use` | OP |
| `ultimail.admin.multiattach` | 发送邮件时使用多物品附件 GUI（普通玩家只能附带主手物品） | OP |
| `ultimail.recall` | 使用召回功能；还需要 `ultimail.recall.admin` 或 OP 身份 | OP |
| `ultimail.recall.admin` | 让不是 OP 的管理员也能发送召回邮件，与 `ultimail.recall` 一起授予 | OP |

## 配置文件

配置文件路径：`plugins/UltiTools/pluginConfig/UltiMail/config/mail.yml`

```yaml
# 每封邮件最多附带物品数量（范围：1-54；选择界面最多放 45 叠）
max-items: 27

# 玩家登录时是否通知未读邮件
notify-on-join: true

# 登录通知延迟（单位：秒，范围：0-60）
notify-delay: 3

# 邮件标题最大长度（范围：10-200）
max-subject-length: 50

# 邮件内容最大长度（范围：50-5000）
max-content-length: 500

# 发送邮件冷却时间（单位：秒，范围：0-300）
send-cooldown: 10

# 邮件过期清理
expiry:
  # 已读邮件自发送起保留的天数（范围：0-365，0 为关闭）
  retention-days: 0

# 在线收件人收到新邮件的提示
messages:
  # 收到新邮件消息（{SENDER}=发件人名称）
  mail-received: "&e[邮件] &f你收到了来自 &a{SENDER} &f的新邮件！"

# ========== 召回玩家功能配置 ==========

recall:
  # 服务器名称，用于召回邮件显示
  server-name: "Minecraft服务器"
  # 游戏内召回邮件标题（{SERVER}=服务器名称）
  subject: "[{SERVER}] 回归召唤"
  # 游戏内召回邮件内容（{SERVER}=服务器名称，{SENDER}=发送者名称）
  content: "亲爱的玩家，{SERVER}想念你了！\n\n快回来看看吧，我们期待与你重逢！\n\n发送者: {SENDER}"
```

新文件中的四个文本设置（`messages.mail-received` 和 `recall` 下的三项）总是中文默认值，与服务器语言无关。只要你没有改过它们，显示时会自动翻译：新邮件提示使用收件人的语言，召回邮件使用 `language` 设置的语言（设为 `auto` 时使用 `fallback-language`）。文件内容不会被改写。改动任意一个字符后，就会原样显示你写的文字。

#### 配置项速查

| 键 | 类型 | 默认值 | 说明 / 范围 |
|---|---|---|---|
| `max-items` | number | `27` | 每封邮件最多附带物品数量（范围：1-54；选择界面只有 45 格，写得更大也最多放 45 叠） |
| `notify-on-join` | boolean | `true` | 玩家登录时是否通知未读邮件 |
| `notify-delay` | number | `3` | 登录通知延迟（单位：秒，范围：0-60） |
| `max-subject-length` | number | `50` | 邮件标题最大长度（范围：10-200） |
| `max-content-length` | number | `500` | 邮件内容最大长度（范围：50-5000） |
| `send-cooldown` | number | `10` | 发送邮件冷却时间（单位：秒，范围：0-300） |
| `expiry.retention-days` | number | `0` | 已读邮件自发送起保留的天数（范围：0-365，`0` 为关闭），见[自动清理旧邮件](#自动清理旧邮件) |
| `messages.mail-received` | text | `"&e[邮件] &f你收到了来自 &a{SENDER} &f的新邮件！"` | 收到新邮件消息（{SENDER}=发件人名称） |
| `recall.server-name` | text | `"Minecraft服务器"` | 服务器名称，用于召回邮件显示 |
| `recall.subject` | text | `"[{SERVER}] 回归召唤"` | 游戏内召回邮件标题（{SERVER}=服务器名称） |
| `recall.content` | text | `"亲爱的玩家，{SERVER}想念你了！\n\n快回来看看吧，我们期待与你重逢！\n\n发送者: {SENDER}"` | 游戏内召回邮件内容（{SERVER}=服务器名称，{SENDER}=发送者名称） |

### 自动清理旧邮件

默认情况下，邮件一直保留到玩家自己删除。要自动清理：

1. 先备份数据库或 UltiTools 的数据文件，被清理的邮件无法恢复
2. 把 `expiry.retention-days` 设为保留天数，例如 `90`
3. 执行 `/ul reload UltiMail`

服务器大约每分钟检查一次，保留期从**发信时**开始算。符合清理条件的邮件会同时从收件箱和发件箱消失。改回 `0` 可以停止清理，不能找回已删的信。

| 到期时的状态 | 处理结果 |
|---|---|
| 还没读，或还有附件没领、命令没执行 | 保留 |
| 已读，附件和命令都已处理完或原本就没有 | 永久删除 |

例如保留期设为 1 天，前天寄来的苹果还没领，信就还在。如果信已经读过，领完苹果后，下一次检查就可能删掉这封信。**领取不会重新计算保留期。**

### 自定义提示文字

登录时的未读邮件提醒、发送成功提示等文字写在 `plugins/UltiTools/pluginConfig/UltiMail/messages/zh.yml`（英文为 `en.yml`）。只写要改的条目，使用 MiniMessage 格式并保留占位符，例如：

```yaml
mail.notify.new_mail: "<yellow>你有 <count> 封未读邮件！"
mail.sent.confirmation: "<green>邮件已发送给 <receiver>！"
```

保存后执行 `/ul reload UltiMail`。做法见[自定义语言](/guide/essentials/language)。

## 使用教程

### 场景一：给朋友寄一封信

你想告诉朋友 Alex 明天一起挖矿：

1. 输入 `/sendmail Alex 明天挖矿`
2. 系统提示：*请输入邮件内容（输入 'cancel' 取消）：*
3. 输入：`明天下午三点老地方集合，记得带好钻石镐！`
4. 邮件自动发送，你会看到确认消息

Alex 不在线也能寄。只要 `notify-on-join` 开着，信还没读，下次登录就会收到未读提醒。

### 场景二：给朋友寄一把钻石剑

你想把一把钻石剑送给 Alex：

1. 把钻石剑拿在主手上
2. 输入 `/sendmail Alex 送你一把剑 attach`
3. 系统找到 Alex 后，从你的主手取走剑，然后提示你输入邮件正文
4. 输入随便一句话，比如 `用这把剑去打龙吧`
5. 邮件连同物品一起发送成功

Alex 收到邮件后，先执行 `/mail inbox` 查看编号，再用 `/mail claim 1`（假设是第 1 封）将剑领取到背包。也可以执行 `/mail read`，在界面中打开这封邮件，再点「领取附件」。

### 场景三：管理员群发维护通知

你是管理员，想通知全服明天维护：

```
/mail sendall 服务器明天凌晨两点维护，预计持续两小时
```

如果还想附带补偿物品给每个人，使用：

```
/mail sendall 维护补偿 items
```

系统会打开一个 45 格的箱子界面供你选择附件，实际最多放 `min(max-items, 45)` 叠（默认 27）；支持 shift-click 与拖拽。点击确认按钮即可群发；一件物品都不放时，发出的是纯文字邮件。带物品时，模块先存入第一封邮件，再取走物品，其余邮件在后台存入。确认后下线不影响群发，但会看不到最后的结果提示。没能全部发出时怎么办，见[群发没有全部发出](#broadcast-stopped)。

### 场景四：通过 GUI 管理邮件

1. 用 `/mail read` 打开收件箱，或用 `/mail sentgui` 打开只读的发件箱。每页最多 8 封。
2. 悬停查看时间和预览。收纳袋图标表示有待领附件，普通对话框用 ✉ 标记。
3. 选择邮件，翻页查看长正文和附件清单。领取前先腾出背包空间，在收件箱的邮件详情里点「领取附件」。
4. 点「返回列表」回到原页。要在聊天栏读信，先用 `/mail inbox` 查编号，再执行 `/mail read <编号>`。

### 场景五：召回长期不上线的玩家

服务器更新了大版本，想召回老玩家：

```
/mail recall 服务器大版本更新，新增了很多玩法，快回来看看吧！
```

系统会向当前不在线的玩家发送游戏内邮件，在线玩家会被跳过。玩家下次登录时会收到未读邮件提醒。不写消息时，正文使用配置中的 `recall.content`。

## 常见问题

### Q: 安装后不生效怎么办？

A: 检查以下几点：
- 确认已安装 UltiTools-API 7.15.0 或更高版本
- 确认 JAR 文件放在 `plugins/UltiTools/plugins/` 目录下（不是 `plugins/` 根目录）
- 检查服务器日志中是否有 `UltiMail 已启用！` 的信息
- 如果通过 `/upm install` 安装，需要重启服务器才能生效

### Q: 改了配置文件没效果？

A: 修改 `plugins/UltiTools/pluginConfig/UltiMail/config/mail.yml` 后，使用 `/ul reload UltiMail` 重载配置即可生效，无需重启服务器。数值超出范围时，启动会拒绝加载模块；重载时会拒绝这整个配置文件的变更，保留原运行值（同文件中其他有效改动也不会生效），不会自动改写文件。请先修正越界值，再重新执行重载。更换 JAR 仍需重启。

### Q: 权限怎么设置？

A: UltiMail 使用标准 Bukkit 权限系统，你可以通过任意权限管理插件（如 LuckPerms）来分配权限。例如：
- 允许所有玩家使用邮件：`ultimail.use` 和 `ultimail.send`（需显式授权普通玩家）
- 禁止某个玩家发送邮件：取消 `ultimail.send` 权限
- 允许管理员群发邮件：添加 `ultimail.use` 和 `ultimail.admin.sendall` 权限

### Q: 普通玩家能附带多个物品吗？

A: 不能。普通玩家使用 `attach` 参数时只能附带主手中的一叠物品，系统会自动从手中取走。拥有 `ultimail.admin.multiattach` 权限的管理员可以打开多物品选择界面，实际最多附带 `max-items` 与 45 中较小值的物品叠数，默认 27。

### Q: 邮件附件物品没领取就删除会怎样？

A: 不会发生。如果邮件包含未领取的附件物品，删除操作会被阻止，系统会提示你先领取附件再删除。批量删除操作（`/mail delall` 和 `/mail delread`）也会自动跳过有未领取附件的邮件。

### Q: 领取附件时背包满了怎么办？

每叠附件预留一个**空的背包储物格**，即使背包里已有同类物品也要留。提示写的是总共需要几格。检查没通过时，物品还在信里。腾好空位后重新执行 `/mail inbox`，核对编号再领。其他插件代领时，放不下的部分请到邮箱里找「退还的物品」。

![聊天栏依次提示缺一个空位、领取成功、附件已经领过](/images/modules/ultimail-claim-zh.webp "Steve 腾出一格后领到了苹果。再输一次领取命令，不会拿到第二个。")

::: warning 领取中途崩服怎么办
服务器先记领取，再发物品。核对玩家背包、退还邮件、原信状态和**所有共用数据库的服务器**上的日志。写入结果不明时先等数据库恢复。还能领取就不要补发。只发了一部分时，按邮件逐封查清缺了什么，只补一次。
:::

### Q: 召回功能需要 UltiLogin 吗？

A: 不需要。召回邮件会发给服务器认识的所有玩家，以及已有邮件的收件人，当前在线的除外。

### 附件与附带命令

左下角的屏障取消选择，底行中央的纸显示已选组数和上限，右下角的绿宝石确认选择。附件选择器有 45 个附件格，但实际接收上限为 `max-items` 与 45 中的较小值，默认 27。支持从自己的背包 shift-click 及拖拽进附件区；超限会提示，物品仍在背包，底部按钮行不能放物品。使用 MySQL 时，一封邮件的物品数据最多 65,535 字节，装满东西的潜影盒之类的物品可能超出；超出时邮件会被拒绝，物品退回。

只有普通左键或右键点击才能确认或取消。用 Shift 点击仍可移入物品。

这些情况会归还附件：

- 没有确认就关闭选择界面，或模块被卸载
- 正文输入时取消（任意大小写的 `cancel`）、超过 120 秒或退出服务器
- 发送被拒绝，例如物品数据太大
- 确认时超出上限的物品

归还的物品先放回背包，放不下的掉在脚下。使用 UltiTools 7.10.1 或更高版本时，这些物品只有该玩家本人能捡起，建议更新 UltiTools。如果掉不出来（例如被别的插件阻止），或者玩家已经离开、服务器正在停止，放不下的物品会存进玩家自己的邮箱，邮件标题是 `退还的物品`。玩家在线时会收到提示，用 `/mail inbox` 查看编号，再用 `/mail claim <编号>` 领取。

**有两种情况不会归还附件**：

- 存储无法确认邮件是否已经存入。群发的第一封邮件也是这样
- 群发已经存入至少一封后停止，因为物品在已存入的邮件里

此时不要重发，先看服务器日志。群发的处理方法见下一节。

### 群发没有全部发出 {#broadcast-stopped}

`/mail sendall <内容> items` 分三种情况：

| 情况 | 物品 | 要做什么 |
|---|---|---|
| 物品无法附加，或存储拒绝了第一封邮件 | 当场退还给你 | 解决提示的问题后重新群发 |
| 已经存入至少一封后，停服或存储失败 | 不退还，因为它们在已存入的邮件里 | 已存入的邮件有效。只给日志名单里的玩家补发：先把 UUID 查成玩家名，再用 `/sendmail` 逐个发送，物品要另外准备 |
| 存储无法确认某一封有没有存入 | 不退还，记录在服务器日志里 | 管理员人工核对，见下 |

::: warning 重启后不会继续发送
群发中途停服或存储失败后，剩下的邮件不会再发，纯文字群发也一样。还有玩家没发到时，服务器日志里会有一条以 `The broadcast of <玩家>` 开头的警告，写明已确认存入几封；存入过至少一封时，还会列出没有收到邮件的玩家 UUID。带物品的群发在第一封就无法确认时，没有这条警告和名单，见下。

已经存入过邮件时，不要整个重新群发，否则已经收到的玩家会再收到一份。
:::

**存储无法确认时，怎么核对**：日志里有这封邮件的 ID、收件人和物品内容。先等数据库恢复，再查这封邮件在不在，因为 MySQL 可能很晚才写完。然后看日志里的 `confirmed deliveries`，它是在这封之前确认存入的封数：

| 带物品的群发 | 查到邮件在 | 邮件确实不在 |
|---|---|---|
| 第一封无法确认（`0/…`）。其他玩家都没有收到，日志里没有名单 | 这名收件人已收到，物品不要退还。给他以外的所有玩家逐个补发，不要重新群发，否则他会多得一份 | 没有人收到。先确认发送者身上没有这些物品，再退还给发送者，然后可以重新群发 |
| 中途某封无法确认（`1/…` 或更多）。前面的玩家已收到，后面没发到的在名单里 | 这名收件人已收到，不用补。只给名单里的玩家补发 | 把日志里的物品补给这名收件人，不要给发送者。再给名单里的玩家补发 |

无法确认的这名收件人不会出现在名单里，要按上表单独处理。日志里有物品内容，请像邮件数据一样保管。

数据库没有响应时，存入第一封带物品的邮件会让服务器停顿，与 `/sendmail` 一样。

邮件创建之前，这些物品只存在于内存中，服务器崩溃后无法恢复。

其他插件可以给邮件附带命令，阅读邮件时执行：

- 打开收件箱中的邮件就会触发待执行的命令，无需先领取物品
- 执行失败或不存在的命令会记入日志，不影响后面的命令，也不会重试
- 模块先记录「已领取」或「已执行」，再发物品或执行命令。记录失败会停止发放或执行。确认没写入才重试，结果不明时先核对存储状态和日志。
- 玩家在命令执行前下线，命令会在下次阅读这封邮件时执行

删除失败时会提示没有删除；批量删除会继续处理其余邮件，并分别报告成功数和未删除数。

### 已知限制与重载

使用 MySQL、数据库能连接但不响应写入时，停服可能变慢：停服时每有一次没发完的群发，或一封附带命令正要执行的邮件，都要等待一次写入，默认设置下约 30 秒，使用加密连接时最长约 60 秒。请不要提前强制结束。

标题末词 `attach`、群发正文末词 `items` 是附件开关；要以该词作为正文结尾，请换一种写法。只有开关、没有内容时不发送并显示帮助。把 `messages` 写成 `{}`、`~` 或 `null` 时，会使用默认文本并记录一条警告，而且 UltiTools 不再写入这个文件，因此缺少的其他设置（例如 `expiry.retention-days`）也不会自动补上。要恢复，让 `messages:` 的冒号后留空，或明确写出 `mail-received`。

执行 `/ul reload UltiMail` 会重新读取 `config/mail.yml` 和自定义提示文字，之后的邮件使用新值。修改 UltiTools 的 `language` 后，要执行不带参数的 `/ul reload`。新的 JAR 始终需要重启。

## 升级

请移除 `mail.gui.close` 和 3 个已停用的 `mail.lore.*` 键的自定义翻译。详见[翻译变更](https://github.com/UltiKits/UltiMail/blob/v5.0.0/CHANGELOG.md#500---2026-12-31)。

:::warning 备份的是 `plugins/UltiTools/`，不是 `plugins/UltiMail/`
UltiMail 的配置和自定义文字在 `plugins/UltiTools/pluginConfig/UltiMail/`。使用默认的 SQLite 存储时，邮件在 `plugins/UltiTools/sqliteDB/UltiMail.db`。UltiMail 不使用 `plugins/UltiMail/`。以前照 3.0.0 或 4.0.0 的迁移指南只备份了那个目录的，备份里没有这些文件，请重新备份。

先停服再复制。服务器运行时，最新的邮件可能还没有写进 `UltiMail.db`。
:::

1. 关闭服务器，备份整个 `plugins/UltiTools/` 目录；使用 MySQL 时同时备份数据库
2. 移走旧的 UltiTools 和 UltiMail JAR，放入新的 JAR
3. 多台服务器共用一个数据库时，把所有服务器上的 UltiMail 一起升级，因为旧版本可能覆盖新版本写入的邮件改动
4. 启动服务器，按控制台的警告清理不再使用的配置项

从 6.x 升级时，先看[升级到 7.x](/guide/upgrade)。再按你现在的版本检查：

- **从 3.0.0 或更早版本升级**：脚本、菜单和命令方块里的 `/recall` 要改为 `/mail recall` 或 `/callback`。召回不再发送真实电子邮件，请从 `config/mail.yml` 中删除整个 `email:` 部分，包括其中保存的密码
- **从 2.x 或更早版本升级**：旧的 `lang/` 自定义文字不再读取，改为写在 `messages/` 目录，见[自定义提示文字](#自定义提示文字)。旧文件在 `plugins/UltiTools/pluginConfig/UltiMail/lang/`，对应的新键名见[新旧键名对照表](https://github.com/UltiKits/UltiMail/blob/master/docs/migration-6x-to-7x.md)。升级后不能直接换回旧版本，要退回请恢复备份
- **配置里还有 `mail-expire-days`、`messages.new-mail` 或 `messages.mail-sent`**：这三项从未生效，每次启动和重载都会警告，直接删除即可。邮件过期改用 `expiry.retention-days`

使用默认的 SQLite 存储时，断电或操作系统崩溃可能丢失最后几条记录，例如刚发出的邮件或“附件已领取”的状态。要让每条记录都立即写入磁盘，在 `plugins/UltiTools/config.yml` 中设置 `sqlite.synchronous: FULL` 并重启。

## 更新日志

这里只列服主看得到的变化，完整说明见 [UltiMail 发布页](https://github.com/UltiKits/UltiMail/releases)。

### v5.1.1 (2027-01-01)

打开第二个附件窗口替换第一个后立即断线，两个窗口中未确认的物品都会在玩家存档前退回。确认和取消只接受普通左键或右键点击。收件箱和发件箱面板按页对齐姓名，遇到长名字会加宽这一列。需要 UltiTools-API 7.15.0 或更高版本。详见[完整更新说明](https://github.com/UltiKits/UltiMail/blob/v5.1.1/CHANGELOG.md#511---2027-01-01)。

### v5.1.0 (2027-01-01)

附件选择窗口左下角取消并退回物品，右下角确认选择。连点只会确认一次。中间的纸显示已选组数、上限和超限需退回的组数。需要 UltiTools-API 7.15.0 或更高版本。详见[完整更新说明](https://github.com/UltiKits/UltiMail/blob/v5.1.0/CHANGELOG.md#510---2027-01-01)。

### v5.0.0 (2026-12-31)

需要 UltiTools-API 7.15.0 或更高版本。打开收件箱中的邮件会标记已读并执行待执行的命令，物品附件需单独领取。详见[完整更新说明](https://github.com/UltiKits/UltiMail/blob/v5.0.0/CHANGELOG.md#500---2026-12-31)。

### v4.0.3 (2026-12-26)

需要 UltiTools 7.8.0 或更高版本。从 4.0.2 升级时，更换 JAR 并重启即可，设置和已有邮件不用改；从更早的版本升级，见[升级](#升级)。完整说明见 [GitHub Release](https://github.com/UltiKits/UltiMail/releases/tag/v4.0.3)。

- 其他插件替玩家领取附件、而背包放不下时，放不下的部分现在存进玩家自己的邮箱（邮件标题是 `退还的物品`）并提示玩家。只有存储拒绝这封邮件时才仍然掉在脚下，而且只有该玩家能捡起。`/mail claim` 和收件箱不变，仍会先检查空格
- `mail.returned.content` 和 `mail.returned.kept` 两条文字不再提到掉落。如果你在 `messages/<locale>.yml` 中覆盖过它们，请自行更新
- 给插件开发者：请在主线程调用 `MailService.claimAttachment` 和 `claimItems`。放不下时会产生一封新的未领取邮件，所以请只处理第一次领取之前取到的邮件列表。领取结果现在始终列出邮件中的全部物品和完整数量

### v4.0.2 (2026-12-25)

需要 UltiTools 7.8.0 或更高版本。从 4.0.1 升级时，更换 JAR 并重启即可，设置和已有邮件不用改；从更早的版本升级，见[升级](#升级)。完整说明见 [GitHub Release](https://github.com/UltiKits/UltiMail/releases/tag/v4.0.2)。

- `/mail sendall <内容> items` 先存入第一封邮件，再取走物品。存储拒绝第一封时，物品当场退还，不再丢失
- 存储无法确认第一封有没有存入时，物品仍不退还，记录在服务器日志里，需要人工核对
- 群发中途停服或存储失败时，日志会写明已存入几封，并列出没有收到邮件的玩家 UUID。重启后不会续发，见[群发没有全部发出](#broadcast-stopped)
- 数据库没有响应时，确认带物品的群发会让服务器停顿，与 `/sendmail` 一样
- 给插件开发者：物品无法附加，或存储拒绝第一封邮件时，`MailService.trySendToAll` 现在也返回 `false`，物品已经退还。请在主线程调用

### v4.0.1 (2026-12-25)

设置和已有邮件不用改。完整说明见 [GitHub Release](https://github.com/UltiKits/UltiMail/releases/tag/v4.0.1)。

- `/sendmail` 先查找收件人，找到后才让你输入正文、取走附件；找不到会马上提示
- 查找没有缓存的玩家名时，服务器不再卡住。查找期间换了主手的物品，邮件不会发送
- 退还的物品放不进背包、又掉不出来时，会存进玩家自己的邮箱，不再丢失
- 收件人删除召回邮件后，记录会从存储中移除，旧版本发出的召回邮件也一样。更新前已经删除的旧记录仍留在存储里，但不会显示

### v4.0.0 (2026-12-23)

- 需要 UltiTools 7.8.0 或更高版本。共用一个数据库的服务器要一起升级 UltiMail
- 召回命令改为 `/mail recall [消息]` 或 `/callback`，`/recall` 留给 UltiEssentials
- 召回只发送游戏内邮件，`email.*` 设置不再读取
- `/mail read`、`/mail claim`、`/mail delete` 的编号对应你最近一次用 `/mail inbox` 看到的列表；1000 及以上的编号显示为纯数字
- 在收件箱界面点击邮件，聊天栏显示全文
- 附件选择界面不放物品直接确认，会继续发送纯文字邮件；点击窗口外不再丢出光标上的物品
- 使用 MySQL 时，物品数据超过 65,535 字节的邮件在发送前就会被拒绝并退回物品
- 没有发件人的系统邮件可以由收件人删除
- 存储无法确认邮件是否存入、附件是否领取或命令是否执行时，不再继续发放或退回，详情写入服务器日志
- 点击带附带命令的邮件后马上下线，命令会在下次阅读时执行
- 默认的 SQLite 存储不再每次都立即写入磁盘，可设置 `sqlite.synchronous: FULL`
- 使用 MySQL 时，等待数据库回复默认 30 秒后超时，使用加密连接时最长约 60 秒，期间服务器可能停顿

### v3.0.0 (2026-12-06)

- 需要 UltiTools 7.1.0 或更高版本、Paper 26.3 和 Java 25
- 旧的 `lang/` 自定义文字不再读取，改为写在 `messages/` 目录
- 没有改过的文本设置在显示时自动翻译，配置文件内容不再被改写
- 群发时没有任何收件人，附件会退回
- 选择界面的附件上限不能再被超过
- 控制台不能再执行 `/mail` 和 `/sendmail`，会提示未知命令
- 升级前请备份，升级后不能直接换回旧版本

### v2.1.0 (2026-11-09)

- 新增 `expiry.retention-days`，可以自动清理旧的已读邮件，默认关闭
- Minecraft 低于 1.21 且 UltiTools 低于 6.4.0 时，模块拒绝加载，并提示更新 UltiTools

### v2.0.0 (2026-10-21)

#### 变更

- 本版本需要 UltiTools 6.3.0 或更高版本，并将 `plugin.yml` 中的 `api-version` 从 `620`（已发布的 1.1.0 的声明）
  提高到 `630`。更换模块 JAR 前请先升级 UltiTools；旧框架会在加载时拒绝本模块，并给出点名 `UltiMail` 的
  “UltiTools 版本过旧”警告。本模块使用的 `DataOperator.updateCounted` 在 6.2.1 至 6.2.5 的框架中不存在
  （UltiKits/UltiMail#7、UltiKits/UltiTools-Reborn#544）。

- `plugin.yml` 现在声明 `identify-string: ultimail`，即本模块在 UltiCloud 模块目录中的条目键。框架的更新检查和
  `/upm update` 会跳过未声明该键的模块，因此本模块现在会参与两者：带有同一键的更高发布版本会在启动时提示，
  并可用 `/upm update` 安装（UltiKits/UltiTools-Reborn#474）。

- `config/mail.yml` 中的消息与标题设置——新邮件提醒（`messages.mail-received`）、召回邮件使用的服务器名称
  （`recall.server-name`）以及召回邮件和电子邮件的文本（`recall.subject`、`recall.content`、`email.recall-subject`、
  `email.recall-content`）——在模块启动时按服务器语言写入，文件内容即模块显示的内容；此前它们是写死的中文，
  `language: en` 对新邮件提醒和召回邮件都不起作用。仍为内置文本（任一语言的内置文本，或旧版本的出厂默认值）的设置会跟随
  `language`：模块启动或执行 `/ul reload` 后改写为当前语言的文本。你改过的设置保持不变，因此你已改成自己服务器名字的
  `recall.server-name` 会原样保留。若想保留内置文本又不让它跟随语言，请至少改动一个字符（UltiKits/UltiMail#22）。
  写入的是本模块的内置文本：请在 `config/mail.yml` 中修改这些设置；修改已解压的语言文件不会改变它们（旧版本同样从不从
  语言文件读取它们）。新邮件提醒仍用 `{SENDER}` 表示发件人。

#### 修复

- 邮件的存储行在此期间被移除时，对该邮件的改动现在在所有存储类型上都按“未保存”处理。此前若管理员或共享数据库上的另一台服务器在玩家打开
  收件箱期间删除了某封邮件，点击该邮件仍会记为已领取，并从已不存在的邮件里发放附件、执行附带命令。现在领取会被拒绝
  （`Your claim could not be recorded, so nothing was given. Please try again.`），附带命令不会执行，并记录日志；标记已读和删除邮件
  同样记录日志。此前只有 JSON 存储会报告缺行，并且报的是错误（UltiKits/UltiMail#44）。

- 在收件箱（`/mail read`）中点击邮件时，邮件附带的命令现在在点击之后的下一个服务器 tick 执行，而不是在点击事件内执行。
  框架现在在命令被派发的当下就运行它，因此会开关界面的附带命令（`/kits`、其他模块的菜单、`/mail sentgui`）
  原本会在点击事件内执行，Paper 不允许这样做，可能失败或让收件箱处于异常状态。邮件仍然先于任何命令被记录为已执行，
  失败的命令仍会记录日志且不会中断后面的命令，命令仍按书写顺序且只执行一次。同一次点击中的附件领取现在先于命令执行，
  因此发放物品的附带命令不会再占用领取所需的背包格子。以命令形式输入的 `/mail read <序号>`
  不变（UltiKits/UltiMail#43）。

- `config/mail.yml` 的注释现在跟随服务器语言。此前有二十条注释（文件中的每个设置）只有中文，`language: en`
  的全新安装得到的文件注释是中文。现在每条注释都是一个语言文件键，框架每次写入文件时按服务器的 `language` 解析，
  `lang/en.yml` 与 `lang/zh.yml` 各有英文和中文条目。已有服务器上框架在这二十个设置上写下的注释（包括旧版本写下的中文注释）
  会在下次启动时、以及你修改 `language` 并执行不带参数的 `/ul reload` 后切换为服务器语言；设置值不受影响，你自己写的注释保持原样
  （UltiKits/UltiTools-Reborn#611）（UltiKits/UltiMail#42）。

- 附件选择界面现在支持从自己背包 shift-click 放入物品（放进第一个空的附件格），也支持拖拽放入附件区域；此前两者都会被拒绝，
  只能逐个点击放入。界面中的附件已达上限（`max-items`，最多 45）时，会增加附件的 shift-click 或拖拽会被拒绝并提示上限，物品留在背包中；
  对 `/sendmail … attach` 而言，该上限现在就是 `max-items`（默认 27），与发送时的检查一致，此前窗口允许 45 个。
  拖入底部按钮行仍会被拒绝（UltiKits/UltiMail#32）。该检查取代了一个永远不会触发的 shift-click 守卫（UltiKits/UltiMail#26）。

- 存储无法记录删除时，`/mail delete`、`/mail delall`、`/mail delread` 不再中途停止。`/mail delete` 会提示邮件没有被删除；
  `delall` 和 `delread` 继续处理其余邮件，报告已删除的数量，并另行提示有多少封因存储未能记录而没有被删除、仍在收件箱中。
  此前数据库错误会在部分邮件已删除后中断命令，玩家只看到通用错误（UltiKits/UltiMail#38）。

- 控制台日志和召回邮件中插入的值按原样显示：同一行的所有占位符一次性替换。此前，值中若包含后面的占位符会被再次替换——
  安装目录名含 `{KEY}` 或 `{REASON}` 的服务器，已移除配置键警告会给出不存在的路径；召回电子邮件发送失败时，错误文本含
  `{EMAIL}` 会显示错误的地址；`recall.server-name` 含 `{SENDER}` 或 `{PLAYER}` 时会在召回邮件中被替换（UltiKits/UltiMail#37）。

- 修复：邮件附件与附带命令先写入已领取记录再发放，记录写失败时拒绝领取，不再可以重复领取。存储无法记录领取时，`/mail claim`
  和收件箱界面会回复「领取记录无法保存，未发放任何物品，请重试。」且不发放任何物品；无法记录附带命令已执行时，一条命令都不执行，
  并提示读者重新阅读邮件。执行失败或被服务器报告为未执行（如未知命令）的附带命令会连同邮件和命令一起记入日志，不会再次执行，也不再阻止其后的命令。对无法读取的附件执行
  `/mail claim` 现在回复「这封邮件没有附件！」，而不是报告领取了 0 个物品；标记邮件已读时的存储错误会被记入日志，不再中断阅读。
  旧版本未执行完附带命令的邮件（命令中途失败或记录写入失败），下次阅读时会把这些命令再执行一次，之后不再执行。调用 `MailService` 的插件：
  `claimItems` 签名不变，被拒绝的领取返回空数组；新增的 `claimAttachment` 还能区分「被拒绝」与「无可领取」（UltiKits/UltiMail#31）。

- `/mail help` 现在会列出 `/mail sentgui`，而且每行帮助只显示一次命令，`/sendmail` 帮助中关于附件的那一行也是如此。
  此前这些行都会把命令打印两遍，因为语言文件里的帮助文本本身已经以命令开头（UltiKits/UltiMail#21）。

- `language: en` 现在对其他模块可通过 UltiMail 的邮件服务发送的未读邮件提醒生效（原先是写死的中文，UltiKits/UltiMail#21），
  也对 `/recall` 打印的全部内容生效——权限拒绝、进度与汇总行以及帮助——并对召回邮件和电子邮件的文本生效
  （UltiKits/UltiMail#22）。三个命令的描述（由 `/help` 显示）也跟随 `language`。

- 登录时的邮件提醒现在会显示真实的未读数量、`[Click to view]` 只有一对方括号，原先显示 `&` 代码的地方现在显示为颜色：
  此前它显示为 `&e[Mail] &fYou have &a{0} &funread mail(s)! [&e[Click to view]]`。点击它仍会打开收件箱
  （UltiKits/UltiMail#24）。

- 控制台上的启用日志现在跟随 `language`（它原先查找的是任何语言文件都没有的中文句子），`language: zh` 下登录提醒的
  悬停文本来自中文语言文件（UltiKits/UltiMail#28）。`language: zh` 也对原先写死为英文的控制台日志生效：读取、领取、
  执行命令、更新邮件或转换物品失败，召回电子邮件发送失败，`/recall` 找不到 UltiLogin 的提示、模块卸载时无法关闭附件选择界面（现在通过本模块自己的日志器输出），
  以及本版本不再读取的配置键的警告。它们的英文措辞不变，只是残留的 `messages.new-mail` 的警告不再说提醒会漏掉数量。

- 重载本模块（`/ul reload UltiMail`，或对所有模块执行 `/ul reload`）现在会重新读取 `config/mail.yml`
  并刷新语言文件，修改后的 `max-subject-length` 等配置无需重启即可对下一封邮件生效。此前本模块的
  重载方法替换了框架的重载方法且只输出一行日志，这两步都不会执行。UltiTools 6.3.0 还会在此时报告
  `@ConditionalOnConfig` 漂移并输出框架自身的模块重载日志（UltiKits/UltiMail#20）。

- 卸载本模块（`/upm uninstall UltiMail`）现在会先由框架注销命令，再注销监听器，本模块的命令会被真正移除，
  其监听器也不再触发。模块的卸载钩子会在监听器被移除之前归还打开着的附件选择界面中的物品。此前本模块的卸载方法替换了框架的卸载方法且只输出一行日志，
  因此执行 `/upm uninstall UltiMail` 后，其命令和监听器都会保持生效，直到服务器重启（UltiKits/UltiMail#20）。

- 放入附件选择界面的物品在未点击"确认"就关闭该界面时会被归还——该界面可由持有
  `ultimail.admin.multiattach` 的发送者执行 `/sendmail <玩家> <主题> attach`，或执行
  `/mail sendall <内容> items` 打开。此前直接关闭界面，放进去的物品就会消失。
  现在物品只会被归还一次，
  发送者背包放不下的部分会掉落在其脚下，而不再消失（UltiKits/UltiMail#27）。

- 另外三处归还邮件附件的位置现在同样会把放不下的物品掉落在发送者脚下，而不再销毁：点击"确认"时超出
  `max-items` 的部分、内容输入在未发送的情况下结束、以及服务器拒绝发送（例如收件人不存在）。此前这三处
  都会丢弃发送者背包容纳不下的物品（UltiKits/UltiMail#27）。

- 卸载本模块（`/upm uninstall UltiMail`）现在会在模块停止监听之前，把仍留在打开着的附件选择界面中的
  每一件物品归还发送者，并关闭该界面。此前这些物品会被销毁：归还物品的代码由容器关闭事件触发，而卸载
  模块会注销其监听器，因此不会有任何关闭事件到达它。放入该界面的物品在邮件创建之前只存在于内存中，
  所以事后也无从恢复（UltiKits/UltiMail#27）。

- 等在内容输入提示处的附件，现在只要该提示在邮件未发出的情况下结束就会被归还，无论以何种方式结束：
  输入任意大小写的 `cancel`、该提示 120 秒超时、发送者离开服务器，或由其他插件结束该提示。此前只有
  输入全小写的 `cancel` 才会归还。输入 `Cancel` 或 `CANCEL` 会走另一条路径结束该提示，既不输出任何
  提示也会销毁附件——因此手持一个铜锭、执行 `/sendmail <玩家> <主题> attach` 后输入 `Cancel` 的发送者，
  既拿不回铜锭，地上也没有掉落物，邮件同样不存在。现在上述每一条路径都会告知发送者发送已取消，而不再
  只有其中一部分会告知（UltiKits/UltiMail#27）。

#### 移除

- 从 `lang/en.yml` 与 `lang/zh.yml` 中移除 27 条从未被任何代码显示的条目：`gui_*` 翻页与按钮文字（页面使用 UltiTools 自带的）、
  `delete_confirm_*`（并不存在删除确认页面）、已被其他条目取代的 `send_*`（`input_content_prompt`、`mail_sent_success`、
  `error_no_item_in_hand`）、`attachment_gui_title`、`lore_subject`、`lore_items_count`、`error_no_permission`、
  `sendall_no_permission`（权限拒绝消息来自 UltiTools 自身）、`arg_number`、`arg_content` 与 `notify_mail_received`
  （新邮件提醒是 `config/mail.yml` 中的 `messages.mail-received`，其内置文本为 `mail_received`）；并从 `lang/en.yml` 中移除
  `notify_hover_hint`，登录提醒的悬停文本现在读取 `notify_hover_text`。

- 移除本模块在卸载与重载时输出的"UltiMail 已禁用！"与"UltiMail 配置已重载！"控制台行，以及未被使用的
  `mail_disabled`、`mail_reloaded` 语言键。UltiTools 6.3.0 会为每个模块输出一行重载日志
  （UltiKits/UltiMail#20）。

- 移除 `config/mail.yml` 中的 `mail-expire-days` 设置项（默认 `30`）。它在任何版本中都从未生效：没有任何代码
  读取它，本模块也没有任何形式的邮件过期，无论取值为何，邮件都会一直保留到玩家自行删除为止。邮件的行为不变。
  移除该设置项并不代表否决邮件过期功能：真正的实现需要决定的事情之一，是附件从未领取的邮件过期后如何处理，
  该功能请求由 UltiKits/UltiMail#34 跟踪（2.1.0 起提供 `expiry.retention-days`）。从旧版本升级的服务器，其 `mail.yml` 中仍会保留该键，因为框架从不删除
  运维文件中的键；只要该键还在，本模块会在启动时以及每次重载本模块时（`/ul reload` 或
  `/ul reload UltiMail`）记录一条警告，指出文件与键名，直接删除该键即可（UltiKits/UltiMail#23）。

- （以下 `lang/` 做法只适用于 UltiTools 6.x，7.x 请看[自定义语言](/guide/essentials/language)。）移除 `config/mail.yml` 中的 `messages.new-mail` 与 `messages.mail-sent` 设置项。二者都从未生效：没有任何代码
  读取它们，修改它们从未改变玩家看到的内容。玩家登录时的未读邮件提醒，以及发送者发出邮件后收到的确认消息，
  本来就从本模块的语言文件读取文本——`config` 文件夹旁 `lang/<语言>.yml` 中的 `notify_new_mail` 与
  `mail_sent_success` 条目——因此会跟随服务器的 `language` 设置。要自定义它们，请把官方语言文件复制为以其语言代码加连字符开头的文件
  （例如 `lang/zh-myserver.yml`），在副本中修改这些条目，并在 `plugins/UltiTools/config.yml` 中设置 `language: zh-myserver`；
  直接修改官方文件的改动会在下次启动或模块重载时被恢复，修改过的文件保留为 `.bak`（UltiKits/UltiTools-Reborn#616）。这两个条目的占位符与被移除的
  键不同：`notify_new_mail` 使用 `{0}`（旧键为 `{COUNT}`），`mail_sent_success` 以 `{RECEIVER}`
  （而非 `{PLAYER}`）表示收件人名称；照搬旧占位符的文本会被框架拒绝，并改用内置文本。登录提醒现在会把未读数量
  填入 `{0}`（UltiKits/UltiMail#24）。移除这些未使用的设置不会改变玩家看到的内容。
  同一段中的 `messages.mail-received`（在线收件人收到新邮件时看到的消息）会被读取，予以保留。从旧版本升级的
  服务器，其 `mail.yml` 中仍会保留这两个被移除的键；只要其中任一个还在，本模块会在启动时以及每次重载本模块时
  为它记录一条警告，指出文件、键名以及现在保存该文本的语言条目，直接删除该键即可（UltiKits/UltiMail#23）。

### v1.1.0 (2026-02-18)

新增：
- 收件箱/发件箱分页 GUI 界面
- 群发邮件功能（`/mail sendall`）
- 批量删除命令（`/mail delall`、`/mail delread`）
- 登录通知支持可点击消息（点击直接打开收件箱）
- 管理员多物品附件 GUI
- 命令执行 API（邮件可携带命令，阅读时自动执行）
- 玩家召回功能（`/recall`），支持游戏内邮件和 SMTP 电子邮件
- SMTP 电子邮件发送配置
- GameMailService 接口实现，供其他模块通过框架 API 发送邮件
- 完善的 i18n 国际化（中英文语言包）

以下基础功能也属于首次发布的 v1.1.0；本仓库没有单独发布过 v1.0.0：
- 基础邮件收发功能（发送、接收、阅读、删除）
- 物品附件支持（Base64 序列化存储）
- 登录时未读邮件通知
- 发件箱查看功能
- 发送冷却和长度限制
