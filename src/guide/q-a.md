# 常见问题

## 安装和配置

### 如何安装功能模块？

使用 UPM 包管理器：
```
/upm install 模块名
```
安装后需要重启服务器。模块名大多就是文档标题，例如 `/upm install UltiEssentials`，大小写不限；只有 UltiKits 要写成 `/upm install ultikits.kits`。

更新模块时，可以照抄 `/upm check` 显示的名字。从 7.10.1 起，`/upm update` 也认安装名，找不到完全匹配的名字时会忽略大小写。详见[模块管理](/guide/essentials/module#names)。

### 配置文件在哪里？

- 核心配置：`plugins/UltiTools/config.yml`
- 模块配置：`plugins/UltiTools/pluginConfig/模块名/`

“模块名”是 `/ul list` 显示的名称。UltiChat、UltiEconomy、UltiKits 和 UltiMenu 的目录分别是 `UltiTools-Chat`、`UltiTools-Economy`、`UltiTools-Kits` 和 `UltiTools-Menu`，其他模块与文档标题相同。

详见 [配置文件](/guide/essentials/config)。

### 如何切换数据存储方式？

编辑 `plugins/UltiTools/config.yml` 中的 `datasource.type` 字段，可选值为 `json`、`sqlite`、`mysql`。修改后需要重启服务器才能切换存储方式。

如果选择 MySQL，还需设置 `mysql.enable: true`，并按照[数据库指南](/guide/essentials/database)配置可用的数据库连接。

::: warning 注意
切换存储方式不会自动迁移数据，请提前做好备份。

7.10.0 起，如果配置的存储用不了（例如启动时连不上 MySQL），UltiTools 会拒绝启动：服务器还在运行，但所有模块都不工作，包括登录保护。遇到这种情况，不要让玩家进服，按[故障排除](/guide/essentials/troubleshoot#数据库连接失败)的步骤修好、**重启服务器**并核对模块，之后再让玩家进服。7.9.0 及更早版本则会改用本地 JSON 存储继续运行，这段时间的数据之后不会合并回 MySQL，请先停服再修复。
:::

### 如何将服务器连接到网页面板？

1. 在 [panel.ultikits.com](https://panel.ultikits.com) 注册账号
2. 在**服务器控制台**执行 `ulticloud login`，在浏览器打开控制台显示的网址并输入设备码，或打开它给出的直达链接（10 分钟内有效），登录并批准关联服务器
3. 用 `ulticloud status` 查看状态；用 `ulticloud logout` 解除关联

凭据保存在服务器根目录的 `.ultikits/credentials.json`，不是 `config.yml`。请勿手动修改或分享凭据文件。

详见 [账号绑定](/guide/essentials/account-bind)。

## 使用问题

### `/ul reload` 后新安装的模块没有加载？

`/ul reload` 只能重载配置文件，不会加载新模块。安装新模块后必须重启服务器。

### 模块命令和其他插件冲突怎么办？

使用另一个插件的命令时，在前面加上它的插件名：`/插件名:命令`，例如 `/essentials:heal`。

在模块配置里关闭功能通常解决不了冲突：命令仍然被占用，执行时只会提示功能已关闭。如果加前缀不够用，最后的办法是卸载冲突的模块。

### 为什么某些模块需要 Vault？

Vault 是 Minecraft 服务器通用的经济和权限 API。只有 UltiEconomy 必须安装 Vault，没有它就不会加载。UltiKits 没有 Vault 也能加载，只有收费礼包才需要它。

## 其他问题

### UltiTools 是免费的吗？

是的，UltiTools 及其所有官方模块均为免费开源软件。网页面板也可以免费使用，最多激活 3 台服务器；面板另有付费的 Pro 套餐，可以激活更多服务器。

### 如何反馈问题或建议？

- GitHub Issues：[github.com/UltiKits/UltiTools-Reborn/issues](https://github.com/UltiKits/UltiTools-Reborn/issues)
- [社区支持](/community)

### 如何支持 UltiKits？

详见 [支持UltiKits](/guide/sponsor)。
