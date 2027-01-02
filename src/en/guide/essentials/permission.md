<script setup>
import ManualDiagram from '../../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# Permissions

Want players to set a home without giving them full control of the server? An **operator (OP)** can administer the server. A **permission node** is the name of a specific permission, such as `ultiessentials.sethome`. Grant just the nodes a player needs.

<ManualDiagram kind="choice" title="Who should get the permission?" :items="[
  ['Everyone in the default group', 'group default'],
  ['One player', 'user Steve']
]" />

## Using LuckPerms

This example uses [UltiEssentials](/en/module/ultiessentials) with homes enabled. Stop the server, put the Bukkit version of [LuckPerms](https://luckperms.net/) in `plugins/` and start the server. Check for LuckPerms in `plugins` and UltiEssentials in `ul list`. Use the server console for all `lp` commands below.

### Set Group Permissions

Players inherit the permissions of their groups. New players normally belong to the `default` group. To let them set a home and return to it, run these commands one at a time.

```text
lp group default permission set ultiessentials.sethome true
lp group default permission set ultiessentials.home true
```

Test with a **non-OP** player who has a free home slot. Pick an unused name, such as `cabin`. Run `/sethome cabin`, check the confirmation, walk away, then run `/home cabin`. Stay still during the countdown. You should arrive back where you set the home.

To undo these grants, replace `set` with `unset` and omit `true`. For example, `lp group default permission unset ultiessentials.home` removes the group’s grant. A player may still have access through another grant.

![Unknown command error for /sethome cabin](/images/modules/guide-denied-en.webp "Before the grant, the command can look as if it does not exist.")

![Home set confirmation for cabin](/images/modules/guide-granted-en.webp "After the grant, the same command shows the home name and the number of homes used.")

Only add these if you also want players to list and delete homes and handle teleport requests.

```text
lp group default permission set ultiessentials.homes true
lp group default permission set ultiessentials.delhome true
lp group default permission set ultiessentials.tpa true
lp group default permission set ultiessentials.tpaccept true
lp group default permission set ultiessentials.tpdeny true
```

### Set Permissions for One Player

To grant access just to Steve, skip the group commands above. Replace `Steve` with the player’s actual name.

```text
lp user Steve permission set ultiessentials.sethome true
lp user Steve permission set ultiessentials.home true
```

### View Permissions

Check the result for that player, including inherited permissions. Use `permission info` to see direct assignments.

```text
lp user Steve permission check ultiessentials.sethome
lp user Steve permission check ultiessentials.home
lp user Steve permission info
```

Look for `Result: true` on both checks. If a command is unknown, check the module, the feature switch and both nodes before trying again. You can also run `lp editor` in the console to open the [LuckPerms editor](https://luckperms.net/editor). Keep the link private.

Modules use Bukkit permissions. If you already have a permissions plugin, use the same nodes there.

## Module Permissions

Use the permission nodes listed in each module's documentation. For example, players need these nodes to use homes and teleport requests in [UltiEssentials](/en/module/ultiessentials):

- `ultiessentials.home` — Use `/home` to go home
- `ultiessentials.sethome` — Use `/sethome` to set a home
- `ultiessentials.homes` — Use `/homes` to list homes
- `ultiessentials.delhome` — Use `/delhome` to delete a home
- `ultiessentials.tpa` — Use `/tpa <player>` to request a teleport
- `ultiessentials.tpaccept` — Use `/tpaccept` to accept a request
- `ultiessentials.tpdeny` — Use `/tpdeny` to decline a request

## Admin Commands

UltiTools admin commands only check whether the sender is OP. They have no permission node, so LuckPerms and other permission plugins cannot grant them:

| Command | Description | Who can use it |
|---------|-------------|----------------|
| `/ul` (also `/ultitools`, `/ulti`) | Core commands (reload, list, schedule, owed, help) | OPs and the console |
| `/upm` | UPM package manager commands | OPs and the console |
| `ulticloud` | Link the server to the web panel and manage the connection | Server console only |

From 7.18.0, only players with OP can open [Server status](./module#server-status), [Scheduled tasks](./module#schedule), [Owed items](./troubleshoot#owed-items) and the module market. The console and RCON still use text commands.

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
