# 权限与 LuckPerms

## 命令权限

UltiTools 的管理命令需要 OP 权限：

| 命令 | 说明 |
|------|------|
| `/ul` | UltiTools 核心命令（reload、list、help） |
| `/upm` | UPM 包管理器命令 |

## 模块权限

请使用各模块文档中列出的权限节点。例如，[UltiEssentials](/module/ultiessentials) 会检查以下节点：

- `ultiessentials.home` — 使用 `/home`
- `ultiessentials.tpa` — 使用 `/tpa <玩家>`

## 使用 LuckPerms

UltiTools 对 [LuckPerms](https://luckperms.net/) 有官方支持。

### 设置权限

```
/lp user <玩家名> permission set ultiessentials.home true
/lp user <玩家名> permission set ultiessentials.tpa true
```

### 按组设置权限

```
/lp group default permission set ultiessentials.home true
/lp group default permission set ultiessentials.tpa true
```

### 查看权限

```
/lp user <玩家名> permission info
```

::: tip
推荐使用 LuckPerms 的网页编辑器来管理权限，比命令行更加直观。访问 [luckperms.net/editor](https://luckperms.net/editor)。
:::

## 默认权限

默认访问权限取决于模块和命令。在 UltiEssentials 3.0.0 中，上述两个节点默认仅 OP 拥有。请向普通玩家显式授予所需节点。
