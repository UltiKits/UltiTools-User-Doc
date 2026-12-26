# UltiRecipe - 自定义合成配方

UltiRecipe 是 UltiTools 生态的自定义配方模块，让服务器管理员通过 YAML 配置文件创建工作台合成配方，无需编写任何代码。

::: warning 从旧版本升级？
先看[升级](#升级)。升级前要先停服并备份。
:::

## 功能概览

UltiRecipe 提供了一种简单直观的方式来为你的服务器添加自定义合成配方。所有配方通过 YAML 文件配置，支持标准的 3x3 有序配方（Shaped Recipe），原料和产出可以使用 Minecraft 的原版物品；空气，以及没有对应物品的方块（例如 `WATER`）不能使用。产出物品支持自定义显示名称和描述（Lore），并且可以使用 `&` 颜色代码让物品更加个性化。配方支持热重载，修改配置后无需重启服务器，执行一条命令即可刷新。首次启动不会启用任何配方，下面的示例需要自己写入。

## 安装

**方式一：通过 UPM 安装（推荐）**

```
/upm install UltiRecipe
```

**方式二：手动安装**

1. 先安装最新版 [UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/latest)。本模块需要 UltiTools 7.8.0 或更高版本，服务端和 Java 的要求见[兼容性](/guide/compatibility)
2. 从 [UltiRecipe 发布页](https://github.com/UltiKits/UltiRecipe/releases/latest)下载最新版 JAR
3. 将 JAR 文件放入 `plugins/UltiTools/plugins/` 目录
4. 重启服务器
5. 编辑 `plugins/UltiTools/pluginConfig/UltiRecipe/config/recipes.yml` 添加你的配方

> 两种方式都要完整重启后才会加载新模块。配方文件可热重载，但 `enabled` 改动也需要完整重启。

## 快速开始

安装完成后，先把下方[「配置文件」中的完整示例](#配置文件)保存到 recipes.yml，再执行 `/recipe reload`。确认 `/recipe list` 出现 golden_egg 后才在工作台中测试：

**测试示例配方（金苹果蛋）：**

按照如下布局在工作台中摆放材料：

```
苹果      苹果      苹果
苹果      深色橡木  苹果
深色橡木  (空)      深色橡木
```

合成结果是一个名为「金苹果蛋」的蛋，带有描述文字。

**添加自己的配方：**

1. 打开配置文件 `plugins/UltiTools/pluginConfig/UltiRecipe/config/recipes.yml`
2. 如果文件里还是 `recipes: {}`，先改成 `recipes:`
3. 在这一个 `recipes:` 下添加你的配方定义
4. 执行 `/recipe reload` 即可生效

## 命令

下面的命令玩家和控制台都能执行。

| 命令 | 说明 |
|------|------|
| `/recipe list` | 列出所有已注册的自定义配方 |
| `/recipe reload` | 重新加载配方配置（移除旧配方，注册新配方） |
| `/recipe count` | 显示当前已注册的配方数量 |
| `/recipe help` | 显示命令帮助 |

命令别名：`/recipe` 和 `/ultirecipe` 等效。

命令执行时支持 Tab 补全子命令（`list`、`reload`、`count`）。

### 权限节点

| 权限 | 说明 | 默认 |
|------|------|------|
| `ultirecipe.admin` | 使用所有 UltiRecipe 管理命令 | OP |

## 配置文件

配置文件路径：`plugins/UltiTools/pluginConfig/UltiRecipe/config/recipes.yml`

```yaml
# 是否启用自定义配方功能
# 设为 false 并完整重启后禁用配方命令和服务
enabled: true

# 自定义配方列表
# 每个配方有一个唯一的名称作为标识
recipes:

  # ===== 示例配方：金苹果蛋 =====
  golden_egg:
    # 产出物品配置
    output:
      material: EGG            # 产出物品的材料名称（Minecraft 原版材料名）
      amount: 1                # 产出数量（范围：1-64）
      name: "&e&l金苹果蛋"      # 自定义显示名称（支持 & 颜色代码，可省略）
      lore:                    # 自定义描述行（支持 & 颜色代码，可省略）
        - "&7由苹果和木头合成的神奇蛋"

    # 配方形状
    # 由 3 行字符串组成，每行 1-3 个字符，三行等宽（这里用 3 个）
    # 空格表示该位置不放物品
    # 其他字符在下方 ingredients 中定义对应材料
    shape:
      - "xxx"    # 第一行：苹果 苹果 苹果
      - "xyx"    # 第二行：苹果 深色橡木 苹果
      - "y y"    # 第三行：深色橡木 (空) 深色橡木

    # 材料映射
    # 将 shape 中的字符映射到 Minecraft 材料
    # 字符必须是单个字符（不能用空格）
    ingredients:
      x: APPLE           # x = 苹果
      y: DARK_OAK_WOOD   # y = 深色橡木

  # ===== 你可以继续添加更多配方 =====
  # custom_sword:
  #   output:
  #     material: DIAMOND_SWORD
  #     amount: 1
  #     name: "&b&l神圣之剑"
  #     lore:
  #       - "&7传说中的神器"
  #       - "&7攻击力 +100"      # 只是显示的文字，不会真的增加攻击力
  #   shape:
  #     - "D  "
  #     - " D "
  #     - " S "
  #   ingredients:
  #     D: DIAMOND
  #     S: STICK
```

### 首次生成的配置文件

```yaml
# 是否启用自定义配方功能
enabled: true
# 自定义配方列表
recipes: {}

# 以下是附带的示例，默认是注释，不会生效（文件里另有英文说明）
# recipes:
#   example_egg:
#     output:
#       material: EGG
#       amount: 1
#     shape:
#       - "AAA"
#       - "AWA"
#       - "W W"
#     ingredients:
#       A: APPLE
#       W: DARK_OAK_WOOD
```

想直接试用附带的 `example_egg`：删掉 `recipes: {}` 这一行，去掉示例块每行开头的 `# `，保存后执行 `/recipe reload`。升级不会给已有的文件补上这个示例。

![工作台界面，按 example_egg 的形状摆了五个苹果和三个深色橡木，右边的结果格里出现了一个鸡蛋。](/images/modules/ultirecipe-craft-zh.webp "UltiRecipe 4.0.0：重载之后，附带的 example_egg 配方就能在工作台里合成。")

| 配置项 | 类型 | 默认值 | 如何生效 |
|---|---|---|---|
| `enabled` | 布尔值 | true | 决定启动时是否创建命令和配方服务；改变后重启 |
| `recipes` | 映射 | {} | 写入配方后 `/recipe reload`，再用 list/count 核对 |

::: warning 整个文件只能有一个 `recipes:`
- 添加第一个配方前，先把 `recipes: {}` 改成 `recipes:`（去掉 `{}`）。直接在 `recipes: {}` 下面加内容，文件就不是有效的 YAML，新配方不会加载。
- 不要再粘贴第二个 `recipes:`。文件里有两个时，只有最后一个有效，前面的配方会全部消失，而且没有警告。
:::

`/recipe` 有意接管原版同名命令；授予/收回原版配方请用 `/minecraft:recipe`。模块别名 `/ultirecipe` 不变。

### 配方形状（Shape）规则

- 必须恰好 3 行，每行 1–3 个字符，三行等宽；本页示例用 3 个字符
- 空格 ` ` 表示该格位不需要放置任何物品
- 其他任意字符在 `ingredients` 中定义对应的材料
- 同一个字符在多个位置出现表示这些位置使用相同材料

### 材料名称参考

材料名称使用 Minecraft 原版的英文名称，建议大写（小写和 `minecraft:` 前缀也能识别），例如：

| 常用材料 | 材料名称 |
|----------|----------|
| 钻石 | `DIAMOND` |
| 铁锭 | `IRON_INGOT` |
| 金锭 | `GOLD_INGOT` |
| 木棍 | `STICK` |
| 石头 | `STONE` |
| 圆石 | `COBBLESTONE` |
| 橡木木板 | `OAK_PLANKS` |
| 苹果 | `APPLE` |
| 线 | `STRING` |
| 皮革 | `LEATHER` |
| 红石 | `REDSTONE` |

完整材料名称列表请参考 [Paper Material 文档](https://jd.papermc.io/paper/26.3/org/bukkit/Material.html)。其中的空气和没有对应物品的方块不能用于配方。

### 配方校验和重载失败

- `output.amount` 必须是未加引号的 1–64 整数；2.0 可用，2.5、0.5、100 或字符串 "1" 会让该条配方被拒绝，不会截断或自动改成范围内的值。
- 产出材料不能为空。未知材料、空气、没有对应物品的方块、不是单字符的配料键、形状中没有对应材料的字母，都会让整个配方不注册。
- 形状为三行、每行 1–3 个字符、三行等宽；本文示例用 3×3。
- 配方结构错误，或 `hollow:`、配料 `D:` 没有值，控制台会点名并跳过这一条，其他有效配方继续注册。

重载后请用 `/recipe list` 和 `/recipe count` 核对结果，不要只看重载成功提示。

`/recipe reload` 先重新读文件。文件不可读或 YAML 有错时，之前加载的配方继续有效，并回复「配方只重载了一部分，共 N 个配方：原因」。`/ul reload UltiRecipe` 遇到同样的错误会回复模块重载失败，旧配方仍有效。修好文件后再重载。

::: warning 文件有错时不要直接重启
重启后不会保留旧配方：模块会在没有任何自定义配方的情况下启动，直到你修好文件并再次重启。原文件不会被覆盖。
:::

`enabled` 是启动开关，两种重载都不会重新创建或删除相关命令和服务，需完整重启。`/upm uninstall UltiRecipe` 在下次重启时生效，重启前配方和命令照常可用；反悔时可用 `/upm revoke UltiRecipe` 撤销。

服务端重新加载数据包后（例如执行 `/minecraft:reload`），自定义配方会自动恢复，不需要再执行 `/recipe reload`。

### 自定义消息

把要修改的键写进 `plugins/UltiTools/pluginConfig/UltiRecipe/messages/zh.yml`（英文写 `en.yml`），然后执行 `/ul reload UltiRecipe`。只写要改的条目即可，格式用 MiniMessage。步骤见[自定义语言](/guide/essentials/language)，6.x 的旧键名见 [UltiRecipe 键名对照表](https://github.com/UltiKits/UltiRecipe/blob/master/docs/migration-6x-to-7x.md)。

启动不会改写已有配方，你自己写的注释也会保留。若通过面板改写配方，条目中不认识的额外键会被丢弃，请先备份。

## 使用教程

### 教程一：创建一把自定义钻石剑

我们来创建一把名为「神圣之剑」的钻石剑，原料是钻石和木棍。

在 `recipes.yml` 的 `recipes:` 下添加（如果还是 `recipes: {}`，先去掉 `{}`）：

```yaml
  holy_sword:
    output:
      material: DIAMOND_SWORD
      amount: 1
      name: "&b&l神圣之剑"
      lore:
        - "&7传说中的神器"
        - "&d攻击时有概率触发神圣光芒"   # 只是显示的文字，不会真的触发效果
    shape:
      - "D  "
      - " D "
      - " S "
    ingredients:
      D: DIAMOND
      S: STICK
```

保存文件后执行 `/recipe reload`，然后在工作台中按如下摆放：

```
钻石  (空)  (空)
(空)  钻石  (空)
(空)  木棍  (空)
```

即可合成「神圣之剑」。`lore` 只是物品上的说明文字，不会带来属性或技能，请不要写会让玩家误解的效果。

### 教程二：拆解两个铁块

将两个铁块竖直摆放，可合成 18 个铁锭，与分别拆解两个铁块的总产量相同。

```yaml
  unpack_iron_blocks:
    output:
      material: IRON_INGOT
      amount: 18
    shape:
      - " I "
      - " I "
      - "   "
    ingredients:
      I: IRON_BLOCK
```

在 Paper 上，如果同一个合成网格也匹配原版配方，运行时添加的自定义配方会优先生效。这个双铁块图案保留了原版的单铁块拆解配方。如果你复制过旧示例，请删除 `compressed_iron` 条目并执行 `/recipe reload`。如需双铁块配方，再添加本示例。

### 教程三：创建不对称配方

配方不需要对称。比如一个锯齿形状的配方：

```yaml
  magic_stick:
    output:
      material: BLAZE_ROD
      amount: 1
      name: "&6魔法棒"
    shape:
      - "G  "
      - "GG "
      - " G "
    ingredients:
      G: GOLD_INGOT
```

### 教程四：一次添加多个配方

你可以在同一个配置文件中定义任意多个配方，每个配方用不同的名称即可。把下面的条目加到文件里已有的 `recipes:` 下，不要再写一个 `recipes:`：

```yaml
  leather_from_flesh:
    output:
      material: LEATHER
      amount: 1
    shape:
      - "FFF"
      - "FFF"
      - "FFF"
    ingredients:
      F: ROTTEN_FLESH

  cobweb_from_string:
    output:
      material: COBWEB
      amount: 1
      name: "&f手工蛛网"
    shape:
      - "S S"
      - " S "
      - "S S"
    ingredients:
      S: STRING
```

添加完毕后执行 `/recipe reload`，所有新配方立即生效。

自己设计配方时，避开原版已有的图案，否则原版的结果会被替换。旧版本页的 `recipe_two`（末影珍珠包）就用了末影箱的图案，抄用后末影箱无法合成，请从文件中删除它并执行 `/recipe reload`。

## 常见问题

### Q: 安装后不生效怎么办？

A: 检查以下几点：
- 确认 UltiTools 版本为 7.8.0 或更高
- 确认 JAR 文件放在 `plugins/UltiTools/plugins/` 目录下（不是 `plugins/` 根目录）
- 新 JAR 安装后完整重启，不能只执行 `/ul reload`
- 检查日志中的启用信息与配方注册数量，不只看一条启用日志
- 检查 `recipes.yml` 中 `enabled` 是否为 `true`

### Q: 改了配置文件没效果？

A: 修改 `plugins/UltiTools/pluginConfig/UltiRecipe/config/recipes.yml` 后，需要执行 `/recipe reload` 来重新加载配方。回复「配方只重载了一部分」说明文件没有读成功，用的还是旧配方，请按提示的原因修改。最常见的两个原因是没有去掉 `recipes: {}` 的 `{}`，以及缩进用了 Tab。你也可以使用 `/ul reload UltiRecipe` 重载整个模块。

### Q: 权限怎么设置？

A: UltiRecipe 的命令只有一个权限节点 `ultirecipe.admin`，默认只有 OP 可以使用。自定义配方本身不需要权限，所有玩家都可以在工作台中使用已注册的配方进行合成。如果需要限制配方使用，可以考虑结合其他插件实现。

### Q: 材料名称填错了会怎样？

A: 如果 `output` 中的材料名称无效，该配方会被跳过并在控制台输出警告。如果 `ingredients` 中材料无效、键不是单字符或 shape 字母缺少材料，整个配方都拒绝注册，并逐项警告。建议使用 `/recipe list` 确认配方是否成功注册。

### Q: 可以创建无序配方（Shapeless Recipe）吗？

A: 当前版本仅支持有序配方（Shaped Recipe）。材料的相对位置必须符合 `shape` 定义的图案。在 Paper 上，也可以左右镜像摆放，或在图案放得下的情况下，将整个图案移到合成网格中的任意位置。暂不支持无序配方。

### Q: 配方名称有什么限制？

A: 配方名称是 YAML 中的键名，会被用作 Minecraft 内部的 NamespacedKey（加上 `ultirecipe_` 前缀）。可用的字符是小写字母、数字、`_`、`-`、`.` 和 `/`。大写字母会转成小写，所以两个名称不能只差大小写。含空格或中文的名称无法注册，控制台会有警告。每个配方名称必须唯一。

### Q: 产出物品可以有自定义附魔吗？

A: 当前版本的配置仅支持自定义名称（`name`）和描述（`lore`），不支持附魔和其他 NBT 属性。如果需要附魔物品，请使用明确支持该功能的其他插件；`lore` 文字本身不会带来任何能力。

### Q: 把 enabled 设为 false 后会怎样？

A: 设为 `false` 并完整重启后，所有自定义配方都不会加载，本模块的命令也不会注册：`/ultirecipe` 不可用，`/recipe` 恢复为原版命令。

## 升级

1. 停止服务器，备份服务器文件和数据库。
2. 先升级 UltiTools，再把旧的 UltiRecipe JAR 换成最新版，然后启动服务器。UltiTools 7.x 会拒绝加载 2.0.0 及更早的模块 JAR。
3. `config/recipes.yml` 不需要改动，已有的值不会被替换。
4. 从 UltiTools 6.x 升级时，旧 `lang/` 文件里的自定义文字不再读取，请按上文「自定义消息」重新填写。

如果用 UPM 更新，`/upm update` 按目录标识 `ultirecipe` 查找本模块；重载和卸载使用模块名 `UltiRecipe`。

## 更新日志

完整记录见 [UltiRecipe 发布页](https://github.com/UltiKits/UltiRecipe/releases)。

### v4.0.0 (2026-12-23)

#### 变更

- 需要 UltiTools 7.8.0 或更高版本，更早的框架会拒绝加载。`config/recipes.yml` 和自定义文案无需改动。

#### 修复

- 服务端重新加载数据包后（例如执行 `/minecraft:reload`），自定义配方会自动恢复。3.0.0 需要执行 `/recipe reload` 或重启。
- 服务端拒绝注册的配方会记录警告，不再计入数量。

### v3.0.0 (2026-12-06)

#### 变更

- 需要 UltiTools 7.1.0 或更高版本、Paper 26.3 和 Java 25。
- 配方的原料和产物必须是物品，空气和没有对应物品的方块会被拒绝。
- `language: auto` 时，命令回复跟随每位玩家的客户端语言；日志和配置注释使用 `fallback-language`。
- 不再读取 `lang/` 文件，自定义文案改写到 `messages/<语言>.yml`。

### v2.0.0 (2026-10-21)

#### 变更

- 本版本需要 UltiTools 6.3.0 或更高版本，更早的框架会拒绝加载它，并警告 UltiTools 版本过旧。UltiTools 6.2.5 在这条警告之前
  还会打印一段 `ConfigConverter` 的 `NoClassDefFoundError` 堆栈，原因以那条警告为准（UltiKits/UltiRecipe#19）。

- `plugin.yml` 现在声明 `identify-string: ultirecipe`，即本模块在 UltiCloud 模块目录中的条目键。框架的更新检查和
  `/upm update` 会跳过未声明该键的模块，因此本模块现在会参与两者：带有同一键的更高发布版本会在启动时提示，
  并可用 `/upm update` 安装（UltiKits/UltiTools-Reborn#474）。

- `/recipe` 会接管同名的原版 `/recipe` 命令；原版命令仍可用 `minecraft:recipe` 调用
  （UltiKits/UltiRecipe#27）。

- （以下自定义方法只适用于 UltiTools 6.x；7.x 见上文「自定义消息」）语言键已从中文句子改为 ASCII 键（例如 `recipe.help.header`）。如果你在自己的语言文件中自定义过本模块的消息——即把官方文件复制一份，文件名以该文件的语言代码加连字符开头
  （例如 `lang/zh-myserver.json`），并在 `plugins/UltiTools/config.yml` 中设置 `language: zh-myserver` 选择它——请把改动重新套到新键上；
  在此之前，改名的消息显示文件名开头那种官方语言的文本。文件名不以官方语言代码加连字符开头的副本仍会被读取，但其中缺少的消息
  都显示英文，并记录一条警告。
  直接在官方语言文件（`lang/en.json`、`lang/zh.json`）中做的修改不会保留：框架会在每次启动以及每次模块重载时恢复官方文件，并把修改过的文件
  保留为 `.bak`（UltiKits/UltiTools-Reborn#616）。从未自定义过消息的服务器无需任何操作。

#### 修复

- UltiRecipe 可在 UltiTools-API 6.3.0 上加载。该框架在模块加载时拒绝它无法存储的配置值类型，此前会以
  `no config converter for ...RecipeConfig$RecipeDefinition`（文件 `config/recipes.yml`，键 `recipes`）拒绝本模块；
  现在本模块为配方注册了转换器。已有的 `recipes.yml` 读出的值不变，文件也不会被改写；读不成配方的条目仍以原来的警告跳过。
  Bukkit 解析器以前会悄悄丢掉的两种写法现在会被点名：完全没有值的配方（`hollow:`）以
  `Skipped recipe 'hollow': expected a mapping, found nothing` 跳过；没有写材料的配料（`D:`）以
  `Skipped recipe '<名称>': ingredients.D: has no value` 跳过该配方（此前它会消失，配方要么被当成无效定义拒绝，要么在有其他配料时
  让那个形状字母变成空格）（UltiKits/UltiRecipe#32）。

- `config/recipes.yml` 中两个配置项（`enabled`、`recipes`）上方的注释现在取自模块的语言文件：`language: en` 的服务器全新安装时
  写入英文注释（此前所有语言下都是中文）。框架在这两项上写下的注释（包括旧版本写下的中文注释）会在下次启动时、以及你修改
  `language` 并执行不带参数的 `/ul reload` 后切换为服务器语言；配置值不变，你自己写的注释保持原样（UltiKits/UltiTools-Reborn#611）
  （UltiKits/UltiRecipe#31）。

- 重新读取 `config/recipes.yml` 失败时，`/ul reload UltiRecipe` 不再一律回复成功。YAML 写错或文件不可读会在框架自己的配置重载中被发现，
  它在本模块的重载代码之前执行（UltiKits/UltiTools-Reborn#589）：回复为 `Module UltiRecipe failed to reload: <原因>`，原因写明
  `config/recipes.yml`，控制台显示框架的 SEVERE 行，之前加载的配方仍然有效。若之后本模块自己的再次读取失败，本模块会把它记进框架的
  重载报告，回复会说明这次重载只完成了一部分，并写明文件和错误（UltiKits/UltiRecipe#30）。

- 重新读取 `config/recipes.yml` 失败（文件不可读、YAML 写错）时，`/recipe reload` 不再回复「配方已重载！」，而是回复
  `配方只重载了一部分，共 <n> 个配方：<原因>`，原因写明文件和错误；之前加载的配方仍然有效（UltiKits/UltiRecipe#33）。

- `config/recipes.yml` 中 `shape` 用到了 `ingredients` 下没有的字母的配方不再注册，控制台警告会点名该配方和按原样书写的字母，例如
  `Recipe 'sword' not registered: shape letter 'S' has no ingredient`；每个这样的字母只点名一次。此前服务器会把该字母当成空格，
  配方变成按一个谁也没写过的图案合成（UltiKits/UltiRecipe#29）。

- `config/recipes.yml` 中带小数的 `output.amount`（例如 `2.5`）现在会让该配方被拒绝，警告按原样引用所写的值：
  `Skipped recipe '<名称>': output.amount: expected a whole number, found 2.5`。此前它会被静默截断，`2.5` 注册为 2 个，
  `0.5` 则被报告为谁也没写过的 `value 0`。`2.0` 仍表示 2（UltiKits/UltiRecipe#24）。

- `config/recipes.yml` 中含有模块无法使用的材料（未知材料，或多于一个字符的材料键）的配方不再注册，控制台警告会按原样点名
  每一个这样的材料，例如 `Recipe 'partial' not registered: ingredient 'S' names an unknown material 'NOT_A_MATERIAL'`。
  此前会跳过该材料并注册配方的其余部分，服务器会把它变成一个用更少材料就能合成的另一张配方，或者报出无从解释的索引错误
  （UltiKits/UltiRecipe#21）。未知产出材料和形状不是三行的警告现在也会按原样引用所写的值。

- `/recipe reload` 现在会先重新读取 `config/recipes.yml` 再重新注册配方，服务器运行中修改文件后无需重启即可生效。
  此前它只会重新注册启动时加载到内存中的配方。若文件无法读取，会重新注册之前已加载的配方，并在控制台警告中写明
  错误（UltiKits/UltiRecipe#12）。

- `language: en` 现在对 `/recipe` 命令描述生效（它在两份语言文件里都缺失，所以任何语言下都显示中文句子），
  也对加载、注册、移除配方时写出的十一条控制台日志生效（`Registered recipe: …`、`Skipped recipe '…': …`
  等），这些日志原先写死为英文，包括 `Skipped recipe` 与 `Invalid output for recipe` 冒号后的原因说明。
  英文措辞不变；`language: zh` 下现在是中文，只有 YAML 路径和出错的取值按原样打印。

- 配方的 `output.material` 与 `output.amount` 现在会按其字段上声明的约束校验（`@NotEmpty`，以及两端均为闭区间的
  `@Range(min = 1, max = 64)`）。此前这两条约束不被任何代码执行：框架只校验配置类自身的顶层键，不会递归进入配方条目，
  而本模块也没有自己做检查。**对运维意味着什么：** 超出 1-64 的 `output.amount` 此前会照写注册并可合成——`amount: 100`
  真的产出一组 100 个——现在会被拒绝，并输出
  `Invalid output for recipe: <name> - output.amount: value 100 is out of range [1, 64]`。是拒绝而不是截断：
  若某台服务器依赖超范围的堆叠数量，必须自行修改该条目，而日志会指明是哪一条。空的或只有空白字符的 `output.material`
  此前也会被拒绝，但走的是 `Material.matchMaterial` 失败那条路，因此与材料名拼错输出同一行
  `Invalid output material for recipe: <name>`；现在输出
  `Invalid output for recipe: <name> - output.material: must not be empty`，留空与拼错终于可以在日志里区分。
  两种情况都只跳过出问题的那一条，文件中其余配方照常注册（UltiKits/UltiRecipe#14）。

- `/ul reload UltiRecipe` 现在会先重载本模块的配置（`config/recipes.yml`）并刷新其语言文件，再由本模块重新注册
  配方。此前本模块替换了框架的重载方法，这两步都不会执行。UltiTools 6.3.0 还会在此时报告
  `@ConditionalOnConfig` 漂移并输出框架自身的模块重载日志（UltiKits/UltiRecipe#11）。

- `/upm uninstall UltiRecipe` 仍会先移除本模块的自定义配方，之后现在还会真正移除其 `/recipe`（`/ultirecipe`）
  命令。此前本模块替换了框架的卸载方法，因此该命令会一直保持生效，直到服务器重启（UltiKits/UltiRecipe#11）。

- `config/recipes.yml` 中的自定义配方现在可以加载。在本模块已发布的每一个版本中，只要 `recipes` 映射中存在
  任意一条配方，模块的加载就会因 `ClassCastException` 中断，没有任何自定义配方被注册，`/recipe list`、
  `/recipe count` 和 `/recipe reload` 都会落到 Minecraft 自带的、参数完全不同的 `/recipe` 命令上；只有随
  模块发布的空默认值（`recipes: {}`）能够加载。不存在可供回退的更早版本——该缺陷在本模块的首次提交中即已存在。
  结构无法读取的配方条目——值不是映射、`output` 不是映射、`output.amount` 不是数字、`shape` 不是列表——现在
  会被单独跳过，并输出一条指明该条目及原因的警告，文件中的其余条目仍会正常注册。完全缺少 `output`、`shape`
  或 `ingredients` 的条目，以及 `ingredients` 下没有任何可用内容的条目，现在会以
  `Invalid recipe definition for: <name>` 被拒绝，该提示会指明是哪一条配方
  （UltiKits/UltiRecipe#16）。

### v1.0.0 (2026-02-15)

新增：
- YAML 配置驱动的有序合成配方（Shaped Recipe）
- 支持所有 Minecraft 原版材料
- 自定义产出物品名称和描述（支持 `&` 颜色代码）
- 自定义产出数量（1-64）
- 热重载配方（`/recipe reload`）
- 配方列表查看（`/recipe list`）
- 配方数量统计（`/recipe count`）
- Tab 补全支持
- `@ConditionalOnConfig` 条件注册，可通过配置完全禁用
- 中英文语言包
