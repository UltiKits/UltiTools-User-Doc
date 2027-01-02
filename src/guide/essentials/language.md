<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# 自定义语言与国际化

UltiTools 7.x 自带中英文。只想把控制台改成中文？打开 `plugins/UltiTools/config.yml`，保留 `language: auto`，把 `fallback-language` 设为 `zh`。在控制台输入 `ul reload`，查看日志里的「后备语言」。玩家仍优先使用客户端语言。

## 设置语言

在 `plugins/UltiTools/config.yml` 中设置语言。例如，将玩家语言和服务器回退语言都设为中文：

```yaml
language: zh
fallback-language: zh
```

使用 `language: auto` 可跟随每位玩家的客户端语言。服务器日志和缺少所请求翻译的消息使用回退语言。如果 `fallback-language` 设为自动，它会采用明确指定的 `language`；两者均为自动时，则根据服务器时区选择：中国大陆、香港和澳门的时区使用中文，其他时区一律使用英文，包括云主机和容器常用的 UTC。如果控制台显示英文而你想要中文，请设置 `fallback-language: zh`。修改这些设置后执行 `/ul reload`。

## 自定义消息文本（7.x）

<ManualDiagram kind="steps" title="只改一句提示" :items="[
  ['找键名', '查 reference/zh.yml'],
  ['写新文案', '改 messages/zh.yml'],
  ['看结果', '重载后试一次命令']
]" />

每条消息都有一个键名。例如，对照文件里从外到内的 `ul`、`reload`、`not_found` 三层，合起来就是 `ul.reload.not_found`。下面的 `<locale>` 换成 `zh` 或 `en`。

| 消息来源 | 覆盖文件 |
|---|---|
| 框架 | `plugins/UltiTools/messages/<locale>.yml` |
| 模块 | `plugins/UltiTools/pluginConfig/<module>/messages/<locale>.yml` |

`<module>` 是 `/ul list` 显示的名称。其中四个模块与文档标题不同：UltiChat 是 `UltiTools-Chat`，UltiEconomy 是 `UltiTools-Economy`，UltiKits 是 `UltiTools-Kits`，UltiMenu 是 `UltiTools-Menu`。放错目录的覆盖文件不会生效，也没有任何提示。

1. 查找要修改的消息的键名。框架消息在 `plugins/UltiTools/messages/reference/<locale>.yml`，已加载模块的消息在 `plugins/UltiTools/pluginConfig/<module>/messages/reference/`。这些对照文件每次启动都会重写，修改它们没有效果；请把修改写入上表所列的覆盖文件，也就是 `reference/` 的上一级目录。
2. 为要修改的语言创建 UTF-8 编码的 `.yml` 文件，例如 `zh.yml`。只填写要覆盖的键，保留原文中的占位符，并使用 MiniMessage 标签设置格式。例如，在框架的 `messages/zh.yml` 中填写：

   ```yaml
   ul.reload.not_found: "<red>没有名为 <module> 的已加载模块或已连接插件。</red>"
   ```

3. 修改框架消息或语言设置后，执行 `/ul reload`。修改指定模块的覆盖文件后，执行 `/ul reload <模块名>`。未修改的条目仍使用内置翻译。

要验证示例，请使用消息语言为中文的 OP 账户先执行 `/ul reload`，再执行 `/ul reload MissingModule`。如果 `MissingModule` 已被占用，请换一个未使用的名称。回复应显示新的措辞及你输入的名称。

如果控制台也用中文，执行 `ul reload MissingModule` 就能对照游戏里的提示。修改前的回复如下。

```text
MissingModule 不是已加载的 UltiTools 模块或已连接的外部插件，请使用 /ul list 查看已加载的模块
```

![修改前的红色提示包含 MissingModule 和 /ul list](/images/modules/guide-language-before-zh.webp "修改前，消息会提示你用 /ul list 查模块。")

修改并重载后，同一条命令的回复变短了。

```text
没有名为 MissingModule 的已加载模块或已连接插件。
```

![修改后的红色提示保留了 MissingModule，去掉了查找命令](/images/modules/guide-language-after-zh.webp "重载后输入同一条命令，确认新的提示里还有你输入的名称。")

这里的 `<red>` 用来设置红色，`<module>` 是占位符，显示时会换成你输入的名字。想恢复原文，删掉自己加的这条覆盖，再重载一次。文字没变时，先查当前使用的语言和文件位置。

## 从 6.x 迁移

