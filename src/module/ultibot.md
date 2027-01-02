# UltiBot（已停止维护）

::: warning 请勿新装 UltiBot
[仓库](https://github.com/UltiKits/UltiBot)已归档，不再更新或分发。还在用的服务器请停用并移除它。移除前不要把 `ultibot.use` 授给普通玩家。这个权限默认只有 OP 拥有，以前授给玩家或组的请先收回。
:::

## 现状

最后一版 1.0.0 只适配过 Minecraft 1.21 和 1.21.1。它需要旧版框架，UltiTools 7.x 无法加载它。GitHub 发布页没有 JAR，`/upm` 也找不到这个模块。

## 如果你的服务器还装着它

1. 停服并备份 `plugins/UltiTools/`。
2. 把 UltiBot 的 JAR 从 `plugins/UltiTools/plugins/` 移到服务器目录外。
3. 启动服务器，在控制台用 `ul list` 确认没有 UltiBot。确认不再需要旧配置后，才删除 `plugins/UltiTools/pluginConfig/UltiBot/`。
