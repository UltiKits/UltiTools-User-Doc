# 已知问题

装好后没有命令，或重启后模块没了？先在控制台检查下面三项，再查已有报告。控制台命令不用加 `/`。

1. **服务器版本**。输入 `version`，对照[兼容性](/guide/compatibility)核对 Paper 版本和构建号。
2. **插件版本**。输入 `version UltiTools`。如果找不到插件，或启动日志里有加载错误，先看[故障排除](/guide/essentials/troubleshoot)。能查到版本也要确认插件已启用。
3. **模块状态**。输入 `upm pending` 看是否还有变更等待重启，再用 `ul list` 查已加载的模块名和版本。两份清单的区别见[常见问题](/guide/q-a)。

## 去哪里查已有报告？

- UltiTools 本身的问题，查[框架未解决的缺陷](https://github.com/UltiKits/UltiTools-Reborn/issues?q=is%3Aissue+is%3Aopen+label%3Abug)。旧版本还要查[最新发布说明](https://github.com/UltiKits/UltiTools-Reborn/releases/latest)。
- 只有一个模块出错，先从[模块总览](/module/)查项目名。例如 `UltiTools-Kits` 对应 [UltiKits](https://github.com/UltiKits/UltiKits/issues)。其他模块同样到各自仓库的 Issues 查找，例如 [UltiEssentials](https://github.com/UltiKits/UltiEssentials/issues)。

用报错中不含个人信息的关键词搜索，也看看已经关闭的报告。

## 反馈问题

::: warning 发到公开页面之前先检查日志和截图
删去密码、令牌、设备码、关联链接、玩家 IP 地址和其他个人信息。不要上传凭据文件。
:::

涉嫌框架安全漏洞时，请按[安全说明](https://github.com/UltiKits/UltiTools-Reborn/blob/main/SECURITY.md)私下报告。

其他问题没有相同报告时，到[框架仓库](https://github.com/UltiKits/UltiTools-Reborn/issues)或出错模块的仓库提交。可以复制下面的清单，填上实际结果。

- Paper 版本和构建号、启动服务器时用的 Java 版本（在启动终端运行 `java -version`）
- UltiTools 版本、`ul list` 中的模块和版本
- 出错前的设置和操作，按顺序列出
- 预期结果、实际结果、是否每次都发生
- `logs/latest.log` 中从第一行报错到最后一行原因的完整错误记录，已去掉敏感信息

不确定是哪个模块？先到[社区](/community)提问。