请保留旧 `lang/` 文件的副本。UltiTools 7.x 不再读取这些文件。`zh-myserver` 等旧名称仍可选中基础语言（此例为 `zh`）。请将 `language` 明确设为基础语言，并在新的覆盖文件中重新编写每条修改。查找当前的点分键名，将消息值改写为 MiniMessage 格式，并保留所需的命名占位符。仅重命名旧文件会保留原来的键名和语法。

## 旧版操作（仅适用于 6.x，自 6.3.0 起）

::: warning 不要直接修改官方语言文件
官方语言文件归 UltiTools 所有，直接修改的官方文件每次启动都会被恢复为自带版本。
要自定义文本，请复制官方文件、改名，并在主配置中选择新名称。
:::

### 官方语言文件在哪里

| 内容 | 目录 | 官方文件 |
|---|---|---|
| UltiTools 本身的消息 | `plugins/UltiTools/lang/` | `zh.json`、`en.json` |
| 各模块的消息 | `plugins/UltiTools/pluginConfig/<模块名>/lang/` | `zh.json`/`en.json` 或 `zh.yml`/`en.yml`（视模块而定） |

### 三步自定义

1. **复制**：在要修改的目录里，把官方文件复制一份，新名称以语言代码加连字符开头，扩展名不变。扩展名前的名称必须以 ASCII 字母或数字开头，并且只能包含 ASCII 字母、数字、`-` 和 `_`；例如 `zh.myserver` 会被拒绝，自定义文件也不会被读取。例如把 `zh.json` 复制为 `zh-myserver.json`。
2. **修改**：编辑这个副本，只保留你要改的条目也可以。
3. **选择**：在 `plugins/UltiTools/config.yml` 中设置：

   ```yaml
   language: "zh-myserver"
   ```

   然后重启服务器或执行 `/ul reload`。

这一个设置同时作用于 UltiTools 和所有模块。想改哪个模块的文本，就在哪个模块的 `lang/` 目录里放一份同名副本；没有这份副本的模块继续使用官方中文。

### 副本里缺少的文本

副本中没有的条目会使用名称开头对应的官方语言补充：`zh-myserver` 用官方 `zh`，`en-myserver` 用官方 `en`。所以副本可以只写你改动的几行，其余文本照常显示。

名称不以已有语言代码开头时（例如 `myserver`），缺少的文本使用英文，控制台会有警告提示改名：UltiTools 自身一条，每个使用这项回退的模块也各有一条。

升级后，如果副本里某条文本的 `%s`/`%d` 个数与新版官方文本不同、同一参数位置的占位符类型变了（例如 `%s` 改为 `%d` 或反过来，即使个数相同），或缺少官方文本中的某个占位符（如 `{PLAYER}`；你自己添加的占位符会保留），这一条会改用官方文本，控制台会有一行警告写明文件和条目；你的文件不会被修改，请按新版官方文件更新这一条。

请给副本起一个模块不会自带的名称，例如 `zh-myserver`。直接用 `en`、`zh` 之外的语言代码（如 `fr`）可能与将来某个版本自带的语言文件同名，到那时你的文件会被当作官方文件恢复（原文件保留为 `.bak`）。

### 你的文件不会被覆盖

自定义文件（如 `zh-myserver.json`）是你的文件：无论启动、`/ul reload`、升级还是更新模块，UltiTools 都不会写入、替换或备份它。写入模块配置文件的说明注释也会使用你的自定义措辞。要删除或改名自定义文件，请先把 `language` 切回官方语言代码，并在自定义文件仍存在时重启或执行 `/ul reload`；否则这些注释可能保留自定义措辞。

### 直接修改了官方文件会怎样

每次启动时，与自带版本不同的官方文件会被恢复为自带版本，你修改过的文件保留在同一目录下，名为 `<文件名>.bak`（已存在时依次为 `.1.bak`、`.2.bak`……，不会覆盖已有文件）。控制台会输出一行提示，说明文件已恢复、备份在哪里，并提醒你改用上面的方法。`/ul reload` 也会这样处理 UltiTools 的官方文件和各模块当前使用语言的官方文件。

要找回修改，请把 `.bak` 文件**复制为自定义文件**（例如 `zh-myserver.json`）并在主配置中选择它。不要把 `.bak` 改回原名：下次启动它还会被恢复。

只读或符号链接的官方文件不会被恢复，控制台会有一行说明。

::: tip 6.3.0 之前的版本
6.3.0 之前，UltiTools 自身的消息不读取磁盘上的语言文件，模块也不支持自定义名称；直接修改模块的官方语言文件会被保留。从 6.2.x 升级后的首次启动会恢复各模块所有自带语言中被修改的官方文件，不只是当前选用的语言。请在每个模块的 `lang/` 目录中查找 `.bak` 文件，再按上面的方法复制为自定义文件。
:::
