<script setup>
import ManualDiagram from '../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# UltiEconomy - 经济系统

想让玩家在商店消费、互相转账或把钱存起来？用 UltiEconomy 管理现金和个人存款。新服默认不发利息。

<div class="module-gallery">

![余额查询显示现金 650、银行存款 350、总资产 1,000](/images/modules/gallery/ultieconomy-1-balance-zh.webp "输入 /money，一次查看现金、存款和总资产。")

</div>

::: warning 从旧版本升级？
先看[升级](#升级到最新版)。升级前要先停服并备份。
:::

## 安装方式

先装 [UltiTools](/guide/quick-start) 7.8.0 或更高版本，把 [Vault](https://www.spigotmc.org/resources/vault.34315/) 放在服务器的 `plugins/` 里。本页用 Java 25、Paper 26.3 build 258 和 UltiTools 7.18.0。需要记分板变量时再装 PlaceholderAPI（这套环境用 2.12.3）。

下面两种安装方式选一种。

- **用游戏命令**。管理员（OP）执行 `/upm install UltiEconomy`，用 `/upm pending` 核对，再重启服务器。在控制台输入时去掉开头的 `/`。
- **手动安装**。停服，从 [GitHub Releases](https://github.com/UltiKits/UltiEconomy/releases) 下载 `UltiEconomy-5.0.3.jar`，放入 `plugins/UltiTools/plugins/`，再开服。

用 `/ul list` 确认有 `UltiTools-Economy` 和版本号。到 `plugins/UltiTools/pluginConfig/UltiTools-Economy/config/` 找到 `config.yml` 和 `currencies.yml`。

:::warning 先定好主货币，再开服
主货币就是 `currencies.yml` 里写着 `primary: true` 的那一个，默认是 `coins`。有玩家账户以后就不能再换了，而玩家第一次进服就会建立账户。想用别的主货币，请在开服之前改好 `currencies.yml`，见[多货币文件与命令](#多货币文件与命令)。
:::

## 快速上手

在默认配置的测试服，用 Alex 和 Steve 两个新账号试一次。先在控制台[给普通玩家授权](#权限)。别用 OP 转账，默认免税，看不出差额。

### 查钱包

Alex 输入 `/money`。首次进服默认有 1,000 现金，银行里是 0。两项相加就是总资产。

### 存钱和取钱

1. Alex 输入 `/deposit 500`，再用 `/bank` 查存款，应有 500。
2. 输入 `/withdraw 150`，再用 `/money` 查看。现在现金 650、存款 350，总资产仍是 1,000，和页首图片一致。

![聊天栏依次显示存入 500、银行余额 500、取出 150](/images/modules/ultieconomy-bank-zh.webp "存取都成功后，银行里还剩 350。")

### 给另一名玩家转账

让 Steve 保持在线。Alex **只执行一次** `/pay Steve 100`。双方提示都显示 95，这是 Steve 实际收到的金额。两人再用 `/money` 查账。

| 账户 | 转账前 | 转账后 |
|---|---:|---:|
| Alex 的现金 | 650 | 550 |
| Steve 的现金 | 1,000 | 1,095 |
| 国库（管理员用 `/eco treasury` 查） | 0 | 5 |

转账税默认 5%。付款人有免税权限（默认包括 OP）时，对方收到 100。银行存款不变。没看清结果时，先[查双方账户](#管理员命令)，别重复转账。

<div class="module-gallery">

![Alex 收到转账 95 的提示，现金剩 550，存款仍为 350](/images/modules/gallery/ultieconomy-pay-zh.webp "Alex 付了 100。提示里的 95 是 Steve 收到的钱。")

![Steve 收到 Alex 转来的 95，现金变为 1,095](/images/modules/gallery/ultieconomy-receive-zh.webp "切到 Steve 的视角，核对到账金额和新余额。")

</div>

## 命令

所有命令均为玩家专用（标注"控制台可用"的除外）。

### 玩家命令

| 命令 | 说明 | 权限 |
|------|------|------|
| `/money` | 查看现金余额、银行存款和总资产 | `ultieconomy.money` |
| `/bank` | 查看银行存款余额 | `ultieconomy.bank` |
| `/pay <玩家> <金额>` | 转账现金给其他在线玩家 | `ultieconomy.pay` |
| `/deposit <金额>` | 将现金存入银行 | `ultieconomy.deposit` |
| `/withdraw <金额>` | 从银行取出现金 | `ultieconomy.withdraw` |

例如 `/pay Steve 500`、`/deposit 1000`、`/withdraw 500`。

命令别名：`/bal`（等同于 `/money`）、`/ck`（等同于 `/deposit`）、`/qk`（等同于 `/withdraw`）

:::tip
`/pay` 要输入对方完整的名字，不分大小写，对方必须在线。只输入名字的一部分会提示 `玩家不存在`。
:::

### 管理员命令

以下命令均支持控制台执行，目标玩家不需要在线。

下面的命令都需要 `ultieconomy.admin`。

| 命令 | 说明 |
|------|------|
| `/eco give <玩家> <金额>` | 给予玩家现金 |
| `/eco take <玩家> <金额>` | 扣除玩家现金 |
| `/eco set <玩家> <金额>` | 设置玩家现金余额 |
| `/eco check <玩家>` | 查看玩家的现金、银行存款和总资产 |

先执行 `/eco check Steve`。补差额用 `give` 或 `take`。**`set` 会把现金余额整个改成指定值**，银行存款不变。每次操作后再查一次。

目标玩家不在线、服务器也没有缓存他的名字时，这四个命令会在后台查名字，稍后才回复。只显示即时输出的面板或 RCON 客户端可能看不到这条回复，请用 `/eco check` 或控制台日志核对，不要直接重复执行。

目标要在线或以前进过这台服。离线模式下请按原大小写填写。连不上 Mojang 也可能只提示「玩家不存在」，没有额外日志。查询明确报错、等待时执行者离线或服务器停止，命令会取消，控制台会记下整条命令。以上情况都不改余额。

## 权限

下表权限默认只有 OP 拥有。用 [LuckPerms](/guide/essentials/permission) 时，在控制台执行前五行就能做完上面的例子。要让玩家开纸币才需要最后一行。

```text
lp group default permission set ultieconomy.money true
lp group default permission set ultieconomy.bank true
lp group default permission set ultieconomy.pay true
lp group default permission set ultieconomy.deposit true
lp group default permission set ultieconomy.withdraw true
lp group default permission set ultieconomy.note true
```

| 权限节点 | 说明 | 默认 |
|----------|------|------|
| `ultieconomy.money` | 查看自己的余额 | OP（需显式授权普通玩家） |
| `ultieconomy.bank` | 查看银行存款 | OP（需显式授权普通玩家） |
| `ultieconomy.pay` | 转账给其他玩家 | OP（需显式授权普通玩家） |
| `ultieconomy.deposit` | 存款到银行 | OP（需显式授权普通玩家） |
| `ultieconomy.withdraw` | 从银行取款 | OP（需显式授权普通玩家） |
| `ultieconomy.note` | 使用纸币命令（`/note`） | OP（需显式授权普通玩家） |
| `ultieconomy.admin` | 管理员经济操作（give/take/set/check 和国库 treasury） | OP |
| `ultieconomy.tax.exempt` | 用 `/pay` 转账时不交转账税 | OP |
| `ultieconomy.wealthtax.exempt` | 不交财富税（`inactive-days: -1` 时有例外，见[财富税](#财富税)） | OP |

两个免税权限默认 OP 拥有，所以 OP 一般既不交转账税，也不交财富税。想让某个 OP 也交税，请用权限插件把对应权限设为 `false`。

## 配置

配置文件路径：`plugins/UltiTools/pluginConfig/UltiTools-Economy/config/config.yml`

```yaml
# 新玩家初始现金余额
initial-cash: 1000.0

# 货币显示名称（保持 Coins 时，会按玩家语言显示为 Coins 或 金币）
currency-name: "Coins"

# 货币符号（显示在金额前面，如 $1,000.00）
currency-symbol: "$"

# 银行功能设置
bank:
  enabled: true          # 是否启用主货币的银行（关闭后 /bank、/deposit、/withdraw 不可用，存款保留，但不发利息）
  min-deposit: 100.0     # 最低存款金额
  max-balance: -1        # 银行余额上限（-1 表示无限制）

# 利息设置
interest:
  enabled: false         # 是否发放利息；主货币还需要 bank.enabled 为 true。升级旧文件的 true 不会被自动改为 false
  rate: 0.03             # 每次利息发放的利率（0.03 = 3%）
  interval: 1800         # 利息发放间隔（单位：秒，1800 = 30分钟）
  max-interest: 10000.0  # 单次利息上限（防止超大存款产生过多利息）

# 排行榜设置
leaderboard:
  update-interval: 60    # 排行榜刷新间隔（单位：秒）

# 转账税
tax:
  enabled: true
  transaction-tax:
    enabled: true
    rate: 0.05  # 5%；范围 0-1
    exempt-permission: "ultieconomy.tax.exempt"

# 财富税（默认关闭；tax.enabled 也必须为 true）
wealth-tax:
  enabled: false
  interval: 86400       # 每次收税的间隔（单位：秒，86400 = 24 小时，最小 60）
  inactive-days: 7      # 只收最近几天内上过线的玩家；-1 = 所有人
  exempt-permission: "ultieconomy.wealthtax.exempt"
  brackets:             # 税率档位，从低到高
    - above: 10000      # 超过 10000 的部分收 1%
      rate: 0.01
    - above: 100000     # 超过 100000 的部分收 2%
      rate: 0.02
```

### 配置项说明

| 配置项 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| `initial-cash` | 小数 | 1000.0 | 新玩家首次进入服务器时获得的初始现金 |
| `currency-name` | 字符串 | "Coins" | 货币名称，出现在消息和 Vault 查询中；保持默认值时按玩家语言显示为 `Coins` 或 `金币`，改过后所有人看到同一个名字 |
| `currency-symbol` | 字符串 | "$" | 货币符号，格式化金额时显示在数字前 |
| `bank.enabled` | 布尔值 | true | 是否启用主货币的银行（查询、存款、取款）；关闭后存款保留，但主货币不发利息 |
| `bank.min-deposit` | 小数 | 100.0 | 单次最低存款金额，低于此金额的存款会被拒绝 |
| `bank.max-balance` | 小数 | -1 | 银行余额上限，-1 表示无限制 |
| `interest.enabled` | 布尔值 | false | 是否发放利息；主货币还需要 `bank.enabled: true`；已有文件以其现值为准 |
| `interest.rate` | 小数 | 0.03 | 利率（每次发放时，利息 = 银行余额 × 利率） |
| `interest.interval` | 整数 | 1800 | 利息发放间隔，单位秒（1800秒 = 30分钟） |
| `interest.max-interest` | 小数 | 10000.0 | 仅正数限制单次利息；0 与 -1 均不设单次上限 |
| `leaderboard.update-interval` | 整数 | 60 | 排行榜数据缓存刷新间隔，单位秒 |
| `tax.enabled` | 布尔值 | true | 全部税收总开关（转账税和财富税） |
| `tax.transaction-tax.enabled` | 布尔值 | true | 转账税开关 |
| `tax.transaction-tax.rate` | 小数 | 0.05 | 税率，范围 0-1 |
| `tax.transaction-tax.exempt-permission` | 字符串 | `ultieconomy.tax.exempt` | 付款人免税权限 |
| `wealth-tax.enabled` | 布尔值 | false | 财富税开关 |
| `wealth-tax.interval` | 整数 | 86400 | 每次收税的间隔，单位秒，最小 60 |
| `wealth-tax.inactive-days` | 整数 | 7 | 只收最近这么多天内上过线的玩家；最小 1，-1 表示所有人，包括开启后还没上过线的免税玩家和 OP，见[财富税](#财富税) |
| `wealth-tax.exempt-permission` | 字符串 | `ultieconomy.wealthtax.exempt` | 财富税免税权限 |
| `wealth-tax.brackets` | 列表 | 10000 以上 1%，100000 以上 2% | 税率档位；`above` 从低到高排列，`rate` 为 0-1 |

- 利率与转账税率都要在 0 到 1 之间。填错会有警告，分别回退到 0.03 和 0.05。
- `interest.max-interest` 默认 10000，填 0 或 -1 都会取消单次上限。其他负数和无穷值会回退到默认值。要停发利息用 `interest.enabled: false`。
- `bank.max-balance` 只接受 -1 或正数。填 0 会警告并改成无限额。要关闭银行用 `bank.enabled`。
- 可删去旧的 `leaderboard.display-count` 和三个 `tax.wealth-tax.*` 键。排行榜名次写在占位符里。财富税要写在顶层 `wealth-tax`。

**关闭银行后，主货币也不发利息。** `bank.enabled: false` 时，已存入的钱会保留。重新设为 `true` 并执行 `/ul reload UltiTools-Economy` 后，从下一次发放起恢复利息，关闭期间的不补发。开着利息总开关时，其他货币还要看 `currencies.yml` 里各自的 `bank-enabled`。

### 多货币文件与命令

`plugins/UltiTools/pluginConfig/UltiTools-Economy/config/currencies.yml` 的完整出厂示例如下。主货币的名称、符号和钱包设置以 `config.yml` 为准，修改此处主货币同名设置不会覆盖它；不同值会在启动时警告。其他货币各有独立钱包；编辑此文件后重启加载，`/ul reload` 不会读它。

```yaml
currencies:
  coins:
    display-name: 'Coins'
    symbol: '$'
    initial-cash: 1000.0
    bank-enabled: true
    min-deposit: 100.0
    max-bank-balance: -1
    primary: true
```

写这个文件时注意：

- 必须有且只有一种货币写 `primary: true`，否则模块不启动。
- 还没有任何玩家账户时可以换主货币：停服，把 `primary: true` 移到新的货币下面，再启动。几台服务器共用数据库时，全部停掉，每台都改成一样。已经有玩家账户时不能换，换了 UltiEconomy 会拒绝启动，并在控制台说明该改回哪一种。
- 货币 ID 就是 `currencies:` 下面的键名，例如 `coins`。可以带下划线，也可以有大写字母，例如 `vip_points`。命令里要照原样写。
- 金额直接写数字，不要加引号。`initial-cash: 25` 有效，`initial-cash: '25'` 不会生效，会改用默认值并在控制台警告。

例如，在 `coins` 下面再加一种 `gems`：

```yaml
  gems:
    display-name: 'Gems'
    symbol: '◆'
    initial-cash: 25
    bank-enabled: true
    min-deposit: 10
    max-bank-balance: -1
```

`/money`、`/bank` 可追加货币 ID，`/pay`、`/deposit`、`/withdraw` 和管理员 give/take/set/check 也可在末尾追加货币 ID，如 `/money coins`、`/pay Steve 100 coins`。这里要填 ID，不是显示名称，而且区分大小写。coins 主货币与不带货币参数及 Vault 看到的是同一钱包。未知货币会在余额变动前被拒绝。

| 命令 | 权限 | 执行者 |
|---|---|---|
| `/note <amount> [currency]` | `ultieconomy.note` | 玩家 |
| `/note redeem` | `ultieconomy.note` | 玩家，手持纸币 |
| `/eco treasury` | `ultieconomy.admin` | 玩家或控制台 |
| `/eco treasury withdraw <amount> [currency]` | `ultieconomy.admin` | 玩家或控制台 |

例如 `/note 100 coins`、`/eco treasury withdraw 100 coins`。

- **开纸币。** `/note 100 coins` 从现金扣 100，换成一张纸币。背包装不下时不扣钱。
- **兑回现金。** 主手拿着纸币输入 `/note redeem`。也可以直接右键，右键不检查 `ultieconomy.note`，谁拿到都能兑。纸币印的是货币显示名，改名不影响旧币。移除货币后旧币会保留，加回该货币才能再兑。
- **国库取款。** `/eco treasury withdraw 100 coins` 会让国库减少 100，**不会**自动转到执行者的钱包。

::: warning 无法确认纸币是否扣款或到账
开纸币时可能已经扣钱却没有拿到纸币。兑换时可能已经到账但纸币还在手里。先停下，让管理员核对余额和日志，再决定是否重开、重兑或补钱。
:::

![Steve 先开出面值 100 的纸币，又兑回 100](/images/modules/ultieconomy-note-zh.webp "上面是开票，下面是手持同一张纸币兑换后的提示。")

### 财富税

财富税会定期从有钱的玩家那里收走一部分钱，存入国库。它默认关闭。开启步骤：

1. 打开 `config.yml`，确认 `tax.enabled` 是 `true`，再把 `wealth-tax.enabled` 改成 `true`。
2. 按需要调整间隔和税率档位。税率是**每次**收税的比例，间隔越短，收得越多。
3. 执行 `/ul reload UltiTools-Economy`。

第一次收税在开启后满一个间隔时进行（默认 24 小时）。收税规则：

- 按主货币的现金加银行存款计算，先扣现金，再扣银行。纸币和其他货币不计入。
- 各档只对超出的部分收税。默认档位下，有 200,000 的玩家每次交 2,900：前 10,000 不收，中间 90,000 收 1% 是 900，剩下 100,000 收 2% 是 2,000。
- 只收最近 7 天上过线的玩家，收税时不必在线。模块只知道财富税开启期间谁上过线；`inactive-days` 设为 `-1` 时对所有人收，开启后还没上过线的免税玩家和 OP 也会被收，直到他们上线一次。
- 有 `ultieconomy.wealthtax.exempt` 权限的玩家不交税，OP 默认拥有。离线玩家按财富税开启期间最后一次在线时的情况算；设为 `-1` 时的例外见上一条。
- 停服期间错过的多次只收一次。几台服务器共用数据库时合起来只收一次，它们的 `wealth-tax` 设置要一致。
- 某项设置写错时不会收税，控制台会指出是哪一项。

## PlaceholderAPI 变量

如果服务器安装了 PlaceholderAPI（2.12.3 或更高版本），UltiEconomy 会自动注册以下占位符，可用于记分板、Tab 列表、聊天格式等插件。

| 占位符 | 说明 | 示例输出 |
|--------|------|----------|
| `%ultieconomy_cash%` | 现金余额（纯数字） | `1000.00` |
| `%ultieconomy_bank%` | 银行存款（纯数字） | `5000.00` |
| `%ultieconomy_total%` | 总资产（现金 + 银行） | `6000.00` |
| `%ultieconomy_cash_formatted%` | 现金余额（带货币符号） | `$1,000.00` |
| `%ultieconomy_rank%` | 财富排名（如果未上榜显示 `-`） | `3` |
| `%ultieconomy_top_name_1%` | 第 1 名玩家名 | `Steve` |
| `%ultieconomy_top_balance_1%` | 第 1 名总资产 | `100000.00` |

`top_name_N` 和 `top_balance_N` 中的 N 是排名序号（从 1 开始），可以用来制作排行榜记分板。

查看某一种货币时，把货币 ID 写进占位符。下表以 `gems` 为例：

| 占位符 | 说明 |
|--------|------|
| `%ultieconomy_gems_cash%` | 该货币的现金余额（纯数字） |
| `%ultieconomy_gems_bank%` | 该货币的银行存款（纯数字） |
| `%ultieconomy_gems_total%` | 该货币的总资产 |
| `%ultieconomy_gems_cash_formatted%` | 该货币的现金余额（带货币符号） |
| `%ultieconomy_gems_rank%` | 该货币的财富排名 |

货币 ID 请照 `currencies.yml` 里的原样写。带下划线或大写字母的也能用，例如 `%ultieconomy_vip_points_cash%`。

## 使用教程

### 场景一：日常经济流转

从 1,000 现金开始，依次执行 `/pay Steve 200`、`/deposit 500`、`/withdraw 100`，最后用 `/money` 核对，应有现金 400、存款 400。想让存款增值，再看[设置银行利息](#场景三-设置银行利息)。

![转账到账 190，存入 500，取出 100，现金和存款最后各为 400](/images/modules/ultieconomy-flow-zh.webp "核对最后三行。现金和存款加起来还有 800。")

### 场景二：配合商店插件使用

<ManualDiagram kind="steps" title="商店收款时，钱从哪里扣？" :items="[
  ['商店或收费礼包', '发起扣款'],
  ['Vault', '转给服务器选用的经济插件'],
  ['UltiEconomy', '扣主货币的现金']
]" />

Vault 帮其他插件调用经济服务。先核对服务器选用的经济插件。选用 UltiEconomy 时，试买一件便宜商品，购买前后用 `/money` 对账。**应该只扣主货币的现金**。现金不够时，先用 `/withdraw` 把存款取出来。

### 场景三：设置银行利息

新安装默认关闭利息；旧文件中的 true 会保持，并且会真实付息。若明确要开启或调整利率，可编辑以下部分（此例主动开启，不是出厂默认）：

打开 `plugins/UltiTools/pluginConfig/UltiTools-Economy/config/config.yml`，找到 `interest` 部分：

```yaml
interest:
  enabled: true       # 改成 false 可以关掉利息
  rate: 0.03          # 利率，0.03 = 3%，改成 0.05 就是 5%
  interval: 1800      # 发放间隔，1800秒=30分钟
  max-interest: 10000.0  # 单次利息上限
```

主货币的利息还需要 `bank.enabled: true`（默认就是）。

修改后执行 `/ul reload` 重载配置即可生效。

利息计算公式：`利息 = 银行余额 × 利率`，仅在 `max-interest` 为正数时限制单次金额；0 和 -1 均不设单次上限，银行余额上限仍然生效。比如银行存了 50 万，利率 3%，计算出的利息是 15000，但因为上限是 10000，所以实际到账 10000。

### 场景四：管理员修正玩家余额

执行 `/eco check Steve`，对照交易记录核实差额。确认少了 10 时，执行一次 `/eco give Steve 10`，再用 `/eco check Steve` 核对。原来有 795 就该变成 805。只有确定多发了 10 才用 `/eco take Steve 10` 扣回。玩家不在线时[等查询结束](#管理员命令)。

![管理员两次查询 Steve，补发 10 前现金为 795，补发后为 805](/images/modules/ultieconomy-admin-zh.webp "只补差额。两次查询之间只有一笔 10 的入账。")

### 场景五：制作财富排行榜记分板

以 [UltiSideBar](/module/ultisidebar) 为例。安装 PlaceholderAPI 后，先备份 `plugins/UltiTools/pluginConfig/UltiSideBar/config/sidebar.yml`，把原来的 `title` 和 `lines` 两项替换成下面的内容，其他设置保留。

```yaml
title: "&6&l财富排行"
lines:
  - "排行榜第1名: %ultieconomy_top_name_1% - %ultieconomy_top_balance_1%"
  - "排行榜第2名: %ultieconomy_top_name_2% - %ultieconomy_top_balance_2%"
  - "排行榜第3名: %ultieconomy_top_name_3% - %ultieconomy_top_balance_3%"
  - "我的排名: %ultieconomy_rank%"
  - "我的余额: %ultieconomy_cash_formatted%"
```

保存后执行 `/sidebar reload`。玩家需要同时拥有 `ultisidebar.toggle` 和 `ultisidebar.admin`，默认只有 OP 有这两个权限。

排行按**现金加存款**计算，默认每 60 秒刷新一次，可以在经济配置里调整。每行开头用「排行榜第 1 名」这样的文字。以 `#1` 开头时，游戏里可能整行都不显示。要还原，恢复备份后再次重载。

![财富榜上 Alex 的总资产为 1,000，个人现金余额为 650](/images/modules/ultieconomy-rank-zh.webp "Alex 还有 350 存款，所以榜上的金额比钱包多 350。")

### 自定义提示文字与已知限制

要改模块的提示文字：

1. 打开或新建 `plugins/UltiTools/pluginConfig/UltiTools-Economy/messages/<语言>.yml`，简体中文是 `zh.yml`，英文是 `en.yml`。
2. 只写要改的那几条。文字使用 MiniMessage 格式，例如：

   ```yaml
   economy.error.insufficient_balance: "<red>你的钱不够。"
   ```

3. 执行 `/ul reload UltiTools-Economy`。

没写的消息用模块自带的文字，并按每个玩家的语言显示。旧的 `lang/` 文件已经不读了；以前改过的，请按[迁移对照表](https://github.com/UltiKits/UltiEconomy/blob/master/docs/migration-6x-to-7x.md)把文字搬到上面的文件里。更多说明见[自定义语言与国际化](/guide/essentials/language)。

已知限制：

- 没有在 MariaDB 上验证过。使用 JSON 存储时，不要让几台服务器共用数据文件。服务器运行时不要手动改经济数据。
- 服务器崩溃后，纸币和余额可能对不上：余额会立即保存，背包要等服务器保存玩家时才写入。崩溃后，请核对崩溃前不久用过纸币的玩家的余额。正常停服和重启不受影响。

## 常见问题

**Q: 安装后不生效怎么办？**

A: 检查以下几项：
1. 确保服务器已安装 Vault 插件（UltiEconomy 依赖 Vault 注册经济服务）
2. 确认 JAR 文件放在 `plugins/UltiTools/plugins/` 目录下，不是 `plugins/` 根目录
3. 安装新模块后必须重启服务器，`/ul reload` 只能重载配置文件，不能加载新 JAR
4. 检查控制台是否有报错信息
5. 确认 UltiTools-API 版本不低于 7.8.0，服务端是 Paper 26.3 build 258，Java 是 25

**Q: 控制台说有余额文件或国库文件无法读取，模块没有启动？**

A: 使用 JSON 存储时，只要有一个文件读不出来，UltiEconomy 就不会启动，也不会改动任何文件。控制台会列出这些文件。请停止服务器，从备份还原列出的文件，再启动。不要删除它们：删掉就等于丢掉那位玩家的余额或国库里的钱。

**Q: 改了配置文件没效果？**

A: 修改 `plugins/UltiTools/pluginConfig/UltiTools-Economy/config/config.yml` 后，执行 `/ul reload` 即可重载配置。确保没有破坏 YAML 格式（缩进用空格不要用 Tab）。

**普通玩家找不到命令？**

按命令检查[权限](#权限)。只给可信管理员 `ultieconomy.admin`。如果已经有 LuckPerms 的 admin 组，控制台命令是 `lp group admin permission set ultieconomy.admin true`。

**Q: 利息功能的细节是什么？**

A: 只有 `interest.enabled: true` 才付息，新安装默认为 false。主货币还要求 `bank.enabled: true`。开启后按配置间隔（默认 30 分钟）发放给有正银行余额的账户（不需要在线），主货币只对账户钱包计一次，其他启用银行的货币分别计息。在线玩家会收到绿色提示消息。利息计算公式：银行余额 × 利率，仅在 `interest.max-interest` 为正数时限制单次金额；0 和 -1 均不设单次上限，银行余额上限仍然生效。关闭利息：在配置中设置 `interest.enabled: false`。

**Q: 存款为什么被拒绝？**

A: 看提示就知道原因：`银行功能未启用` 表示这种货币的银行关着；也可能是金额低于最低存款、存入后会超过银行余额上限，或者现金不够。主货币的设置在 `config.yml` 的 `bank` 部分，其他货币的在 `currencies.yml`。

**Q: 转账有什么限制？**

金额要大于零且不超过付款人的现金，收款人必须是另一位在线玩家。小数位太多（如 `0.1234567`）会提示「无效的金额」。

双方余额一起变动。多服同时改同一余额时，如果提示繁忙、稍后再试，说明没扣钱，可以重试。**如果数据库报错，先核对双方余额。** 税款另行入库，不能因为国库报错就重新转账。

**Q: 数据存在哪里？**

A: 玩家账户数据存储在 UltiTools-API 配置的数据库中（SQLite、MySQL 或 JSON，取决于 UltiTools 的全局数据库设置）。模块使用 7 张表：

- `economy_accounts`：玩家的主货币账户
- `currency_balances`：其他货币的余额
- `economy_treasury`：国库
- `economy_wallet_merge_claim`：合并 2.0.0 第二钱包时使用
- `economy_account_currency`：记录账户用的是哪种货币
- `economy_wealth_tax` 和 `economy_wealth_tax_players`：财富税的记录

备份时请整个数据库一起备份，不要只备份其中一张表。

**Q: 怎么卸载？**

A: 执行 `/upm uninstall UltiTools-Economy`，下次重启时生效。重启之前模块继续工作。

## 升级到最新版

不管现在用的是哪个版本，都直接升到最新版，不需要先装中间版本。先把 UltiTools-API 更新到 7.8.0 或更高版本，再装模块；在更旧的框架上，`/upm install` 装不到最新版。

1. 停止服务器。几台服务器共用一个数据库时，全部停掉。
2. 在同一时间点备份这些内容：经济数据库（使用 JSON 存储的，备份 `plugins/UltiTools/data/`）、整个 `plugins/UltiTools/` 文件夹、玩家数据和世界数据。纸币是物品，存在玩家和世界数据里，所以要一起备份。
3. 使用 JSON 存储的，把数据文件夹里以 `.json` 结尾的副本（例如 `<id> - 副本.json`）移到别处，保留原文件。有这种副本时模块不会启动。
4. 服务器曾经运行过 2.0.0 的，先看下面的“曾经运行过 2.0.0 的服务器”。
5. 把 UltiTools-API 更新到 7.8.0 或更高版本，再替换 UltiEconomy 的 JAR。共用数据库的服务器要全部换好。不要用整份新配置覆盖原来的配置文件。
6. 启动服务器，看控制台有没有报错。

**不要在这次重启里更换主货币，也不要新增货币。** 需要新增货币的，等新版本正常启动过一次再加。

升级后想退回旧版本，请还原整份备份，不要只还原数据库。

:::warning 从 5.0.2 或更早版本升级：关着银行又开着利息的服务器请注意
`config.yml` 里 `bank.enabled: false`、同时 `interest.enabled: true` 时，升级后主货币不再发利息。已经存在银行里的钱会保留。

想继续发主货币的利息，请把 `bank.enabled` 改回 `true`，再执行 `/ul reload UltiTools-Economy`。这样玩家也能存款和取款了。
:::

### 曾经运行过 2.0.0 的服务器

2.0.0 给每位玩家多建过一个主货币钱包。新版本启动时会把它并入玩家的账户钱包，日志里会逐个写出玩家，最后有一行以“主货币钱包合并完成”开头的总计。

如果是从 2.0.0 直接升级，或者总计里写着“N 位玩家未合并”且 N 大于 0，UltiEconomy 可能会拒绝启动，并在控制台写明“UltiEconomy 未启动，余额没有改动。”这时要告诉它账户里的钱是哪种货币：

- **主货币从来没有换过**：在 `currencies.yml` 的顶层（不缩进）加一行，填主货币的 ID，一般是 `coins`，然后重启。也可以在升级前就加好。

  ```yaml
  account-currency: coins
  ```

- **主货币换过**：先把原来的主货币改回 `primary: true`，不加 `account-currency`，再启动。如果仍然拒绝启动，并要求加这一行，再加上 `account-currency: <原来的主货币 ID>` 并重启。这里填错会把两种货币的余额永久混在一起，拿不准就先不要启动。

这一行只读取一次，启动成功后可以删掉。升级之后不要再让 2.0.0 连接这个数据库。

### 从 2.0.0 或更早版本升级时检查旧配置

- `interest.enabled: true`：1.0.0 和 2.0.0 的配置文件默认写着它，但当时并不付息。现在会真的付息，默认每 1800 秒发 3%，会产生新货币。不想付息就改成 `false`。
- `tax.enabled: false`：2.0.0 会写入这一项，但当时不起作用。现在它会停掉所有税，包括转账税和财富税。想继续收税就改成 `true`。
- `interest.interval` 和 `leaderboard.update-interval` 必须在 1 到 107374182 秒之间，否则整个模块不启动，Vault 经济也不可用，即使利息是关闭的。

### 升级 UltiTools 带来的数据库变化

- SQLite：UltiTools 7.8.0 起默认 `sqlite.synchronous: NORMAL`。服务器进程崩溃不会丢余额变动，但断电或操作系统崩溃可能丢掉最后几次。想要每次变动都落盘，在 `plugins/UltiTools/config.yml` 里设为 `FULL` 并重启。
- MySQL：UltiTools 7.8.0 起等数据库回复最多 30 秒（`mysql.socketTimeout`）。超时报错后，那次写入仍可能已经完成，请先核对余额再重试。

## 更新日志

### v5.0.3 (2026-12-25)

完整说明见 [GitHub Release](https://github.com/UltiKits/UltiEconomy/releases/tag/v5.0.3)。

- **`bank.enabled: false` 时，主货币不再发利息。** 已存的钱保留。想继续发利息，请把 `bank.enabled` 改回 `true`，见[升级到最新版](#升级到最新版)。
- 利息不设上限（`interest.max-interest` 为 `-1` 或 `0`）时，启动时的利息警告会显示实际的值，不再显示 `<cap>`。

### v5.0.2 (2026-12-25)

完整说明见 [GitHub Release](https://github.com/UltiKits/UltiEconomy/releases/tag/v5.0.2)。

- **`/pay` 只付给名字完全一致的在线玩家**，不分大小写。只输入名字的一部分会提示 `玩家不存在`。
- `/eco give`、`take`、`set`、`check` 查玩家名字时不再卡住服务器。查没有缓存的名字时稍后才回复，面板或 RCON 可能看不到这条回复。
- 带货币的 `/deposit` 会说明被拒绝的真实原因，不再一律提示余额不足。
- 银行关闭时，`/bank` 和 `/withdraw` 写上主货币的 ID 也会提示 `银行功能未启用`。
- `/eco treasury withdraw` 遇到不存在的货币会提示 `货币不存在`，金额为 0 时也有提示。
- 新纸币显示货币的显示名，不再显示 ID。旧纸币的文字不变，仍可兑换。
- 货币 ID 带下划线或大写字母时，占位符也能用。
- 还没有任何玩家账户时，可以更换主货币。

### v5.0.1 (2026-12-24)

- 显示出来的余额现在在任何地方都能全部用光。以前消费带小数的金额之后，通过 Vault 扣款的其他插件、`/note`、`/eco take` 和 `/eco treasury withdraw` 可能拒绝正好等于余额的金额。
- 余额保留 6 位小数，十亿起 5 位，一百亿起 4 位。小数位更多的命令金额（例如 `0.1234567`）会提示“无效的金额”。
- 使用 JSON 存储时，国库文件无法读取也会让模块停止启动。请从备份还原控制台列出的文件，再启动。

### v5.0.0 (2026-12-23)

- 需要 UltiTools-API 7.8.0 或更高版本。升级前请先读[升级到最新版](#升级到最新版)。
- 新增财富税，默认关闭，见[财富税](#财富税)。`tax.enabled: false` 现在同时关闭转账税和财富税。
- 更换主货币后不再把两种货币混在一起：UltiEconomy 会拒绝启动，并说明应改回哪一种。
- 使用 JSON 存储时，有余额文件无法读取，模块就不启动，不改动任何文件。
- 新安装的服务器可以正常启动了；4.0.0 在 UltiTools 7.7.1 上可能启动失败。
- 小数位太多的金额会被拒绝，不再自动舍入。
- 背包满时 `/note` 会被拒绝，不再扣钱。手持一叠纸币右键一次只兑换一张。
- `/pay`、`/deposit`、`/withdraw` 可以用光显示出来的全部余额。
- 不足一分的部分不再进位显示：0.196 显示为 0.19，不再是 0.20。
- 其他插件通过 Vault 按玩家名查账户时，只能找到在线的或服务器已经认识的玩家，其他名字会得到“玩家不存在”。离线模式下大小写也要一致。
- 创建或兑换纸币遇到数据库错误时，会告诉玩家结果不确定，请先联系管理员。

### v4.0.0 (2026-12-06)

- 需要 Paper 26.3、Java 25 和 UltiTools-API 7.1.0 或更高版本；PlaceholderAPI 需要 2.12.3 或更高版本。
- 提示文字按每个玩家的语言显示，并改用 `messages/<语言>.yml` 自定义。旧的 `lang/` 改动不会自动导入。
- 默认货币名会按玩家语言显示为 `Coins` 或 `金币`；自己改过的名称不变。

### v3.0.0 (2026-10-21)

:::tip
以下是当时的说明。其中关于 `lang/` 文件的内容只适用于 UltiTools 6.x；现在的做法见[自定义提示文字](#自定义提示文字与已知限制)。
:::

#### 变更

- 启动和重载时的警告不再自带第二个 `UltiEconomy: ` 前缀；框架已在本模块的每一行日志前写上 `[UltiTools-Economy] `。
  匹配旧 `UltiEconomy: ` 文本的日志过滤器应改为匹配 `[UltiTools-Economy]`。

- 语言键已从中文句子改为 ASCII 键（例如 `economy.money.header`）。如果你在自己的语言文件中自定义过本模块的消息——即把官方文件复制一份，文件名以该文件的语言代码加连字符开头
  （例如 `lang/zh-myserver.json`），并在 `plugins/UltiTools/config.yml` 中设置 `language: zh-myserver` 选择它——请把改动重新套到新键上；
  在此之前，改名的消息显示文件名开头那种官方语言的文本。文件名不以官方语言代码加连字符开头的副本仍会被读取，但其中缺少的消息
  都显示英文，并记录一条警告。
  直接在官方语言文件（`lang/en.json`、`lang/zh.json`）中做的修改不会保留：框架会在每次启动以及每次模块重载时恢复官方文件，并把修改过的文件
  保留为 `.bak`（UltiKits/UltiTools-Reborn#616）。从未自定义过消息的服务器无需任何操作。

- **需要 UltiTools 6.3.0。** `plugin.yml` 将 `api-version` 从已发布的 2.0.0 中的 `620` 提高到 `630`。
  利息发放与排行榜刷新通过 UltiTools 6.3.0 新增的框架功能
  （UltiKits/UltiTools-Reborn#531）从 `interest.interval` 与 `leaderboard.update-interval` 读取间隔。UltiTools 6.2.x
  会因该 `api-version` 拒绝加载本模块。

- `plugin.yml` 现在声明 `identify-string: ultieconomy`，即本模块在 UltiCloud 模块目录中的条目键。框架的更新检查和
  `/upm update` 会跳过未声明该键的模块，因此本模块现在会参与两者（UltiKits/UltiTools-Reborn#474）。

- **升级后果——可能开始发放利息。** `config/config.yml` 中的 `interest.enabled` 现在生效
  （UltiKits/UltiEconomy#15）。此前从未有任何代码调度利息发放，因此无论该键如何设置，任何服务器上都从未发放过利息。
  1.0.0 与 2.0.0 的出厂文件都写的是 `interest.enabled: true`，所以所有运行过其中任一版本的服务器，除非运维改过，文件里都是 `true`——
  **这样的服务器升级后开始发放利息，这会凭空产生货币**：每 `interest.interval` 秒（模块加载后满一个间隔首次发放），
  玩家的主货币银行余额——即 `/bank`、`/money`、`/eco check <玩家>` 与 Vault 显示的那一个，`/bank <主货币>` 显示的也是它；
  每名玩家只计一次，不会再对任何残留的旧主货币记录重复计息（UltiKits/UltiEconomy#25）——以及其在 `config/currencies.yml`
  中其他所有 `bank-enabled: true` 货币的银行余额，各自获得其自身
  `interest.rate`（默认 `0.03`，即 3%）的利息，仅在 `interest.max-interest` 大于 0 时按其限制单次利息（默认 `10000.0`；
  `0` 与 `-1` 均表示不设单次上限，而不是停发利息），
  且不会使余额超过其银行上限（`bank.max-balance`，或该货币自己的 `max-bank-balance`，大于 0 时生效——已达上限的余额不再获得利息），
  利息写入成功后在线玩家才会收到聊天提示。**若多台服务器共用同一个数据库，每台开启利息的服务器都会对其中每个余额按全额利率发放：
  请只在其中一台上开启利息。** 以文件中的值为准。该值为 `true` 时，本模块每次启动都会记录一条 WARNING，点名利率、间隔、上限与共用数据库的规则。
  `/ul reload UltiTools-Economy` 会应用修改后的 `interest.interval` 并保持发放节拍：下一次发放 = 上一次发放（首次发放前则为模块加载时刻）
  加新间隔，若该时刻已过则立即发放——重载既不会提前发放，也不会推迟发放。**生效的是你文件里的间隔。** 1.0.0 与 2.0.0 出厂写的是
  `interest.interval: 1800`（30 分钟），但从未被读取；你文件中的值——例如改过的 `60`，即每分钟发放一次——自本版本起生效，
  `1800` 只是缺少该键的文件得到的值。小于 1 或大于 107374182 的值在加载时使**整个经济模块**拒载并点名该键——包括 Vault 经济提供者，
  所有使用 Vault 的插件都会失去它，`/money`、`/pay` 等命令也不可用，即使 `interest.enabled` 为 `false` 也是如此——直到修正该值并重启服务器；
  在 `/ul reload` 时则不生效，保留正在使用的间隔并记录一条点名该键的 WARNING。
  若不想发放利息，请设置 `interest.enabled: false` 并执行 `/ul reload UltiTools-Economy`；该开关在每次发放时读取，
  下一次发放即被跳过。声明默认值与出厂文件现均为 `false`，只影响尚未包含该键的文件。

- **升级后果——转账税可能停止征收。** `config/config.yml` 中的 `tax.enabled` 现在生效，作为全部税收的总开关：
  其为 `false` 时，`/pay` 不收取交易税，也不向国库存入任何金额，无论 `tax.transaction-tax.*` 如何设置
  （UltiKits/UltiEconomy#16）。此前没有任何代码读取该键，只要 `tax.transaction-tax.enabled` 为 true，
  转账就按 `tax.transaction-tax.rate`（默认 5%）征税。该键不在出厂文件中，而框架会在首次启动时把缺失的键按
  其声明默认值写入运维的文件；在加入税收设置的 2.0.0 版本中，该默认值为 `false`，因此所有运行过 2.0.0 的服务器，
  除非运维改过，文件里都是 `tax.enabled: false`——**这样的服务器升级后，转账税停止征收。** 以文件中的值为准。该值为 `false` 时，
  本模块每次启动都会记录一条 WARNING 说明这一点。若要继续对转账征税，请设置 `tax.enabled: true` 并执行
  `/ul reload UltiTools-Economy`；该开关在每次转账时读取。声明默认值现为 `true`，只影响尚未包含该键的文件。

- **主货币现在只有一个钱包**（UltiKits/UltiEconomy#25）。自 2.0.0 起，每位玩家还有第二个主货币钱包，首次进服时按其自身的
  初始金额入账。带货币名的命令与占位符——`/money coins`、`/bank coins`、`/pay <玩家> <金额> coins`、`/deposit <金额> coins`、
  `/withdraw <金额> coins`、`/eco give|take|set|check <玩家> … coins`、`/note <金额> coins`、`%ultieconomy_coins_*%` 以及
  `coins` 排行榜——使用的是这第二个钱包，而 Vault、`/money`、`/pay`、`/bank` 使用账户钱包。现在它们全部使用账户钱包，
  新玩家首次进服只获得一次 `initial-cash`。主货币的初始金额、银行开关（存款与取款都受其约束）、最低存款与银行上限读取 `config/config.yml`；
  `config/currencies.yml` 中主货币条目的 `initial-cash`、`bank-enabled`、`min-deposit`、`max-bank-balance` 不再被读取
  （显示名称和符号也取自 `config/config.yml` 的 `currency-name` 与 `currency-symbol`，而非该条目的 `display-name` 与 `symbol`）。
  其他货币仍各自拥有独立的钱包。

- **升级后果——第二钱包在可合并时并入**（UltiKits/UltiEconomy#25）。升级后首次启动时，在任何余额可以被读取或变动之前，模块会尝试将每位玩家的
  第二个主货币钱包并入其账户钱包——现金并入现金，存款并入存款——成功合并的第二钱包随后删除。若总和无法被精确存储，该玩家的金额不会被转移：
  模块记录警告，保留第二钱包等待运维处理。模块仍会启动，主货币命令与 Vault 使用账户钱包，而非未合并的第二钱包。
  服务器日志为每位被合并的玩家记录一行（含金额与合并后余额），并记录包含未合并人数的一行总计。
  之后的启动仍可能发现未合并的钱包；只有没有残留时才无内容可合并。没有人的余额会减少：第二钱包中低于零的金额（本模块的任何命令都无法产生）不会从账户扣除，
  并会记入日志。合并后的存款可能高于 `bank.max-balance`；此后存款与利息照旧在上限处停止。**已知取舍：** 2.0.0 重复发放的初始金额会继续流通——
  在一台 103 名玩家的测试服务器上，共并入 103,588.95，其中 101,000 是从未动用的重复初始金额。若合并过程中存储出错，模块不会启动
  （因此任何余额都不会变化）；修复存储后重启，合并会从中断处继续，不会重复并入。使用 SQLite 与 MySQL 时，
  在合并过程中的任何时刻停止服务器都是安全的；使用 JSON 存储时同样安全，只是在某个玩家的文件正被改写时停止，可能使该文件无法读取——
  这是 JSON 存储每次保存都存在的风险。**多台服务器共用一个数据库时**可以同时启动：其中一台执行合并——它先取得认领，即新表
  `economy_wallet_merge_claim` 中的一行，合并完成后由它删除——其余服务器等待它完成（每 10 秒记录一次正在等待），随后启动且不再重复合并。
  若执行合并的服务器中途停止，下一台服务器会在 30 秒后接手认领并完成合并，不会重复并入。启动第一台升级后的服务器之前，
  请停止所有仍在运行 2.0.0 的服务器，此后也不要再让 2.0.0 连接该数据库——2.0.0 服务器会给每位进服玩家新建一个第二钱包，
  下次启动时会被当作更多的钱并入，而且它不参与认领。JSON 存储根本无法由两台服务器共用（每台服务器各自保留一份记录副本）。
  某位玩家的合并进行期间，其第二钱包记录的 `currency_id` 以 `~merging-into-account.marker:` 开头；任何货币都不可能使用这样的 ID
  （`currencies.yml` 中键名里的 `.` 会使该键成为嵌套键）。

- 当 `config/currencies.yml` 中主货币的 `initial-cash`、`bank-enabled`、`min-deposit` 或 `max-bank-balance` 与
  `config/config.yml` 的 `initial-cash`、`bank.enabled`、`bank.min-deposit` 或 `bank.max-balance` 不一致时，启动时会记录一条
  WARNING，写明两个文件、两个键与两个值，并说明以 `config.yml` 的值为准（UltiKits/UltiEconomy#25）。

#### 移除

- 从 `config.yml` 删除 `leaderboard.display-count`。它从未被读取：没有任何命令或变量显示固定数量的排行榜条目，每个前 N 名
  变量（`%ultieconomy_top_name_<N>%`、`%ultieconomy_top_balance_<N>%`）都自己指定 N。仍含有该键的 `config.yml` 会在启动时
  给出一条警告，说明它已不再起作用、可以删除；文件不会被修改（UltiKits/UltiEconomy#36）。

- 删除财富税的设置 `tax.wealth-tax.enabled`、`tax.wealth-tax.interval` 和 `tax.wealth-tax.exempt-permission`。财富税
  从未收取过任何税款：从未被调度、从未扣款，也没有定义税率档位的设置。仍含有这些键的 `config.yml` 会在启动时每个键给出一条
  警告，说明它已不再起作用、可以删除；文件不会被修改。（5.0.0 起有了新的财富税，使用顶层的 `wealth-tax` 设置。）

#### 修复

- 因其他服务器持续修改而放弃的余额变动，现在提示「该余额正在被另一台服务器修改，请稍后再试」（`/pay`、`/deposit`、`/withdraw`、
  `/note` 及兑换纸币（纸币保留）、`/eco give`/`take`/`set`、`/eco treasury withdraw`，Vault 返回 `FAILURE`），而不是「余额不足」。转账在扣除发送方后、接收方
  写入抛出存储错误时，现在也会退款；若退款也无法写入，会记录一条错误日志，写明双方玩家、金额和货币，便于管理员手动恢复。已完成转账的
  税款存入国库时出现存储错误，会记录日志而不是报告转账失败。已知限制：转账扣款后、入账前服务器中止可能丢失该笔金额
  （UltiKits/UltiEconomy#44；现在的版本已把扣款和入账放进同一次存储事务）。这些条件写入未在 MariaDB 上测试（UltiKits/UltiEconomy#41）。

- 多台服务器共用一个数据库时，不再互相覆盖余额变动。所有现金、银行和国库变动——`/pay`、`/deposit`、`/withdraw`、
  `/eco give`/`take`/`set`、Vault、纸币、利息、交易税以及 `/eco treasury withdraw`——现在只在余额仍是本服读到的值时才生效，否则重新
  读取再决定，最多三次，之后按原有的写入失败方式处理（报告未完成并记录日志；无法给接收方入账的转账会退还发送方）。两台服务器同时为
  某货币首次存入交易税时只会创建一条国库记录。此前后写入的服务器会覆盖先写入的修改，凭空增减货币（UltiKits/UltiEconomy#41）。

- 货币已从 `config/currencies.yml` 删除的纸币，现在按设计拒绝兑换（`/note redeem` 与右键均如此）：不入账，玩家保留纸币并收到该货币已
  不存在的提示，控制台记录一条警告，写明玩家、面值和货币。把该货币加回后可再次兑换。此前仍持有该货币钱包的玩家会兑换成功——纸币被消耗，
  钱进入一个任何命令都看不到的钱包（UltiKits/UltiEconomy#37）。

- 余额或国库变动若在读取后对应记录被其他写入方删除，现在在所有存储类型上都按失败处理（与写入失败一致）：记录失败日志
  （「数据库中已没有这条记录」），并报告未完成——发送方记录已不存在的 `/pay` 不会给任何人入账，接收方记录已不存在时会把发送方的钱
  写回，`/eco treasury withdraw` 会报告取款失败。国库记录已不存在时，交易税会存入一条新的国库记录而不是丢失。此前这些写入什么都
  没写却被当作成功（UltiKits/UltiEconomy#42）。

- 多台服务器共用一个数据库时，一次性钱包合并在负责合并的服务器卡住超过 30 秒的接手时间、又在接手的服务器合并期间继续执行时，
  不会再把玩家的第二钱包加两次，也不会撤销之后对账户的修改：每次写账户和第二钱包记录都只在记录仍是合并读到的值时才生效，
  否则重新读取再决定；合并新建的账户使用由玩家 UUID 推导的唯一 id，数据库只接受一次，不会被创建两次
  （UltiKits/UltiEconomy#39）。

- `config.yml` 的 `bank.max-balance` 以及 `currencies.yml` 中每种非主货币的 `max-bank-balance` 现在必须为 `-1`（不设
  上限）或大于 0。其他值（`0`、其他负数、`.inf`）不会被使用：不设上限（`-1`），并发出警告写明配置项、原值和默认值——
  `config.yml` 在启动和每次重载后检查，`currencies.yml` 在启动时检查。此前 `0` 和所有负数也悄悄表示「不设上限」，而注释只写了
  `-1`，因此写 `0` 想表示「禁止存款」实际上得到的是无上限的银行（UltiKits/UltiEconomy#35）。

- 利息发放读取某条银行余额记录后，若该记录已被其他写入方删除，现在在所有存储类型上都报告为未入账：记录失败日志
  （原因为「数据库中已没有这条余额记录」），余额不变，也不会告诉玩家利息已到账。此前只有 JSON 后端会报告；SQLite 和
  MySQL 上会当作已发放（UltiKits/UltiEconomy#40）。

- `tax.transaction-tax.rate` 超出 0 到 1 的值不再使用：改用默认值 0.05，并在启动和每次重载后发出警告，写明键名、所写的值和
  默认值。此前负税率会让收款人收到比付款人付出更多的钱，大于 1 的税率则让收款人收到负数金额。

- 主货币的名称和符号现在一律取自 `config.yml`（`currency-name`、`currency-symbol`）：Vault、`/eco treasury` 以及所有
  显示它们的地方都是如此。`currencies.yml` 中主货币那一条跟随它，若在那里写了不同的 `display-name` 或 `symbol`，启动
  时会发出警告。`currency-name` 仍为出厂的 `Coins` 时，会按服务器语言写入（`language: zh` 下为 `金币`）。此前两个文件由
  不同代码路径读取，只改其中一个只会影响一半的输出（UltiKits/UltiEconomy#32）。

- `interest.rate` 现在必须在 0 到 1 之间，`interest.max-interest` 必须为 -1 或不小于 0。
  `0` 与 `-1` 均表示不设单次上限；只有正值会限制单次利息。要停发利息，请设置 `interest.enabled: false` 并执行 `/ul reload UltiTools-Economy`。
  超出范围的值不会被使用，而是改用默认值（`0.03`、`10000`），并在启动与每次重载后发出警告，写明配置项、原值和默认值。此前任何值都会被
  直接使用，`rate: 3` 这样的笔误会让每次付息 300%（UltiKits/UltiEconomy#29）。

- （当时的行为；现在的 UltiTools 要到下次重启才卸载。）卸载本模块（`/upm uninstall UltiTools-Economy`）现在也会注销其 PlaceholderAPI 扩展；此前 `%ultieconomy_...%` 变量会在
  重启前一直由已卸载的模块应答（UltiKits/UltiEconomy#23）。

- 未安装 PlaceholderAPI 的服务器不再在每次启动时为本模块的变量扩展记录类加载错误：扩展只在确认已安装 PlaceholderAPI
  之后才加载（UltiKits/UltiEconomy#20）。

- `tax.transaction-tax.exempt-permission` 现在生效：持有该权限（默认 `ultieconomy.tax.exempt`）的玩家使用 `/pay` 时不再
  缴纳交易税；此前该配置项只有声明、从未检查（UltiKits/UltiEconomy#26）。

- `/pay` 现在告诉双方收款人扣税后实际到账的金额（例如默认税率 5% 时 `/pay <玩家> 100` 显示 `$95.00`）；此前显示的是
  发出的金额（UltiKits/UltiEconomy#18）。

- 带货币名的 `/deposit`、`/withdraw`、`/pay` 现在会在动用任何余额之前拒绝不存在的货币，并如实提示“货币不存在”；
  此前回复的是通用的余额不足提示（UltiKits/UltiEconomy#13）。

- `language: en` 现在对以下命令消息生效（它们的键在两份语言文件中都缺失，因此在任何语言下都显示中文源文本）：`/money` 与
  `/bank` 的余额行，`/pay`、`/deposit`、`/withdraw` 的成功提示，`/eco give`、`take`、`set`、`check` 的提示，主货币利息到账通知，
  以及 `/bank`、`/deposit`、`/withdraw`、`/pay`、`/money` 的帮助与命令描述和 `/eco`、`/note` 的命令描述（UltiKits/UltiEconomy#14）。`language: zh` 现在也对
  原先写死为英文的文本生效：六个帮助标题（`=== UltiEconomy Bank ===` 等）、纸币的名称与说明、`interest.enabled` 与
  `tax.enabled` 的两条启动警告、三条控制台错误（账户、余额或利息写入失败），以及 Vault 接口在扣款或存款失败时返回的消息
  （商店插件会把它显示给玩家）。英文措辞不变，唯一例外是向自己 `/pay` 时现在提示“不能向自己转账”，而不是“无效的金额”。改动前制作的纸币保留原名称；
  纸币按存储的数据识别而非名称，新旧纸币都能兑换。

- 财富排行榜现在会刷新：模块加载后立即刷新一次，之后每 `leaderboard.update-interval` 秒一次（默认 60；`/ul reload` 生效，
  小于 1 或大于 107374182 的值在加载时使整个经济模块（包括 Vault 提供者）拒载直到修正，在重载时不生效并记录 WARNING；
  生效的是你文件里的值，1.0.0 与 2.0.0 出厂写的 `60` 从未被读取，`60` 只是缺少该键的文件得到的值）。此前从未刷新，因此无论玩家余额如何，
  `%ultieconomy_rank%` 与 `%ultieconomy_<currency>_rank%` 始终返回 `-`，`%ultieconomy_top_name_<N>%` 始终为 `-`，
  `%ultieconomy_top_balance_<N>%` 始终为 `0.00`（UltiKits/UltiEconomy#15）。

- （当时的行为；现在的 UltiTools 要到下次重启才卸载。）`/upm uninstall UltiTools-Economy` 现在会在本模块自身的清理工作（从 Bukkit 服务管理器移除其 Vault 经济提供者，
  行为不变）之后，执行框架自身的命令与监听器清理：执行后，本模块的命令会被真正移除，其监听器也不再触发；此前两者都会
  保持生效，直到服务器重启（UltiKits/UltiEconomy#22）。重载不受影响：本模块从未替换框架的重载方法。

### v2.0.0 (2026-03-04)

- 新增多货币：在 `currencies.yml` 里定义，每种货币有自己的钱包；命令末尾可以写货币 ID，占位符也可以按货币查询。
- 新增纸币：`/note <金额>` 把现金变成可以交给别人的物品，手持右键或 `/note redeem` 兑换。
- 新增转账税和国库：`/pay` 的税存入国库，管理员用 `/eco treasury` 查看和提取。
- 需要 UltiTools 6.2.1 或更高版本。

### v1.0.0 (2026-02-15)

首次发布。

- 新增：完整的 Vault 经济提供者实现（UUID 模式）
- 新增：双钱包系统（现金 + 银行存款）
- 新增：转账功能（`/pay`），支持玩家间即时转账
- 新增：银行存取款（`/deposit`、`/withdraw`），可配置最低存款和余额上限
- 新增：银行利息系统，按固定间隔自动发放利息
- 新增：财富排行榜，按总资产排序，定时缓存刷新
- 新增：管理员命令（`/eco give/take/set/check`），支持控制台和离线玩家
- 新增：PlaceholderAPI 集成，7 种占位符支持（余额、排名、排行榜）
- 新增：玩家首次登录自动创建账户并发放初始现金
- 新增：中文和英文语言支持
