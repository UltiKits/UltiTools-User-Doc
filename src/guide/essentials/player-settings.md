<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# 个人设置页

玩家可以用 `/settings` 自己开关计分板、自动出售等功能。7.14.0 起，**有模块或已连接的插件提供开关时**，UltiTools 才会提供这个命令。

## 玩家怎样使用

1. 在游戏里执行 `/settings`。
2. 勾选或取消各项开关。每一项前面的方括号里是它所属的模块或插件。
3. 点击「保存」。没有保存就关闭页面，不会有任何改动。
4. 重新打开页面，核对刚才的选择。如果提示保存失败，先重新打开看看实际保存了什么，再决定是否重试。

![个人设置里勾选了示例模块 TreeFeller 的「连锁伐木」](/images/modules/guide-settings-zh.webp "方括号里的 TreeFeller 是提供这个开关的示例模块。你的列表取决于安装的模块和玩家权限。")

<ManualDiagram kind="choice" title="为什么有的开关不能改？" :items="[
  ['没权限', '看不到这一项'],
  ['服主已固定', '只显示文字'],
  ['允许自己选', '勾选或取消，再保存']
]" />

## 固定某一项 {#fixed}

你可以替所有有权限用它的玩家固定某个开关，玩家改不了：

1. 在启动日志里找到开关的编号。它以 `module:` 或 `plugin:` 开头，例如 `module:TreeFeller/fell-tree`。
2. 打开 `plugins/UltiTools/config.yml`，在 `fixed:` 紧接着的下一行写上编号和 `on` 或 `off`，前面空四格。每个开关写一行，各行对齐：

```yaml
player-settings:
  fixed:
    module:TreeFeller/fell-tree: off
```

`module:TreeFeller/fell-tree` 是示例，请换成日志里实际的编号。也可以从文件自带的示例开始改：去掉它前面的 `#` 和 `#` 后面的一个空格。如果你的文件里写的是 `fixed: {}`，先删掉 `{}`。

3. 以管理员身份执行 `/ul reload`，让有权限的玩家重新打开页面。现在应该能看到「服主已固定」和开关状态。

![连锁伐木已关闭，旁边注明服主已固定](/images/modules/guide-fixed-zh.webp "按上面的示例固定为 off 后，原来的勾选框变成了文字。")

- 删掉这一行再重载，玩家以前的选择就会恢复生效。
- 写成 `on` 时，没有这项权限的玩家仍然是关闭的。要让他们也能用，请另外给权限。
- 值写错时，控制台和 `/ul reload` 的回复会指出来，改好之前玩家不能选择这一项。编号写错时没有效果，日志也会提示。

## 改名或关闭 {#rename-or-disable}

```yaml
player-settings:
  enabled: true
  command: settings
```

- `command`：打开设置页的命令。只写命令名即可。名称中不能有空格、冒号或斜杠，开头的一个 `/` 会被忽略。`on`、`off`、`yes`、`no` 这样的词要加引号。名称无效时，日志会提示改用 `/settings`。
- `enabled`：设为 `false` 就不提供设置页。玩家以前的选择仍然有效，`fixed` 也仍然有效，没选过的按模块或插件的默认值。

修改这两项后要重启服务器。请修改已有的 `player-settings`，不要重复添加。7.18.0 起启动时会补齐缺少的设置。支持设置页的早期版本缺少这一节时，可自行添加。

## 常见问题

**`/settings` 打开的是别的插件的页面。** 那个插件先用了这个命令名，UltiTools 会让给它，并在日志里写明是谁。把 `command` 改成别的名称，然后重启。

**装了模块，但没有 `/settings` 命令。** 日志里如果提示第一项设置是在服务器启动之后才登记的，重启一次就会出现。否则先核对 `enabled`、命令名和日志里的开关编号。装了模块也不一定有开关。

**选择保存在哪里？** 和 UltiTools 的其他数据在一起，见[数据库](/guide/essentials/database)。共用一个 MySQL 数据库的子服共享这些选择。
