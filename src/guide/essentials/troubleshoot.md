# 故障排除

## 常见问题

### 插件无法加载

**现象**：启动日志中没有 UltiTools 的加载信息。

**可能原因**：
- JAR 文件没有放在正确的位置（应放在 `plugins/` 目录）
- 纯 Spigot 不受支持。
- 当前版本的 UltiTools 要求使用指定组合：Paper 26.3 build 258 和 Java 25。请对照[兼容性](/guide/compatibility)检查实际使用的服务端和 Java 版本。

**解决方法**：检查 `logs/latest.log`，搜索 `UltiTools` 相关的错误信息。

### 模块无法加载

**现象**：通过 `/upm install` 安装的模块没有生效。

**可能原因**：
- 安装后没有重启服务器（`/ul reload` 不会加载新模块）
- 缺少模块必需的插件，例如 UltiEconomy 需要 Vault。日志中有 `模块 '…' 需要 …，但它没有安装或没有启用`
- 模块是为更新或更旧的 UltiTools 制作的。日志中有 `requires api-version …; refusing to load`，或 `api-version 为 …，低于 … 要求的最低级别`
- 模块 JAR 文件损坏

**解决方法**：
1. 执行 `/upm pending`。它会显示上次启动时各项模块变更的结果，以及还在等待重启的变更；有等待中的变更就重启服务器
2. 在 `logs/latest.log` 中搜索模块名，按上面的原因处理：安装缺少的插件，或换成与你的 UltiTools 匹配的模块版本
3. 仍然无法加载时，再删除模块 JAR 并重新安装

### 数据库连接失败

**现象**：启动日志中出现 MySQL 连接错误，以及下面两行中的一行：

- 以 `UltiTools 没有启动`（控制台语言为英文时是 `UltiTools did not start`）开头：7.10.0 起的行为。服务器还在运行，但模块都没有工作，`/ul` 和 `/upm` 也用不了。
- 以 `数据存储降级`（英文为 `Data store downgraded`）开头：7.9.0 及更早版本的行为，或者打开了 `datasource.allow-json-fallback`。UltiTools 改用了本地 JSON 存储，玩家的数据看起来像是不见了。

::: danger 先停服，再处理
UltiTools 没有启动时，包括登录保护在内的模块功能都不生效，修好之前不要让玩家进服。改用 JSON 存储时，这段时间写入本地的数据，之后**不会合并回** MySQL，服务器开得越久，丢失的新数据越多。
:::

**可能原因**：
- MySQL 服务未启动，或者比 Minecraft 服务器启动得晚
- `config.yml` 中没有设置 `mysql.enable: true`
- `datasource.type` 没有用小写，例如写成了 `MySQL`，或者写了不认识的类型
- `config.yml` 中的数据库连接信息有误，MySQL 拒绝登录
- 数据库不存在（需要提前创建）
- 防火墙阻止了连接

**解决方法**：
1. 停止 Minecraft 服务器
2. 看控制台写的原因，确认 MySQL 服务正在运行
3. 检查 `config.yml` 中的 `datasource.type`、`mysql.enable`，以及 host、port、username、password
4. 确认数据库已创建；没有的话执行 `CREATE DATABASE ultitools;`
5. 测试是否能从服务器连接到 MySQL
6. 启动服务器，确认控制台显示 `数据存储方式：mysql`（英文为 `Data Storage Method: mysql`）。这时先不要让玩家进服
7. 用 `/ul list` 核对该有的模块都已加载、版本正确，再用 `/upm pending` 查看模块变更的结果。UltiTools 没有启动的那次如果正好应用了模块的更新或新安装，它会在这次启动时被撤回：重新执行 `/upm update` 或 `/upm install`，重启后再核对一遍
8. 全部核对通过后，再让玩家进服

