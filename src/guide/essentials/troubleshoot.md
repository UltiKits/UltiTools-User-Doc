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

**现象**：启动日志中出现 MySQL 连接错误，以及以 `数据存储降级`（控制台语言为英文时是 `Data store downgraded`）开头的一行。玩家的数据看起来像是不见了。

::: danger 先停服，再处理
启动时连不上 MySQL，UltiTools 会改用本地 JSON 存储并照常开服。这段时间写入本地的数据，之后**不会合并回** MySQL。服务器开得越久，丢失的新数据越多。
:::

**可能原因**：
- MySQL 服务未启动
- `config.yml` 中没有设置 `mysql.enable: true`
- `datasource.type` 没有用小写，例如写成了 `MySQL`
- `config.yml` 中的数据库连接信息有误
- 数据库不存在（需要提前创建）
- 防火墙阻止了连接

**解决方法**：
1. 停止 Minecraft 服务器
2. 确认 MySQL 服务正在运行
3. 检查 `config.yml` 中的 `datasource.type`、`mysql.enable`，以及 host、port、username、password
4. 确认数据库已创建；没有的话执行 `CREATE DATABASE ultitools;`
5. 测试是否能从服务器连接到 MySQL
6. 启动服务器，确认控制台显示 `数据存储方式：mysql`（英文为 `Data Storage Method: mysql`）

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
