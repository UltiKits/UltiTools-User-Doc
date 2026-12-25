# Permissions

## Admin Commands

UltiTools admin commands only check whether the sender is OP. They have no permission node, so LuckPerms and other permission plugins cannot grant them:

| Command | Description | Who can use it |
|---------|-------------|----------------|
| `/ul` (also `/ultitools`, `/ulti`) | Core commands (reload, list, help) | OPs and the console |
| `/upm` | UPM package manager commands | OPs and the console |
| `ulticloud` | Link the server to the web panel and manage the connection | Server console only |

## Module Permissions

Use the permission nodes listed in each module's documentation. For example, players need these nodes to use homes and teleport requests in [UltiEssentials](/en/module/ultiessentials):

- `ultiessentials.home` — Use `/home` to go home
- `ultiessentials.sethome` — Use `/sethome` to set a home
- `ultiessentials.homes` — Use `/homes` to list homes
- `ultiessentials.delhome` — Use `/delhome` to delete a home
- `ultiessentials.tpa` — Use `/tpa <player>` to request a teleport
- `ultiessentials.tpaccept` — Use `/tpaccept` to accept a request
- `ultiessentials.tpdeny` — Use `/tpdeny` to decline a request

## Using LuckPerms

Modules use normal Bukkit permissions, so any permission plugin works. The examples below use [LuckPerms](https://luckperms.net/).

### Set Group Permissions

These commands let all ordinary players use homes and teleport requests:

```
/lp group default permission set ultiessentials.home true
/lp group default permission set ultiessentials.sethome true
/lp group default permission set ultiessentials.homes true
/lp group default permission set ultiessentials.delhome true
/lp group default permission set ultiessentials.tpa true
/lp group default permission set ultiessentials.tpaccept true
/lp group default permission set ultiessentials.tpdeny true
```

### Set Permissions for One Player

Replace `group default` with `user <player>`:

```
/lp user <player> permission set ultiessentials.home true
/lp user <player> permission set ultiessentials.sethome true
```

### View Permissions

```
/lp user <player> permission info
```

::: tip
The LuckPerms web editor is recommended for managing permissions visually. Visit [luckperms.net/editor](https://luckperms.net/editor).
:::

## Default Permissions

Default access depends on the module and command. The UltiEssentials nodes listed above are all OP-only by default. Grant the relevant nodes explicitly to ordinary players.
