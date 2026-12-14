---
footer: false
---

# 快速上手

本页将引导你在 5 分钟内完成 UltiTools 的安装和基本配置。

## 前置条件

- [Paper 26.3 build 258](https://papermc.io/downloads/paper) 和 Java 25。这是 UltiTools 7.7.1 的指定组合。
- 纯 Spigot 不受支持。较旧的 Paper 和 Java 版本请参阅[兼容性](/guide/compatibility)。

还没有服务器？请参阅 [Paper 搭建指南](/guide/paper-server)。

::: tip 可选前置插件
- [Vault](https://www.spigotmc.org/resources/vault.34315/) — 经济系统和权限前置（UltiEconomy、UltiKits 等模块需要）
- [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/) — 变量占位符（UltiSideBar 等模块需要）
- [LuckPerms](https://luckperms.net/) — 权限管理（推荐）
:::

## 安装步骤

### 1. 下载 UltiTools

从 [7.7.1 发布页](https://github.com/UltiKits/UltiTools-Reborn/releases/tag/v7.7.1)下载 UltiTools JAR 文件。

### 2. 安装插件

1. 关闭服务端
2. 将 `UltiTools-x.x.x.jar` 放入服务器的 `plugins/` 文件夹
3. 启动服务端

全新安装 UltiTools 7.7.1 后，首次启动且未安装模块时，可找到 `plugins/UltiTools/config.yml` 和空的 `plugins/UltiTools/plugins/` 目录。选用 SQLite 时，使用 SQLite 的模块在打开数据库后会将数据存储在 `plugins/UltiTools/sqliteDB/<模块名>.db` 中。其他路径的创建时机见[目录结构](/guide/essentials/directory-structure)。

### 3. 安装功能模块

UltiTools 核心只是一个框架，你需要安装模块来获得实际功能。

**方法一：使用 UPM 包管理器（推荐）**

在服务器控制台或游戏中（需要 OP 权限）执行：

```
/upm install UltiEssentials
```

安装完成后需要重启服务器。

**方法二：手动安装**

从 [UltiCloud](https://panel.ultikits.com) 下载模块 JAR 文件，放入 `plugins/UltiTools/plugins/` 目录，然后重启服务器。

### 4. 基本配置

编辑 `plugins/UltiTools/config.yml`：

```yaml
# 数据存储方式：json, sqlite, mysql
datasource:
  type: "sqlite"

# 语言：zh 中文, en 英文
language: "zh"
```

修改语言设置后，执行 `/ul reload` 使其生效。修改 `datasource.type` 后，需要重启服务器才能切换存储方式。切换存储方式不会自动迁移已有数据。

如果选择 MySQL，还需设置 `mysql.enable: true`，并按照[数据库指南](/guide/essentials/database)配置可用的数据库连接。

## 常用命令

| 命令 | 说明 |
|------|------|
| `/ul list` | 查看已安装的模块 |
| `/ul reload` | 重载所有配置文件 |
| `/ul reload <模块名>` | 重载指定模块的配置 |
| `/upm list` | 查看可用模块列表 |
| `/upm install <模块名>` | 安装模块 |
| `/upm update all` | 更新所有模块 |

::: warning 注意
以上命令均需要 OP 权限。`/ul reload` 只能重载配置文件，安装新模块或更新 JAR 后需要重启服务器。
:::

## 下一步

- [目录结构](/guide/essentials/directory-structure) — 了解 UltiTools 的文件结构
- [模块管理](/guide/essentials/module) — 详细了解 UPM 包管理器
- [配置文件](/guide/essentials/config) — 深入了解配置选项
- [浏览模块](/module/) — 查看所有可用模块
