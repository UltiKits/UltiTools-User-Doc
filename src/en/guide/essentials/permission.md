# Permissions

## Admin Commands

UltiTools admin commands require OP permission:

| Command | Description |
|---------|-------------|
| `/ul` | Core commands (reload, list, help) |
| `/upm` | UPM package manager commands |

## Module Permissions

Use the permission nodes listed in each module's documentation. For example, [UltiEssentials](/en/module/ultiessentials) checks these nodes:

- `ultiessentials.home` — Use `/home`
- `ultiessentials.tpa` — Use `/tpa <player>`

## Using LuckPerms

UltiTools has official [LuckPerms](https://luckperms.net/) support.

### Set Permissions

```
/lp user <player> permission set ultiessentials.home true
/lp user <player> permission set ultiessentials.tpa true
```

### Set Group Permissions

```
/lp group default permission set ultiessentials.home true
/lp group default permission set ultiessentials.tpa true
```

### View Permissions

```
/lp user <player> permission info
```

::: tip
The LuckPerms web editor is recommended for managing permissions visually. Visit [luckperms.net/editor](https://luckperms.net/editor).
:::

## Default Permissions

Default access depends on the module and command. In UltiEssentials 3.0.0, both nodes above are OP-only by default. Grant the relevant node explicitly to ordinary players.
