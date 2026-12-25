# UltiBot（已停止维护）

:::warning
UltiBot 已经停止维护：[仓库](https://github.com/UltiKits/UltiBot)已归档，不再更新，也不再分发。请不要在服务器上新装它；还在用的服务器，建议停用并删除。
:::

## 现状

- GitHub 上没有可下载的 JAR，模块目录里也没有它，所以 `/upm` 装不了。
- 最后一个版本是 1.0.0，只适配过 Minecraft 1.21 和 1.21.1。
- 1.0.0 在 UltiTools-API 7.x 上无法加载：它用到的一个类在 6.3.0 已经移除。

## 如果你的服务器还装着它

建议按下面的步骤删除：

1. 停止服务器。
2. 从 `plugins/UltiTools/plugins/` 目录删除 UltiBot 的 JAR 文件。
3. 不需要旧配置的话，再删除 `plugins/UltiTools/pluginConfig/UltiBot/` 文件夹。
4. 启动服务器。

删除之前，不要把 `ultibot.use` 权限授给普通玩家。这个权限默认只有 OP 拥有；如果以前授给过玩家组，请收回。
