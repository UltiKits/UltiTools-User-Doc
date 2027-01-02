# 权限与 LuckPerms

## 命令权限

UltiTools 的管理命令只看是不是 OP，没有对应的权限节点，所以 LuckPerms 等权限插件无法把它们授权给别人：

| 命令 | 说明 | 谁能用 |
|------|------|--------|
| `/ul`（也可写 `/ultitools`、`/ulti`） | UltiTools 核心命令（reload、list、schedule、owed、help） | OP 和控制台 |
| `/upm` | UPM 包管理器命令 | OP 和控制台 |
| `ulticloud` | 关联和管理网页面板连接 | 只能在服务器控制台使用 |

7.18.0 起，只有游戏里的 OP 能打开[服务器状态](./module#server-status)、[定时任务](./module#schedule)、[待发物品](./troubleshoot#owed-items)和模块市场。控制台和 RCON 仍用文字命令。

## 模块权限

请使用各模块文档中列出的权限节点。例如，要让玩家正常使用 [UltiEssentials](/module/ultiessentials) 的家园和传送请求，需要以下节点：

- `ultiessentials.home` — 使用 `/home` 回家
- `ultiessentials.sethome` — 使用 `/sethome` 设置家
- `ultiessentials.homes` — 使用 `/homes` 查看家的列表
- `ultiessentials.delhome` — 使用 `/delhome` 删除家
- `ultiessentials.tpa` — 使用 `/tpa <玩家>` 请求传送
- `ultiessentials.tpaccept` — 使用 `/tpaccept` 接受请求
- `ultiessentials.tpdeny` — 使用 `/tpdeny` 拒绝请求

## 使用 LuckPerms

模块使用普通的 Bukkit 权限，所以任何权限插件都可以用。下面以 [LuckPerms](https://luckperms.net/) 为例。

### 按组设置权限

以下命令让所有普通玩家都能使用家园和传送请求：

```
/lp group default permission set ultiessentials.home true
/lp group default permission set ultiessentials.sethome true
/lp group default permission set ultiessentials.homes true
/lp group default permission set ultiessentials.delhome true
/lp group default permission set ultiessentials.tpa true
/lp group default permission set ultiessentials.tpaccept true
/lp group default permission set ultiessentials.tpdeny true
```

### 给单个玩家设置权限

把 `group default` 换成 `user <玩家名>`：

```
/lp user <玩家名> permission set ultiessentials.home true
/lp user <玩家名> permission set ultiessentials.sethome true
```

### 查看权限

```
/lp user <玩家名> permission info
```

::: tip
推荐使用 LuckPerms 的网页编辑器来管理权限，比命令行更加直观。访问 [luckperms.net/editor](https://luckperms.net/editor)。
:::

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
