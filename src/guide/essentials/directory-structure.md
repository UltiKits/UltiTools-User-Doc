<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# 目录结构

从放着 `server.properties` 的服务器根目录开始。打开 `plugins/` 找到 UltiTools 的 JAR，再进 `UltiTools/` 找配置和模块。想确认哪些模块已加载，在控制台输入 `ul list`。

<ManualDiagram kind="choice" title="plugins/UltiTools/ 下的文件怎么处理？" :items="[
  ['config.yml 和 pluginConfig/', '先备份，再改设置'],
  ['plugins/', '停服后换模块包'],
  ['sqliteDB/ 和 data/', '停服后整目录备份'],
  ['messages/reference/', '只查阅，别改']
]" />

**升级前要[备份整台服](/guide/upgrade#backup)**，包括世界和隐藏的 `.ultikits/` 目录。用 MySQL 的还要在同一次停服期间单独导出数据库。只留本地数据快照，无法恢复整台服。

全新安装 UltiTools 后，首次启动且未安装模块时，会创建以下内容：

```text
plugins/UltiTools/
├── config.yml             核心配置文件
├── messages/
│   └── reference/         框架消息的对照文件（en.yml、zh.yml）
├── plugins/               模块 JAR 目录（未安装模块时为空）
└── security/
    └── action.log.0       面板操作日志
```

其他目录在用到时才会出现，见下文。

下文的 `<模块名>` 是 `/ul list` 显示的名称。其中四个模块与文档标题不同：UltiChat 是 `UltiTools-Chat`，UltiEconomy 是 `UltiTools-Economy`，UltiKits 是 `UltiTools-Kits`，UltiMenu 是 `UltiTools-Menu`。

## 详解

### plugins/

这里是内层的 `plugins/UltiTools/plugins/`，存放模块 JAR。UltiTools 自己的 JAR 放在外层的 `plugins/`。通过 `/upm install` 安装的模块会在下次重启时自动放入此目录。你也可以手动放入模块 JAR 文件。

### pluginConfig/

模块加载时，UltiTools 会按需创建 `pluginConfig/<模块名>/`，用于写入模块的配置或自带资源。例如，UltiEssentials 使用 `pluginConfig/UltiEssentials/`。自带消息目录的模块成功启用后，其模块目录下还可能出现 `messages/reference/`。

### messages/

- `messages/reference/`：框架自带的全部消息，只用来查键名。每次启动都会重写，修改它没有效果。
- `messages/<locale>.yml`（例如 `messages/zh.yml`）：你自己的覆盖文件，需要时自行创建。

写法见[语言指南](/guide/essentials/language)。

### security/

`action.log.0` 记录面板在这台服务器上执行的操作。文件写满后会依次改名为 `action.log.1`、`action.log.2`……，默认共保留 5 个。

### data/

使用 JSON 存储时，各模块的数据在 `data/<模块名>/` 下。配置的存储用不了而改用 JSON 存储时，数据也写在这里：7.9.0 及更早版本会自动改用，7.10.0 起只有打开 `datasource.allow-json-fallback` 才会，见[数据库指南](/guide/essentials/database#store-unusable)。

### bootstrap/

模块往游戏里加入数据包、附魔等内容时才会出现，由 UltiTools 自行维护，请不要修改。

### sqliteDB/

选用 SQLite 时，UltiTools 会在模块首次请求 SQLite 存储时创建 `sqliteDB/`。打开模块数据库时，会在 `plugins/UltiTools/` 下创建 `sqliteDB/<模块名>.db`。各模块使用各自的数据库文件，没有共用的 `ultitools.db`。旁边的 `-wal` 和 `-shm` 文件也是数据库的一部分，请在停服后备份整个目录。

### snapshots/

7.14.0 起，UltiTools 自动保存的数据副本，每份一个文件夹，里面有恢复步骤 `RESTORE.txt`。旧的副本由 UltiTools 自行清理。见[数据快照](/guide/essentials/database#data-snapshots)。

### step-backups/

7.17.0 起，模块或已连接的插件转换本地数据前，会在这里留一份副本。即使关了自动快照也会保留。请别移走，更新失败时按[启动检查](/guide/upgrade#check)里的说明恢复。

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

### .ultikits/history/（服务器根目录）

关联面板后才会出现，保存最近的历史：最多 5,000 行控制台日志，以及 7 天的玩家进出记录和性能数据。解除关联或凭据被撤销后会删除。把服务器目录交给别人或做备份时，请留意里面有这些内容。
