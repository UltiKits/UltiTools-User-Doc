# 权限与 LuckPerms

## 命令权限

UltiTools 的管理命令只看是不是 OP，没有对应的权限节点，所以 LuckPerms 等权限插件无法把它们授权给别人：

| 命令 | 说明 | 谁能用 |
|------|------|--------|
| `/ul`（也可写 `/ultitools`、`/ulti`） | UltiTools 核心命令（reload、list、help） | OP 和控制台 |
| `/upm` | UPM 包管理器命令 | OP 和控制台 |
| `ulticloud` | 关联和管理网页面板连接 | 只能在服务器控制台使用 |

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
