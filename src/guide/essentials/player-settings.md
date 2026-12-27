# 个人设置页

7.14.0 起，玩家可以用 `/settings` 打开个人设置页，自己决定某些功能开还是关，例如计分板或自动出售。页面上有哪些开关，由你安装的模块和插件决定。

## 玩家怎样使用

1. 在游戏里执行 `/settings`。
2. 勾选或取消各项开关。每一项前面的方括号里是它所属的模块或插件。
3. 点击「保存」。没有保存就关闭页面，不会有任何改动。

玩家没有权限的开关不会显示。你固定的开关会显示为文字，并注明「服主已固定」。

如果没有任何模块或插件使用这个功能，`/settings` 命令不存在。

## 固定某一项 {#fixed}

你可以替所有有权限用它的玩家固定某个开关，玩家改不了：

1. 在启动日志里找到开关的编号。它以 `module:` 或 `plugin:` 开头，例如 `module:MyTree/fell-tree`。
2. 在 `plugins/UltiTools/config.yml` 里加上编号和 `on` 或 `off`：

```yaml
player-settings:
  fixed:
    module:MyTree/fell-tree: off
```

3. 执行 `/ul reload`。

- 删掉这一行再重载，玩家以前的选择就会恢复生效。
- 写成 `on` 时，没有这项权限的玩家仍然是关闭的。要让他们也能用，请另外给权限。
- 值写错时，控制台和 `/ul reload` 的回复会指出来，改好之前玩家不能选择这一项。编号写错时没有效果，日志也会提示。

## 改名或关闭 {#rename-or-disable}

```yaml
player-settings:
  enabled: true
  command: settings
```

- `command`：打开设置页的命令。名称不能有空格和冒号；`on`、`off`、`yes`、`no` 这样的词要加引号。
- `enabled`：设为 `false` 就不提供设置页。玩家以前的选择仍然有效，`fixed` 也仍然有效，没选过的按模块或插件的默认值。

修改这两项后要重启服务器。旧的 `config.yml` 里没有 `player-settings`，要改时自己加上。

## 常见问题

**`/settings` 打开的是别的插件的页面。** 那个插件先用了这个命令名，UltiTools 会让给它，并在日志里写明是谁。把 `command` 改成别的名称，然后重启。

**装了模块，但没有 `/settings` 命令。** 日志里如果提示第一项设置是在服务器启动之后才登记的，重启一次就会出现。如果没有提示，说明模块没有使用这个功能。

**选择保存在哪里？** 和 UltiTools 的其他数据在一起，见[数据库](/guide/essentials/database)。共用一个 MySQL 数据库的子服共享这些选择。
