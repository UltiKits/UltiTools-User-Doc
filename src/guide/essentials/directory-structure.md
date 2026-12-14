# 目录结构

全新安装 UltiTools 7.7.1 后，首次启动且未安装模块时，UltiTools 会创建核心配置文件和存放模块 JAR 的目录：

```
plugins/UltiTools/
├── config.yml         核心配置文件
└── plugins/           模块 JAR 目录（未安装模块时为空）
```

添加[消息覆盖文件](/guide/essentials/language)时，请自行创建框架的 `messages/` 目录。

## 详解

### plugins/

存放所有功能模块的 JAR 文件。通过 `/upm install` 安装的模块会自动下载到此目录。你也可以手动放入模块 JAR 文件。

### pluginConfig/

模块加载时，UltiTools 会按需创建 `pluginConfig/<模块名>/`，用于写入模块的配置或自带资源。例如，UltiEssentials 使用 `pluginConfig/UltiEssentials/`。自带消息目录的模块成功启用后，其模块目录下还可能出现 `messages/reference/`。

### sqliteDB/

选用 SQLite 时，UltiTools 会在模块首次请求 SQLite 存储时创建 `sqliteDB/`。打开模块数据库时，会在 `plugins/UltiTools/` 下创建 `sqliteDB/<模块名>.db`。各模块使用各自的数据库文件，没有共用的 `ultitools.db`。

### config.yml

UltiTools 的核心配置文件，包含以下设置：

- **数据存储方式**（`datasource.type`）：json、sqlite 或 mysql
- **语言**（`language`）：`auto` 跟随每位玩家的客户端语言。设为 `zh` 或 `en` 可固定语言。7.x 覆盖文件与 6.x 的旧版 `lang/` 目录见[语言指南](/guide/essentials/language)。
- **邮件**（`email`）：可选的 SMTP 服务
- **面板**（`ultipanel`）：远程能力与日志；在服务器控制台执行 `ulticloud login` 绑定
- **MySQL 连接**（`mysql`）：使用 MySQL 存储时的数据库配置

详见 [配置文件](/guide/essentials/config)。

### .ultikits/credentials.json（服务器根目录，6.3.0 起）

服务器凭据保存在服务器根目录下的 `.ultikits/credentials.json`，不在 `plugins/UltiTools/` 中。已有的 `plugins/UltiTools/data.json` 会迁移到此处。**请勿手动修改或分享凭据文件。** 绑定面板请在服务器控制台执行 `ulticloud login`。
