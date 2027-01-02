# Permissions

## Admin Commands

UltiTools admin commands only check whether the sender is OP. They have no permission node, so LuckPerms and other permission plugins cannot grant them:

| Command | Description | Who can use it |
|---------|-------------|----------------|
| `/ul` (also `/ultitools`, `/ulti`) | Core commands (reload, list, schedule, owed, help) | OPs and the console |
| `/upm` | UPM package manager commands | OPs and the console |
| `ulticloud` | Link the server to the web panel and manage the connection | Server console only |

From 7.18.0, only players with OP can open [Server status](./module#server-status), [Scheduled tasks](./module#schedule), [Owed items](./troubleshoot#owed-items) and the module market. The console and RCON still use text commands.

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

### Defaults Declared by a Module (from 7.10.0) {#module-defaults}

A module can declare the default of its permissions in its own `plugin.yml`. Before 7.10.0 these declarations had no effect, and only OPs had the declared nodes. From 7.10.0 they apply, without a module update. After the upgrade, players may have more or fewer permissions than before:

| Default declared by the module | Who has it from 7.10.0 |
|------|------|
| `true` | Every player |
| `false` | Nobody, not even OPs; you have to grant it |
| `op`, or no default given | OPs only |
| `not op` | Only players who are not OP |

A module can also declare child nodes, which are granted together with their parent.

If a default does not suit you, there are two ways to override it:

- **With a permission plugin**: in LuckPerms, for example, set the node to `true` or `false`.
- **With `permissions.yml` in the server root**: write the node with the default you want, then restart the server.

  ```yaml
  example.node:
    default: op
  ```

  At startup the console shows an `ULTI-6000` warning that lists nodes which already have a definition. You can ignore it for nodes that you wrote in `permissions.yml` yourself.
