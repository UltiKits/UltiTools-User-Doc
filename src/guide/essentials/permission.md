<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# 权限与 LuckPerms

想让普通玩家设家、回家？**OP** 是能管理服务器的管理员。**权限节点**是某项权限的名字，例如 `ultiessentials.sethome`。给玩家开通需要的节点就够了，不必把他设为 OP。

<ManualDiagram kind="choice" title="要让谁用这个功能？" :items="[
  ['默认组里的所有人', 'group default'],
  ['只给玩家 Steve', 'user Steve']
]" />

## 使用 LuckPerms

下面用开启了家园功能的 [UltiEssentials](/module/ultiessentials) 举例。停服，把 [LuckPerms](https://luckperms.net/) 的 Bukkit 版放进 `plugins/`，再开服。在控制台输入 `plugins` 确认有 LuckPerms，输入 `ul list` 确认有 UltiEssentials。下文的 `lp` 命令都在服务器控制台逐行执行。

### 按组设置权限

组里的人会继承这个组的权限。新玩家通常属于默认组 `default`。要让他们设家和回家，只需两条命令。

```text
lp group default permission set ultiessentials.sethome true
lp group default permission set ultiessentials.home true
```

让**非 OP** 玩家试一次。先确认还有空余的家园名额，用没用过的名字，例如 `cabin`。输入 `/sethome cabin`，看到设家成功后走远几步，输入 `/home cabin`。倒计时期间站着别动，传送结束应回到设家的位置。

要撤销这两项授权，逐条把 `set` 改成 `unset`，去掉末尾的 `true`。例如 `lp group default permission unset ultiessentials.home` 只撤销默认组的回家授权。玩家仍可能从别处获得权限。

![普通玩家输入 /sethome cabin 后看到未知命令](/images/modules/guide-denied-zh.webp "授权前，命令明明存在，玩家也可能看到这个提示。")

![玩家收到已设置家园 cabin 的提示](/images/modules/guide-granted-zh.webp "授权后，同一条命令会显示家园名和已用名额。")

想另外开放家园列表、删家和传送请求，再按需执行下面的命令。

```text
lp group default permission set ultiessentials.homes true
lp group default permission set ultiessentials.delhome true
lp group default permission set ultiessentials.tpa true
lp group default permission set ultiessentials.tpaccept true
lp group default permission set ultiessentials.tpdeny true
```

### 给单个玩家设置权限

只想给 Steve 开通，就跳过上面的组授权。把下面的 `Steve` 换成实际玩家名。

```text
lp user Steve permission set ultiessentials.sethome true
lp user Steve permission set ultiessentials.home true
```

### 查看权限

用 `check` 查看这个玩家实际有没有权限，包括从组里继承的。用 `info` 查直接给他的权限。

```text
lp user Steve permission check ultiessentials.sethome
lp user Steve permission check ultiessentials.home
lp user Steve permission info
```

两次检查都应看到 `Result: true`。游戏里提示“未知命令”时，先查模块是否已加载、功能是否开启，再核对两个节点。也可以在控制台输入 `lp editor` 打开 [LuckPerms 网页编辑器](https://luckperms.net/editor)，不要把生成的链接发给别人。

模块使用 Bukkit 权限。已经有其他权限插件时，可以在里面使用相同的节点。

## 模块权限

请使用各模块文档中列出的权限节点。例如，要让玩家正常使用 [UltiEssentials](/module/ultiessentials) 的家园和传送请求，需要以下节点：

- `ultiessentials.home` — 使用 `/home` 回家
- `ultiessentials.sethome` — 使用 `/sethome` 设置家
- `ultiessentials.homes` — 使用 `/homes` 查看家的列表
- `ultiessentials.delhome` — 使用 `/delhome` 删除家
- `ultiessentials.tpa` — 使用 `/tpa <玩家>` 请求传送
- `ultiessentials.tpaccept` — 使用 `/tpaccept` 接受请求
- `ultiessentials.tpdeny` — 使用 `/tpdeny` 拒绝请求

## 命令权限

UltiTools 的管理命令只看是不是 OP，没有对应的权限节点，所以 LuckPerms 等权限插件无法把它们授权给别人：

| 命令 | 说明 | 谁能用 |
|------|------|--------|
| `/ul`（也可写 `/ultitools`、`/ulti`） | UltiTools 核心命令（reload、list、schedule、owed、help） | OP 和控制台 |
| `/upm` | UPM 包管理器命令 | OP 和控制台 |
| `ulticloud` | 关联和管理网页面板连接 | 只能在服务器控制台使用 |

7.18.0 起，只有游戏里的 OP 能打开[服务器状态](./module#server-status)、[定时任务](./module#schedule)、[待发物品](./troubleshoot#owed-items)和模块市场。控制台和 RCON 仍用文字命令。

## 默认权限

默认访问权限取决于模块和命令。上面列出的 UltiEssentials 节点默认都只有 OP 拥有。请向普通玩家显式授予所需节点。

### 模块自己声明的默认值（7.10.0 起） {#module-defaults}

模块可以在自己的 `plugin.yml` 里声明权限的默认值。7.10.0 之前这些声明不起作用，声明的节点一律只有 OP 拥有；7.10.0 起开始生效，不需要更新模块。升级后玩家的权限可能变多，也可能变少：

| 模块声明的默认值 | 7.10.0 起谁拥有 |
|------|------|
| `true` | 所有玩家 |
| `false` | 谁都没有，OP 也没有，需要单独授予 |
| `op`，或没有写默认值 | 只有 OP |
| `not op` | 只有不是 OP 的玩家 |

模块还可以声明子节点，授予父节点时会一起授予。

默认值不合适时，有两种办法覆盖：

- **用权限插件**：例如在 LuckPerms 里把节点设为 `true` 或 `false`。
- **用服务器根目录的 `permissions.yml`**：写上节点和你要的默认值，然后重启服务器。

  ```yaml
  example.node:
    default: op
  ```

  启动时控制台会有一条 `ULTI-6000` 警告，列出已经有定义的节点。如果是你自己写在 `permissions.yml` 里的，不用处理。