重试时间和 `allow-json-fallback` 开关见[配置的存储用不了时](/guide/essentials/database#store-unusable)。

刚升级到 7.10.0 就遇到这个问题的，说明服务器之前可能一直在用 JSON 存储，请先看[升级前的检查](/guide/upgrade#check-datastore)，决定要保留哪一份数据。

### 重载后提示“只重载了一部分” {#partial-reload}

**现象**：执行 `/ul reload <模块名>` 后，提示 `只重载了一部分；未重载：`（英文为 `reloaded partially; not reloaded:`）。在服务器控制台执行时，内容写在控制台日志里。

**原因**：配置文件里有的设置用不了，例如应该写数字的地方写了文字。UltiTools 对它使用默认值，或者跳过了那一条，文件没有改动。7.10.0 之前遇到这种情况也会提示重载成功，只在控制台给出警告。

**解决方法**：按提示里的文件名和键名改正设置，再重载一次。

7.14.1 起，提示里出现 `已删除、不再使用的文件：`（英文为 `removed files that are no longer in use:`）时，后面是你删掉或改名的文件，不用处理；模块自带的文件下次启动可能重新生成。出现 `新增但无法载入、没有使用的文件`（英文为 `new files that could not be loaded and are not in use`）时，按控制台写的原因改好这些文件，再重载一次。

### 日志提示有未完成的欠物品发放 {#owed-items}

**现象**：启动日志里有 `deliveries of items owed to players did not finish`，并提到 `/ul owed list`。

**原因**：7.10.0 起，模块可以先记下欠玩家的物品，等玩家上线后再发放。发放途中服务器崩溃时，UltiTools 不知道玩家有没有拿到，所以不会自动重发，由你决定。没有模块使用这项功能时，不会有这样的记录。

**解决方法**（需要 OP，或在服务器控制台执行）：
1. 执行 `/ul owed list`，查看每条记录的编号、玩家、物品，以及是在哪台服务器上发放的
2. 确认那台服务器没有正在发放，再向玩家核实有没有收到
3. 没有收到的，执行 `/ul owed redeliver <编号>` 重新发放；已经收到的，执行 `/ul owed void <编号>` 作废
4. 上一步会显示一条带确认代码的完整命令，照着再执行一次才会生效

共用一个 MySQL 数据库的服务器也共用这些记录，物品会在玩家接下来加入的那台服务器上发放，不一定是欠物品的那台。

### 日志提示已归还玩家的东西，或读不出保管的东西 {#player-holds}

7.14.0 起，模块和插件可以在一局游戏期间替玩家保管背包和经验，结束后原样归还。东西存放在玩家自己的存档文件里。没有模块或插件使用这项功能时，不会有下面的情况。

**日志里有 `Gave <玩家> back what <模块或插件> had taken on <时间>`**：上次关服前，这局游戏没有正常结束，例如服务器崩溃了。玩家这次进服时，已经拿回自己的东西。后面的数字是归还了多少件物品，以及替换掉了多少件游戏里的物品。你不用处理。玩家不会被送回原来的位置；如果卡在游戏场地里，把玩家传送出来即可。

**玩家看到“服务器没有保存你的背包”**：`spigot.yml` 里的 `players.disable-saving` 是 `true`，崩溃时会丢失东西，所以 UltiTools 拒绝保管，控制台也有一条警告。改成 `false`，然后重启服务器。

**玩家看到“你的东西还在，但没能还给你”**：UltiTools 读不出保管的东西。它没有改动任何内容，也没有命令可以移除这条记录。每次这名玩家进服，日志都会写明是哪个存档文件（主世界目录下的 `players/data/<玩家 UUID>.dat`），以及属于哪一种情况：
- `can only be read by a newer version`：东西是由更新版本的 UltiTools 或 Minecraft 存下的。换回当时的版本，再让玩家重新进服。
- `is damaged`：记录已损坏。先停服，复制一份这个文件留底，再用备份恢复它（玩家的背包、位置等会一起回到备份那时）。没有备份时，可以用 NBT 编辑器删掉 `BukkitValues` 里的 `ultitools:player_hold`，这样玩家能重新参加游戏，但保管的东西就没有了。

::: warning 降级之前先结束所有游戏
退回 7.14.0 之前的版本时，先让所有玩家退出游戏或下线，再正常停服。旧版本不会归还保管的东西；以后升级回来时，玩家在旧版本里得到的物品会被替换掉。
:::

### 命令无效或报错

**现象**：执行 `/ul` 或 `/upm` 命令无反应或报错。

**可能原因**：
- 没有 OP 权限。这时看到的是服务器自带的“未知命令”提示，与命令不存在时一样
- 在游戏内执行了 `ulticloud`，它只能在服务器控制台使用
- 插件未正确加载

**解决方法**：确认你是 OP（`/ul` 和 `/upm` 没有权限节点，权限插件无法授权），或者直接在服务器控制台执行，并检查 `/plugins` 列表中 UltiTools 是否显示为绿色（已加载）。

## 日志位置

- 服务器日志：`logs/latest.log`
- UltiTools 会将错误信息输出到服务器日志中

## 报告 Bug

如果以上方法无法解决你的问题，请通过以下方式反馈：

1. **GitHub Issues**：[github.com/UltiKits/UltiTools-Reborn/issues](https://github.com/UltiKits/UltiTools-Reborn/issues)
2. [社区支持](/community)

反馈时请附上：
- 服务端类型和版本（如 Paper 26.3 build 258）
- Java 版本
- UltiTools 版本
- 完整的报错日志
- 复现步骤
