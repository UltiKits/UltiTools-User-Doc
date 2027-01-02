<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# UltiEssentials

Use UltiEssentials to let players set homes, visit friends and travel to public warps. Server owners can also add name tags, manage bans and protect chests. Choose the features you want, then grant access to them.

<div class="module-gallery">

![Four homes with coordinates in two columns and a 4/5 counter](/images/modules/gallery/ultiessentials-1-homes-en.webp "This player has used four of five home slots and can still set one more home.")

![Five warp destinations including the market and arena](/images/modules/gallery/ultiessentials-2-warps-en.webp "The warp list offers five public destinations.")

![Player titles under cherry trees with a scoreboard on the right](/images/modules/gallery/ultiessentials-3-hud-en.webp "The sidebar, name tags and Tab list show player details together.")

</div>

::: warning Upgrading from an older version?
Read [Upgrading](#upgrading-an-older-installation) first. Stop the server and make a backup before you upgrade.
:::

## Feature Overview

| What players or staff need | Settings under `features` |
|---|---|
| Homes, teleport requests, warps and return trips | `home`, `tpa`, `warp`, `back` |
| Spawn, lobby, random travel and recall | `spawn`, `lobby`, `wild`, `recall` |
| Name tags, sidebar, Tab list and server list description | `nameprefix`, `scoreboard`, `tab-bar`, `motd` |
| Flight, health and hunger, speed, game mode and vanish | `fly`, `heal`, `speed`, `gamemode`, `hide` |
| Inventory inspection, whitelist, bans and chest locks | `invsee`, `whitelist`, `ban`, `chestlock` |
| Aliases, scheduled commands and death penalties | `commandalias`, `scheduled-commands`, `deathpunish` |

## Installation

Install [UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/tag/v7.18.0) 7.15.0 or later. See [Quick Start](/en/guide/quick-start) if you need help. PlaceholderAPI is optional. If installed, use 2.12.3 or later.

- **Install via UPM.** As an operator (OP), run `/upm install UltiEssentials`. Check for the request with `/upm pending`, then restart. Omit the leading slash in the console.
- **Install manually.** Stop the server. Download `UltiEssentials-5.1.1.jar` from the [UltiEssentials release](https://github.com/UltiKits/UltiEssentials/releases/tag/v5.1.1). Move any old JAR out of `plugins/UltiTools/plugins/`, put the new one there and start the server.

Choose one method. Check for `UltiEssentials` and a version number in `/ul list`. Restart whenever you change the JAR.

## Quick Start

### Choose which features to offer

Back up `plugins/UltiTools/pluginConfig/UltiEssentials/config/essentials.yml`. The settings above are under `features` in that file. Name tags, scheduled commands and death penalties start off. The other features in the table start on.

<ManualDiagram kind="choice" title="Who needs access?" :items="[
  ['Only certain players', 'Grant permissions by command'],
  ['Disable a feature for everyone', 'Change its enabled setting and reload']
]" />

::: danger Check existing protections first
Turning off `ban.enabled` stops this module from checking bans. Banned players may be able to join. Turning off `chestlock.enabled` removes protection from locked containers. Leave both on when you just want to limit commands.
:::

To offer regular players only homes, leave `home.enabled` set to `true` and grant the three permissions below. To disable random travel server-wide, change `enabled` under the existing `wild` section to `false`. Keep the distance and cooldown settings. **Never overwrite the file with a snippet or add a second `features` section.**

Save and run `/ul reload UltiEssentials`. Check with someone who could use `/wild` before. To bring it back, restore the original value and reload.

### Set a home as a regular player

1. With [LuckPerms](/en/guide/essentials/permission) installed, run these lines in the server console. They apply to everyone in the default group.

```text
lp group default permission set ultiessentials.sethome true
lp group default permission set ultiessentials.home true
lp group default permission set ultiessentials.homes true
```

2. As a non-OP, stand by your front door and run `/sethome base`. Your first home should show a count of `1/3`. **Reusing a name moves that home here.** Test with a new name.

![Chat confirms that base is saved and one home slot is in use](/images/modules/ultiessentials-sethome-en.webp "The name base and the count 1/3 confirm that the first home was saved.")

3. Walk a few blocks away, run `/homes` and click `base`. Stand still for three seconds. You should be back at your door. You can also run `/home base`.

![The home countdown ends with a successful teleport](/images/modules/ultiessentials-home-en.webp "Wait for the success message before moving.")

## Usage Tutorials

### Using the Home System {#tutorial-2-using-the-home-system}

Run `/sethome` without a name to set your default home. Save a second location with `/sethome farm` and return with `/home farm`. To allow deletion, grant `ultiessentials.delhome`. Check the name and coordinates in `/homes` before removing a home with `/delhome farm`.

Run `/homes` to see up to eight homes per page. Hover for the full name, world and coordinates. Select a home to teleport. Without the [server resource pack](/en/guide/essentials/module#dialog-panel), players get the same actions in a plain dialog.

If your client cannot display dialogs, use `/home <name>` or `/warp <name>` to teleport.

By default each player can have up to 3 homes (configurable via `features.home.default-max-homes`). Operators have no limit by default, so test the limit for normal players with an account that is not an operator.

### Using TPA Teleport {#tutorial-3-using-tpa-teleport}

A TPA request asks another player for permission to teleport. Give both players the following permissions to invite, accept and decline.

```text
lp group default permission set ultiessentials.tpa true
lp group default permission set ultiessentials.tpahere true
lp group default permission set ultiessentials.tpaccept true
lp group default permission set ultiessentials.tpdeny true
```

- To visit Sam, run `/tpa Sam`. When Sam runs `/tpaccept`, you move to Sam.
- To invite Sam over, run `/tpahere Sam`. Sam moves to you after accepting.
- The recipient can decline with `/tpdeny`. Requests expire after 30 seconds by default. Wait 10 seconds before sending another. If either player leaves, the request clears.

![A player asks to teleport to Sam and waits for a response](/images/modules/ultiessentials-ask-en.webp "After /tpa Sam, the sender waits for Sam to respond.")

![An incoming request from Sam with commands to accept or deny](/images/modules/ultiessentials-receive-en.webp "When Sam sends the request, you see both ways to respond.")

### Creating and Using Warps {#tutorial-4-creating-and-using-warps}

1. As an OP, stand on a safe landing spot and run `/setwarp shop`. For a restricted destination, add a permission name, as in `/setwarp vip vip.warp.access`. Grant `vip.warp.access` only to the players you select.
2. To let regular players browse and use warps, run these commands in the console.

```text
lp group default permission set ultiessentials.warp.list true
lp group default permission set ultiessentials.warp.use true
```

3. As a regular player, run `/warps` from another location and click `shop`, or type `/warp shop`. Wait three seconds. Each page shows up to eight accessible warps. To undo the example, an admin can run `/delwarp shop` and check the list.

**List permissions only open the list.** Clicking also requires permission to teleport. Homes and warps share `features.home.cancel-on-move`. By default, moving more than one block cancels the countdown. Clicks teleport directly. If another plugin blocks home commands during combat, check that it also blocks teleportation itself.

With `features.warp.enabled: false`, players cannot create or travel to warps. Existing warps can still be listed or deleted. To prevent that, revoke `ultiessentials.warp.list` and `ultiessentials.warp.delete` respectively.

### Add a name tag {#name-tags}

**If you use teams, test on a copy first.** A name tag moves the player to a new scoreboard team. Record current team membership before enabling tags. Check it after disabling them and restore memberships as needed.

Edit the existing `features.nameprefix` in `essentials.yml`. This gold prefix applies to everyone without a placeholder expansion.

```yaml
features:
  nameprefix:
    enabled: true
    prefix-format: "&6[Guide] &r"
    suffix-format: ""
    update-interval: 5
```

Run `/ul reload UltiEssentials` and ask another player to look above your head. They should see `[Guide]` within about five seconds. Set `enabled` back to `false` and reload to turn it off.

The default name prefix uses `%vault_prefix%`, which needs PlaceholderAPI and its Vault expansion (`/papi ecloud download Vault`, then `/papi reload`). Without them the placeholder is shown as it is written. The prefix and the suffix can each have up to 64 characters; the rest is cut off.

### Setting Up Spawn and Lobby {#tutorial-1-setting-up-spawn-and-lobby}

**Setting spawn changes where players respawn by default.** To keep beds and respawn anchors working, set `spawn.teleport-on-respawn` to `false` in [spawn.yml](#spawn-config-config-spawn-yml) and reload first.

1. As an OP, stand at a safe spawn location and run `/setspawn`. Move to the lobby and run `/setlobby`. New players go to spawn on their first visit by default.
2. Grant `ultiessentials.spawn.teleport` and `ultiessentials.lobby.teleport`. Ask a regular player to check both destinations with `/spawn` and `/lobby`.

### Configuring Scheduled Commands {#tutorial-5-configuring-scheduled-commands}

**Try each command in the console first.** In both examples, change only the matching section under `features` and run `/ul reload UltiEssentials`.

Enable scheduled commands in `config/essentials.yml`:

```yaml
features:
  scheduled-commands:
    enabled: true
    commands:
      - "300:say Use /spawn to return to spawn."  # Runs every 300 seconds
      - "600:say Reminder: follow server rules!" # Runs every 600 seconds
      - "3600:save-all"                                  # Auto-save every hour
```

The format is `interval_seconds:console_command`. Commands run as console with full permissions.

### Configuring Death Penalty {#tutorial-6-configuring-death-penalty}

::: danger This example takes money and changes death drops
Back up player and economy data. Test on a copy with a non-OP account. Withdrawals require Vault and a compatible economy plugin. A `money.max` of `0` removes the cap. To disable withdrawals, set `money.enabled` to `false`.
:::

```yaml
features:
  deathpunish:
    enabled: true
    money:
      enabled: true          # Lose money on death (requires Vault)
      percent: 10.0          # Lose 10% of balance
      max: 1000.0            # Max loss of 1000
    item:
      enabled: true
      drop-chance: 50.0      # 50% chance each stack drops
      keep-other: true       # Keep items that didn't drop
      whitelist:
        - "DIAMOND_SWORD"    # Diamond sword never drops
    exp:
      enabled: true
      percent: 20.0          # XP dropped at the death location is lowered by 20% of total XP
    world-whitelist:
      - "world_creative"     # No penalty in creative world
```

- `exp` only lowers the experience orbs dropped at the death location. It takes nothing else from the player.
- The death penalty message names only the money and experience actually taken. A part is left out if the economy plugin refuses the withdrawal or the death drops no experience, and no message is sent if nothing was taken and no item dropped.
- `whitelist` only protects items while `keep-other` is `true`. With `false`, the module leaves all original drops in place.
- Players with the `ultiessentials.deathpunish.bypass` permission are exempt from death penalties. Operators have it by default, so test with an account that is not an operator.

![The death penalty message lists lost experience](/images/modules/ultiessentials-penalty-en.webp "Only the XP penalty is on here. The player had 100 XP, so a 20% penalty reduced the drop by 20 XP.")

### Using Chest Locks {#tutorial-7-using-chest-locks}

1. Stand within 5 blocks and look at the chest (or other container) you want to lock
2. Type `/lock`. Placing a container does not automatically create a lock or make you its owner. The first player with `ultiessentials.lock` who successfully locks it becomes the lock owner, regardless of who placed it.
3. To view lock info, type `/unlock info`.
4. To remove the lock, look at the chest and type `/unlock`. The lock owner can do this, as can an administrator with `ultiessentials.lock.admin`. Both need `ultiessentials.lock` to use the command.

![Chat confirms the lock, names the owner and confirms removal](/images/modules/ultiessentials-locks-en.webp "Check the owner before unlocking the container.")

You can lock chests, trapped chests, barrels, shulker boxes of every color, furnaces, blast furnaces, smokers, hoppers, droppers, dispensers and brewing stands.

Explosions do not destroy a locked container, pistons cannot move it, and hoppers cannot take items out of it.

To let an administrator open or break another player’s locked container without unlocking it first, set `features.chestlock.admin-bypass` to `true` and grant the administrator `ultiessentials.lock.admin`.

**With `admin-bypass` off, even administrators cannot open or break another player’s container while it is locked.** Administrators with both `ultiessentials.lock` and `ultiessentials.lock.admin` can still use `/unlock` first, then open or break the container.

## Commands

Commands that target an online player need the full name; upper and lower case do not matter. With Steve online, `/tpa Ste` reports that the player is not online.

### Teleport Commands

These commands can only be run by players in the game.

| Command | Description | Permission |
|---------|-------------|------------|
| `/back` | Return to previous teleport location (this module’s teleports only, cleared on logout) | `ultiessentials.back` |
| `/spawn` | Teleport to spawn point. On a new installation, set it with `/setspawn` first; until then the command reports "Spawn world does not exist" | `ultiessentials.spawn.teleport` |
| `/setspawn` | Set current location as spawn point | `ultiessentials.spawn.set` |
| `/lobby` or `/hub` | Teleport to lobby. Until `/setlobby` has been used, this is 0, 64, 0 in the world named `world` | `ultiessentials.lobby.teleport` |
| `/setlobby` or `/sethub` | Set current location as lobby | `ultiessentials.lobby.set` |
| `/wild` or `/rtp` | Random teleport to a safe outdoor location around your current position (60-second cooldown by default, configurable). Tries up to 10 places, then asks you to try again later | `ultiessentials.wild` |
| `/recall <player>` | Bring an online player to you at once, without asking them | `ultiessentials.recall.other` |

![Chat confirms a return to the previous location](/images/modules/ultiessentials-back-en.webp "Use /back after going home to return to where you started.")

### Home System Commands

These commands can only be run by players in the game.

| Command | Description | Permission |
|---------|-------------|------------|
| `/home` or `/h` | Teleport to default home (named "home"), or first home if none named "home" | `ultiessentials.home` |
| `/home <name>` | Teleport to a specific home | `ultiessentials.home` |
| `/sethome` or `/sh` | Set default home (named "home") | `ultiessentials.sethome` |
| `/sethome <name>` | Set a named home. If you already have a home with that name, it moves to your current location | `ultiessentials.sethome` |
| `/delhome <name>` | Delete a home (aliases: `/deletehome`, `/rmhome`) | `ultiessentials.delhome` |
| `/homes` or `/homelist` | List all homes with coordinates | `ultiessentials.homes` |

Home names can have up to 32 characters and ignore upper and lower case.

### TPA Request Commands

These commands can only be run by players in the game.

| Command | Description | Permission |
|---------|-------------|------------|
| `/tpa <player>` | Request to teleport to another player | `ultiessentials.tpa` |
| `/tpahere <player>` or `/tphere <player>` | Request another player to teleport to you | `ultiessentials.tpahere` |
| `/tpaccept` | Accept a teleport request (aliases: `/tpyes`, `/tpok`) | `ultiessentials.tpaccept` |
| `/tpdeny` | Deny a teleport request (aliases: `/tpno`, `/tpcancel`) | `ultiessentials.tpdeny` |

### Warp System Commands

These commands can only be run by players in the game.

| Command | Description | Permission |
|---------|-------------|------------|
| `/warp <name>` | Teleport to a warp point | `ultiessentials.warp.use` |
| `/warps` | List all accessible warp points (aliases: `/warplist`, `/listwarp`) | `ultiessentials.warp.list` |
| `/setwarp <name> [permission]` | Create a warp at current location, optionally with a required permission (aliases: `/swarp`, `/addwarp`) | `ultiessentials.warp.set` |
| `/delwarp <name>` | Delete a warp point (aliases: `/deletewarp`, `/rmwarp`, `/removewarp`) | `ultiessentials.warp.delete` |

Warp names can have up to 32 characters and ignore upper and lower case. `/setwarp` refuses a name that already exists; to move a warp, delete it with `/delwarp` and create it again.

### Player Status Commands

A plus sign means both permissions are required. For example, `ultiessentials.fly.other` alone does not let someone run `/fly Steve`.

These commands can only be run by players in the game.

| Command | Description | Permission |
|---------|-------------|------------|
| `/fly` | Toggle your flight mode | `ultiessentials.fly` |
| `/fly <player>` | Toggle another player's flight mode | `ultiessentials.fly` + `ultiessentials.fly.other` |
| `/heal` | Restore your health to full | `ultiessentials.heal.self` |
| `/heal <player>` | Restore another player's health | `ultiessentials.heal.self` + `ultiessentials.heal.other` |
| `/feed` | Restore your hunger to full | `ultiessentials.heal.self` |
| `/feed <player>` | Restore another player's hunger | `ultiessentials.heal.self` + `ultiessentials.heal.other` |
| `/speed <0-10>` | Set movement speed (0 = reset, 1-10 = multiplier) | `ultiessentials.speed` |
| `/speed reset` | Reset movement speed to default | `ultiessentials.speed` |
| `/gm <mode>` | Change your game mode | `ultiessentials.gamemode.self` |
| `/gm <mode> <player>` | Change another player's game mode | `ultiessentials.gamemode.self` + `ultiessentials.gamemode.other` |
| `/gms` | Shortcut to survival mode | `ultiessentials.gamemode.self` |
| `/gmc` | Shortcut to creative mode | `ultiessentials.gamemode.self` |
| `/gma` | Switch yourself to adventure mode | `ultiessentials.gamemode.self` |
| `/gmsp` | Shortcut to spectator mode | `ultiessentials.gamemode.self` |
| `/hide` or `/vanish` | Toggle vanish mode (invisible to other players) | `ultiessentials.hide` |

![Flight mode switches on and then off](/images/modules/ultiessentials-flight-en.webp "Try /fly twice while standing on the ground. The second command turns flight off.")

The number for `/speed` is a multiple of the default speed. Walking stops at five times the default, so `/speed 5` to `/speed 10` are the same on foot; flying goes up to ten times. `features.speed.max-speed` sets the highest number you can enter.

![Speed changes to 2 and then returns to the default](/images/modules/ultiessentials-speed-en.webp "Try /speed 2 for double speed, then use /speed reset to return to normal.")

Game mode arguments: `0` / `s` / `survival` = Survival, `1` / `c` / `creative` = Creative, `2` / `a` / `adventure` = Adventure, `3` / `sp` / `spectator` = Spectator.

### Ban System Commands

These commands can be run by players and from the console.

| Command | Description | Permission |
|---------|-------------|------------|
| `/ban <player> [reason]` | Permanently ban a player (alias: `/eban`) | `ultiessentials.ban` |
| `/tempban <player> <duration> [reason]` | Temporarily ban a player (alias: `/tban`) | `ultiessentials.ban.temp` |
| `/unban <player>` | Unban a player | `ultiessentials.unban` |
| `/banip <ip> [reason]` | Permanently ban an IP address and kick the online players who use it | `ultiessentials.banip` |
| `/unbanip <ip>` | Lift an IP ban | `ultiessentials.unbanip` |
| `/banlist [page]` | View the ban list (alias: `/bans`) | `ultiessentials.banlist` |

- You can only ban a player who has joined this server. A name that has never joined is refused.
- A reason can contain several words without quotes, for example `/ban Steve griefing the market`. Without a reason, "No reason" is recorded.
- Units for a temporary ban: `w` weeks, `d` days, `h` hours, `m` minutes, `s` seconds. Combinations work: `1d12h30m` = 1 day 12 hours 30 minutes. Every number needs a unit: `1h30m` works, `1h30` and `30` are refused.
- `/unban` and `/unbanip` only lift this module's bans, and `/unban` ignores upper and lower case. If the same player or IP is also on the server's own ban list, the command tells you; lift that ban with vanilla `/minecraft:pardon` or `/minecraft:pardon-ip`.

### Management Commands

`/armorsee` opens a read-only dialog with four armor slots and the offhand. Empty slots show “None”. Hover for details. If the dialog cannot be opened, a read-only chest opens instead, provided both players are online, the viewer is alive and still has permission, and inspection is enabled.

The `/armorsee` panel currently shows items without custom names in English. Hover to see the item name in your client language.

These commands can only be run by players in the game.

| Command | Description | Permission |
|---------|-------------|------------|
| `/invsee <player>` | Open a player's inventory; you can take and add items | `ultiessentials.invsee` |
| `/endersee <player>` or `/echest <player>` | Open a player's ender chest; you can take and add items | `ultiessentials.endersee` |
| `/armorsee <player>` | View a player's armor and offhand (read-only) | `ultiessentials.armorsee` |
| `/lock` | Lock the container you are looking at | `ultiessentials.lock` |
| `/unlock` | Unlock the container you are looking at | `ultiessentials.lock` |
| `/unlock info` | View lock information for a container | `ultiessentials.lock` |
| `/scoreboard` | Toggle scoreboard display | `ultiessentials.scoreboard` |
| `/scoreboard on` | Enable scoreboard | `ultiessentials.scoreboard` |
| `/scoreboard off` | Disable scoreboard | `ultiessentials.scoreboard` |

![Sam’s inventory with bread and apples in the upper slots](/images/modules/ultiessentials-invsee-en.webp "/invsee Sam opens Sam’s live inventory. Moving an item changes what Sam has.")

![Equipment view showing Sam’s armor and offhand](/images/modules/ultiessentials-armor-en.webp "Use /armorsee Sam for a read-only check of armor and the offhand.")

### Whitelist Commands

These commands can be run by players and from the console and all need `ultiessentials.whitelist.manage`.

| Command | Description |
|---------|-------------|
| `/wl add <player>` | Add player to whitelist |
| `/wl remove <player>` | Remove player from whitelist |
| `/wl list` | View whitelist |
| `/wl on` | Enable whitelist |
| `/wl off` | Disable whitelist |
| `/wl status` | View whitelist status |

## Permissions

Decide how to protect shared storage and public farms before granting `ultiessentials.lock` to the default group. Players in that group can claim unlocked containers, including ones placed by someone else.

The [command tables](#commands) group permissions by feature. Only OPs have them by default. For homes, warps and requests, use the examples above. For other features, run only the lines you need in the console.

```text
lp group default permission set ultiessentials.back true
lp group default permission set ultiessentials.spawn.teleport true
lp group default permission set ultiessentials.lobby.teleport true
lp group default permission set ultiessentials.wild true
lp group default permission set ultiessentials.delhome true
lp group default permission set ultiessentials.lock true
lp group default permission set ultiessentials.scoreboard true
```

**Additional permissions**

Grant these only where needed.

| Permission | Effect |
|---|---|
| `ultiessentials.home.max.<number>` | Set the home limit to a number from 1 to 100. The highest matching number takes precedence. Has no effect together with `ultiessentials.home.unlimited`. |
| `ultiessentials.home.unlimited` | Allow unlimited homes; takes precedence over a numbered limit. `/homes` and `/sethome` show the limit as "unlimited". |
| `ultiessentials.home.nowarmup` | Skip the home teleport warmup. |
| `ultiessentials.warp.nowarmup` | Skip the warp teleport warmup. |
| `ultiessentials.hide.see` | See vanished players |
| `ultiessentials.lock.admin` | [When to unlock a container before opening or breaking it](#tutorial-7-using-chest-locks) |
| `ultiessentials.deathpunish.bypass` | Bypass death penalty |

## Configuration

All configuration files are located in `plugins/UltiTools/pluginConfig/UltiEssentials/`.

### Main Config: config/essentials.yml

::: details Show all default settings
```yaml
features:
  # ===== Teleport Features =====
  back:
    enabled: true                    # Enable /back command
  spawn:
    enabled: true                    # Enable /spawn command
  lobby:
    enabled: true                    # Enable /lobby command
  recall:
    enabled: true                    # Enable /recall command
  wild:
    enabled: true                    # Enable /wild random teleport
    max-range: 10000                 # Maximum teleport range (blocks, 100-100000)
    min-range: 100                   # Minimum teleport range (blocks, 10-10000)
    cooldown: 60                     # Cooldown time (seconds, 0 = no cooldown)

  # ===== Player Status Features =====
  fly:
    enabled: true                    # Enable /fly command
  heal:
    enabled: true                    # Enable /heal and /feed commands
  speed:
    enabled: true                    # Enable /speed command
    max-speed: 10                    # Maximum speed multiplier (1-10)
  gamemode:
    enabled: true                    # Enable /gm game mode command
  hide:
    enabled: true                    # Enable /hide vanish command

  # ===== Management Tools =====
  invsee:
    enabled: true                    # Enable /invsee /endersee /armorsee commands
  whitelist:
    enabled: true                    # Enable /wl whitelist command

  # ===== Server Customization =====
  motd:
    enabled: true                    # Enable MOTD customization
  tab-bar:
    enabled: true                    # Enable Tab bar customization

  # ===== Home System =====
  home:
    enabled: true                    # Enable /home system
    default-max-homes: 3             # Default maximum number of homes (1-100)
    teleport-warmup: 3               # Teleport warmup time (seconds, 0-60, 0 = instant)
    cancel-on-move: true             # Cancel warmup after moving more than 1 block; also applies to warps

  # ===== TPA System =====
  tpa:
    enabled: true                    # Enable /tpa requests
    timeout: 30                      # Request timeout (seconds, 5-300)
    cooldown: 10                     # Send request cooldown (seconds, 0-600)
    allow-cross-world: true          # Allow cross-world TPA

  # ===== Warp System =====
  warp:
    enabled: true                    # Enable /warp system
    teleport-warmup: 3               # Warp teleport warmup (seconds, 0-60)

  # ===== Ban System =====
  ban:
    enabled: true                    # Enable ban system; when off, logins are not checked either
    broadcast-ban: true              # Broadcast ban messages
    broadcast-unban: true            # Broadcast unban messages

  # ===== Scoreboard =====
  scoreboard:
    enabled: true                    # Enable scoreboard
    auto-enable: true                # Auto-enable for joining players
    update-interval: 1               # Update interval (seconds, 1-60)
    title: "&6&l服务器信息"           # Scoreboard title (supports PlaceholderAPI, must not be empty)
    lines:                           # Scoreboard lines (supports PlaceholderAPI)
      - "&7欢迎, &e%player_name%"
      - "&7"
      - "&6在线玩家: &f%online_players%/%max_players%"
      - "&6当前世界: &f%player_world%"
      - "&7"
      - "&6生命值: &c%player_health%"
      - "&6饥饿值: &a%player_food%"
      - "&6等级: &e%player_level%"
      - "&7"
      - "&ewww.example.com"

  # ===== Scheduled Commands =====
  scheduled-commands:
    enabled: false                   # Enable scheduled command execution
    commands:                        # Format: interval_seconds:command
      - "300:say Server is online!"
      - "600:say Reminder: follow server rules!"

  # ===== Chest Lock =====
  chestlock:
    enabled: true                    # Enable chest lock feature
    admin-bypass: true               # Opening or breaking other players' locked containers also requires ultiessentials.lock.admin

  # ===== Death Penalty =====
  deathpunish:
    enabled: false                   # Enable death penalty (off by default)
    money:
      enabled: false                 # Enable money penalty (requires Vault)
      percent: 10.0                  # Percentage of balance taken (0-100)
      max: 1000.0                    # Most money taken (0-1000000, 0 = unlimited)
    item:
      enabled: false                 # Enable item drop penalty
      drop-chance: 50.0              # Chance each item drops (%, 0-100)
      keep-other: true               # Keep items that weren't dropped
      whitelist:                     # Items that never drop; only applies while keep-other is true
        - "DIAMOND_SWORD"
        - "DIAMOND_PICKAXE"
    exp:
      enabled: false                 # Lower the XP dropped at the death location
      percent: 20.0                  # Percentage of total XP taken off the drop (0-100)
    command:
      enabled: false                 # Enable command execution on death
      commands:                      # Commands to run ({PLAYER} or %player% = player name)
        - "say {PLAYER} 死亡了!"
    world-whitelist:                 # Worlds exempt from death penalty
      - "world_creative"

  # ===== Name Prefix =====
  nameprefix:
    enabled: false                   # Enable overhead name prefix (off by default)
    prefix-format: "&7[&e%vault_prefix%&7] "  # Prefix format (supports PlaceholderAPI)
    suffix-format: ""                # Suffix format (supports PlaceholderAPI)
    update-interval: 5               # Update interval (seconds, 1-60)

  data-repair:
    enabled: true                    # Startup repair of old JSON records; not SQLite

  # ===== Command Aliases =====
  commandalias:
    enabled: true                    # Enable command aliases
    aliases:                         # Alias mappings (alias: original command)
      day: "time set day"
      night: "time set night"
```
:::

### Spawn Config: config/spawn.yml

```yaml
spawn:
  location:
    world: ""                        # Spawn world name; empty = the server decides
    x: 0.0                          # X coordinate
    y: 64.0                         # Y coordinate
    z: 0.0                          # Z coordinate
    yaw: 0.0                        # Horizontal rotation
    pitch: 0.0                      # Vertical rotation
  teleport-on-first-join: true       # Teleport to spawn on first join
  teleport-on-respawn: true          # Teleport to spawn on respawn
```

On a new installation `world` is empty. The server decides where players join and respawn, so beds and respawn anchors work. Once you set a spawn with `/setspawn`, and as long as `teleport-on-respawn` is `true`, players return to the spawn after death instead of to their bed. Set it to `false` to keep beds working.

An upgrade keeps your existing values. `world: "world"` in an old file counts as a spawn that has been set.

### Lobby Config: config/lobby.yml

```yaml
lobby:
  location:
    world: "world"                   # Lobby world name
    x: 0.0                          # X coordinate
    y: 64.0                         # Y coordinate
    z: 0.0                          # Z coordinate
    yaw: 0.0                        # Horizontal rotation
    pitch: 0.0                      # Vertical rotation
```

### MOTD Config: config/motd.yml

```yaml
motd:
  line1: "&6Welcome to our server!"  # MOTD first line (supports color codes)
  line2: "&7Powered by UltiTools"    # MOTD second line
  max-players: -1                    # Displayed max players (-1 = use server default)
```

The MOTD does not support placeholders. Something like `%online_players%` is shown as it is written.

### Tab Bar Config: config/tabbar.yml

```yaml
tabbar:
  header: "&6=== 服务器名称 ==="      # Tab list header (supports color codes)
  footer: "&7在线: &e%online%&7/&e%max%"  # Tab list footer (supports %online% and %max%)
```

When a player joins or leaves, the Tab header and footer update the count for everyone online. If another plugin manages either one, set `features.tab-bar.enabled` to `false` so UltiEssentials does not overwrite it.

### Value ranges

::: warning Values out of range
At startup a single value outside the range in the comments above, or an empty scoreboard title, stops the whole module from loading. The console names the key. A reload with such a value fails as a whole: other edits in the same file are not applied, custom messages, scheduled commands, the scoreboard and name prefixes are not refreshed, and the module keeps its previous settings. Correct the value and reload again. `features.wild.cooldown` is an exception; see [Reload and runtime behavior](#reload-and-runtime-behavior).
:::

`features.wild.min-range` must be smaller than `max-range`. The module still loads if it is not, but `/wild` reports "Wild range is misconfigured".

### Reload and runtime behavior

`/ul reload UltiEssentials` re-reads configuration, refreshes language and restarts scheduled commands, scoreboard and name prefixes separately. One failure does not stop the other services; the reply names the partial reload and its cause. Scheduled-command intervals start again on reload, so frequent reloads postpone them. After a reload, everyone sees the new Tab text the next time someone joins or leaves. After changing the framework's `language`, use a full `/ul reload` or restart, not only a module reload.

`features.wild.cooldown` defaults to 60 seconds and accepts 0-2147483647; 0 disables cooldown. A negative value refuses startup; reload keeps the running value, warns and completes the other work. Existing cooldowns keep their end time. `/wild` loads candidate chunks asynchronously, then checks safety and teleports on the main thread; its height message is the player's feet position. A player who disconnects or a search pending at unload is not teleported later.

`/back` records only this module's `/home`, `/warp`, `/spawn`, `/lobby`, `/wild`, `/recall`, accepted teleport requests and `/back`, not vanilla `/tp` or another plugin's teleports; quitting clears it.

`features.ban.broadcast-ban: false` sends the reason only to the issuer; `broadcast-unban: false` keeps the issuer's confirmation without broadcasting.

::: danger Disabling ban checks can let banned players in
`features.ban.enabled: false` turns off more than the ban commands: logins are not checked either, so banned players can join. `/banlist`, `/unban` and `/unbanip` keep working.
:::

With `features.ban.enabled: true`, the ban records of the player and the IP address are read before a player joins. If that fails, for example because the database goes down while the server is running, nobody can join, including players who are not banned. They see "The server cannot complete your login right now. Please try again in a few minutes.", and the console logs one line with the reason for each refused login. If the database stops responding in the middle of a lookup, the player may wait about 30 seconds and see the server's own timeout message. Once the database is back, players just reconnect; no server restart is needed.

`features.recall.enabled` defaults to `true`; set it to `false` to turn off `/recall`. A teleport request is silently cleared when either party leaves; `/tpaccept` and `/tpdeny` then report no pending request. Vanish applies to later joiners too; senders who cannot see a vanished player cannot find them through teleport requests or ban completion. An already vanished player can un-vanish even if the feature is switched off.

`/setspawn` and `/setlobby` write only the six coordinates under their location setting, preserving every other line including hand edits. A refused write says not saved, logs the reason and restores the running location from before the command.

Failed home moves, warp deletions, unbans and lock removals report failure: do not mistake that for deletion. Either half of a double chest checks the shared lock; unlock removes all its records together or leaves it locked.

Command aliases only work for commands typed by players. In the console and in scheduled commands, write the original command.

The sidebar yields to the plugin shown first, appearing only after the other sidebar is closed. `/scoreboard on` reports an occupied slot; `off` does not remove another plugin's board. Turning it off immediately after joining lasts until quitting or turning it on. Reload preserves individual choices while the feature stays enabled; disabling removes it, and enabling applies auto-enable to online players.

Main-scoreboard team prefixes remain visible. The private board is updated in place rather than rebuilt, and lines differing only after character 40 no longer overwrite each other. Other plugins must not write onto this private board; its own objective, slot and lines are restored if altered. One player's failed refresh affects only that player, retried every update without log spam.

Built-in placeholders are filled first, then optional PlaceholderAPI placeholders; `%online_players%` and the other built-ins do not require PlaceholderAPI.

### Built-in texts and languages

The defaults of the scoreboard, MOTD, tab list, scheduled commands and death command are built-in texts. In a new file the MOTD and the scheduled commands are English and the rest is Chinese, whatever the server language.

- A built-in text you have not changed is translated when it is shown, and the configuration file is not rewritten. The scoreboard and the tab list follow each player's language; the MOTD, scheduled commands and death command use the framework's `fallback-language`.
- To use your own text, edit the configuration files. An edited text is the same for all players.
- An empty list of scoreboard lines and an empty tab header or footer stay empty.
- The module's own comments above 79 settings in the five files follow the server language. Comments you wrote and your values are kept.

Other messages, such as command replies and the kick screen, are not in these configuration files. To change them, create `plugins/UltiTools/pluginConfig/UltiEssentials/messages/en.yml` with only the entries you want to change, for example:

```yaml
essentials.spawn.success: "<green>Back at spawn"
```

Save it and run `/ul reload UltiEssentials`. See [Custom languages](/en/guide/essentials/language) for details. UltiTools 7.x no longer reads the `lang/` folder. Do not set `language: en-myserver` any more either; it only fixes every player to English.

### Uninstalling

`/upm uninstall UltiEssentials` takes effect **at the next restart**, and the module keeps running until then. To cancel before the restart, run `/upm revoke UltiEssentials`.

At shutdown the module reveals vanished players, stops scheduled commands and clears sidebars and name prefixes. The teams whose names start with `up_` lose their members but may remain; remove them with vanilla `team remove`.

## FAQ

**Q: What if the plugin doesn't work after installation?**

A: Check the following: (1) UltiTools-API is 7.15.0 or later; (2) The JAR is in `plugins/UltiTools/plugins/`, not in `plugins/`; (3) You fully restarted the server (not just `/ul reload` -- new modules require a full restart). Check the server console for `UltiEssentials enabled!`, or `UltiEssentials 已启用！` if the console language is Chinese.

**Q: Config changes not taking effect?**

A: After editing `config/essentials.yml` or other config files, run `/ul reload` to hot-reload. Some features like scheduled commands re-register automatically on reload. After a reload, everyone sees the new Tab text the next time someone joins or leaves. If the reply says the reload failed, correct the value it names and reload again. If changes still don't apply, do a full server restart.

**Q: How to set up permissions?**

A: UltiEssentials uses the standard Bukkit permission system. We recommend using LuckPerms. For example, to give all players TPA permission: `/lp group default permission set ultiessentials.tpa true`. Admin commands require OP by default but can be assigned via permission plugins.

**Q: `/back` says "No location to return to"?**

A: `/back` only records locations from command-triggered teleports (like `/spawn`, `/home`, etc.), not from death, portals, or other causes. The saved location is also cleared when the player disconnects.

**Q: TPA requests keep timing out?**

A: The default timeout is 30 seconds -- you can increase it via `features.tpa.timeout`. Also make sure the target player has the `ultiessentials.tpaccept` permission.

**Q: Scoreboard shows raw PlaceholderAPI variables?**

A: Built-ins such as `%online_players%` do not require PlaceholderAPI. Other expansion placeholders need PlaceholderAPI and their expansion. Built-ins are filled first, then PlaceholderAPI runs.

**Q: Scheduled commands not executing?**

A: Confirm `features.scheduled-commands.enabled` is set to `true`. The format is `interval_seconds:command` -- the number before the colon is seconds, and the text after is a console command (no `/` prefix needed). Check the console log for `Scheduled command` entries, or `已安排定时命令` if the console language is Chinese.

## Upgrading an older installation

Old home and warp list translations do not affect dialogs. Use `essentials.destinations.*` instead. See the [translation changes](https://github.com/UltiKits/UltiEssentials/blob/v5.0.0/CHANGELOG.md#500---2026-12-31).

1. Stop the server and back up the `plugins/UltiTools/pluginConfig/UltiEssentials/` directory and your data (the database or the data files).
   **The first start can repair old records automatically. There is no dry run.** Read the repair notes at the end of this section before starting.
2. Remove the old UltiTools and UltiEssentials JARs, then install the new ones. An older UltiTools refuses to load the new module.
3. If you use JSON storage, check the data directories for homes, warps, bans and chest locks. A file whose name does not match its record, such as a hand-made `<id>-copy.json`, stops the module from loading. Back such files up and move them out of the directory.
4. Start the server. A new JAR requires a full restart because `/ul reload` cannot load it. UltiTools automatically adds missing settings at startup. If the console warns that UltiTools could not write them, use the defaults as a guide and add those settings by hand. Do not overwrite your configuration with a complete example.

### Upgrading to 4.0.1 or 4.0.2

- **Nobody can join while the database is down** (since 4.0.2, with the ban feature on): if the ban records cannot be read, the login is refused, also for players who are not banned. Once the database is back, players just reconnect. See [Reload and runtime behavior](#reload-and-runtime-behavior).
- **Operators are no longer limited to 100 homes**: a player who holds both `ultiessentials.home.unlimited` and a numbered limit now has no limit. To limit such a player, take `ultiessentials.home.unlimited` away; for an operator, set it to `false` in your permissions plugin.
- **If you edited the home texts**: in your files in the `messages/` folder, change `<max:'0'>` to `<max>` in `essentials.homes.layout` and `<maximum:'0'>` to `<maximum>` in `essentials.home.count`, then run `/ul reload UltiEssentials`. If you leave them, players still see the right text, but the console warns `Invalid format for ultiessentials:essentials.homes.layout`.

### Upgrading to 4.0.0

- `/fly`, `/heal`, `/feed`, `/gm`, `/invsee`, `/endersee`, `/armorsee`, `/tpa` and `/tpahere` need the full name of an online player. Upper and lower case do not matter. Change scripts and menus that use shortened names.
- `/ban` and `/tempban` refuse a player who has never joined this server, so you can no longer ban a name in advance.
- Every part of a `/tempban` duration needs a unit. `1h30` is refused.
- An existing `config/spawn.yml` stays as it is. Only a new installation starts without a spawn world. See [Spawn Config](#spawn-config-config-spawn-yml).
- If you also use UltiMail, install UltiMail 4.0.0 or later. Older versions also claim `/recall`.

### Upgrading from 2.0.0 or earlier

- UltiTools 7.x no longer reads the `lang/` folder. Move edited texts by hand to `plugins/UltiTools/pluginConfig/UltiEssentials/messages/<language>.yml`. The [migration notes](https://github.com/UltiKits/UltiEssentials/blob/v5.1.1/docs/migration-6x-to-7x.md) list the old texts and their new keys.
- `/recall` is available since 3.0.0, and `features.recall.enabled` defaults to `true`. Set it to `false` if you do not want the command.
- An old scheduled `broadcast` entry still runs as written. Use `say` unless another plugin supplies `/broadcast`.

### Upgrading from 1.0.0

Grant `ultiessentials.fly.other` separately to admins who should control another player's flight; `ultiessentials.fly` only grants self-flight. Use `/warp`, `/unban`, `/lock`, `/unlock` and `/scoreboard`: aliases `/w`, `/pardon`, `/l`, `/ul` and `/sb` were removed to avoid taking over vanilla private messages, vanilla unbanning, UltiLogin login, framework management and UltiSideBar respectively. `/ban`, `/banlist` and `/scoreboard` deliberately take over vanilla names; use `minecraft:ban`, `minecraft:banlist` and `minecraft:scoreboard` for vanilla operations.

If an existing file lists `gmc`, `gms`, `gma` or `gmsp` under `features.commandalias.aliases`, those entries still send the commands to vanilla `/gamemode`, bypassing this module's `ultiessentials.gamemode.self` permission. Remove those four entries and run `/ul reload UltiEssentials` to use the module shortcuts. Existing values are never deleted automatically; a new alias map contains only `day` and `night`.

Startup repairs old homes, warps, bans and locks saved without a primary key, so deletion, moving a home, unbanning and lock removal actually persist. For JSON storage, set `features.data-repair.enabled: false` before the first start to defer this module's repair, then enable it and restart after backing up. SQLite is repaired by the framework when opening tables regardless of the switch; MySQL cannot hold those records. There is no dry-run mode. Check per-type summaries and per-record warnings: unsafe records remain readable but may still resist deletion or update; identify them from the warnings and settle them after a backup. A failed write leaves every record of that type unchanged for the next startup to retry.

## Changelog

See the [GitHub releases](https://github.com/UltiKits/UltiEssentials/releases) for the full notes.

### v5.1.1 (2027-01-01)

When a player joins or leaves, the Tab header and footer update the count for everyone online. If another plugin manages either one, set `features.tab-bar.enabled` to `false` so UltiEssentials does not overwrite it. Custom colors, `%online%` and `%max%` still work. Requires UltiTools-API 7.15.0 or later. [Full release notes](https://github.com/UltiKits/UltiEssentials/blob/v5.1.1/CHANGELOG.md#511---2027-01-01).

### v5.1.0 (2027-01-01)

The read-only `/armorsee` panel labels all five equipment positions and shows “None” for empty slots. Hover for details. If the dialog cannot be opened, a read-only chest opens instead. Requires UltiTools-API 7.15.0 or later. [Full release notes](https://github.com/UltiKits/UltiEssentials/blob/v5.1.0/CHANGELOG.md#510---2027-01-01).

### v5.0.0 (2026-12-31)

Requires UltiTools-API 7.15.0 or later. The `/homes` and `/warps` dialogs show up to eight destinations per page. Select one to teleport. [Full release notes](https://github.com/UltiKits/UltiEssentials/blob/v5.0.0/CHANGELOG.md#500---2026-12-31).

### v4.0.2 (2026-12-25)

- With the ban feature on, a login is refused when the ban records cannot be read, and the player is asked to try again in a few minutes. While the database is down, players who are not banned cannot join either, see [Reload and runtime behavior](#reload-and-runtime-behavior).

Full notes: [4.0.2 release](https://github.com/UltiKits/UltiEssentials/releases/tag/v4.0.2).

### v4.0.1 (2026-12-25)

- The death penalty message names only the money and experience actually taken, and is not sent when nothing was taken. The penalty itself is unchanged.
- `ultiessentials.home.unlimited` takes precedence over a numbered limit. Operators are no longer limited to 100 homes.
- With unlimited homes, `/homes` and `/sethome` show "unlimited" instead of `2147483647`.

Full notes: [4.0.1 release](https://github.com/UltiKits/UltiEssentials/releases/tag/v4.0.1).

### v4.0.0 (2026-12-23)

- Requires UltiTools 7.8.0 or later. Update UltiTools before you replace the module JAR.
- On JSON storage, a data file whose name does not match its record stops the module from loading. See [Upgrading an older installation](#upgrading-an-older-installation).
- `/fly`, `/heal`, `/feed`, `/gm`, `/invsee`, `/endersee`, `/armorsee`, `/tpa` and `/tpahere` need the full name of an online player.
- `/ban` and `/tempban` refuse a player who has never joined this server.
- `/tempban` refuses a duration with a missing unit, such as `1h30`, or one that is too large.
- Ban reasons can contain several words without quotes.
- `/unban` ignores upper and lower case in the name.
- A new installation has no spawn world, so beds and respawn anchors work. An existing `config/spawn.yml` is unchanged.
- `/wild` no longer puts players outside the world border or on top of the Nether roof.
- A teleport cancelled by another plugin is reported as failed instead of successful, and a teleport request stays open until it expires so it can be accepted again.
- `/tpaccept` checks again whether teleports between worlds are allowed.
- Dying during a `/home` or `/warp` countdown ends it.
- Tab completion offers visible players, game modes and your own homes, and puts quotes around warp names with spaces.
- Name prefixes: two players no longer end up sharing one prefix, and prefixes stay correct after a reload or after a team is recreated.
- If you lack the permission for one use of a command, such as `/fly <player>`, the reply names the missing permission.

### v3.0.0 (2026-12-06)

- Requires Paper 26.3, Java 25 and UltiTools 7.1.0 or later. If you use PlaceholderAPI, it must be 2.12.3 or later.
- New `/recall <player>` brings an online player to you. `features.recall.enabled` controls it and is on by default.
- New `/banip <ip> [reason]` and `/unbanip <ip>`.
- `lang/` is no longer read. Move edited texts by hand to `messages/<language>.yml`.
- Built-in texts are translated when shown and no longer rewritten in the configuration files.
- `/upm uninstall UltiEssentials` takes effect at the next restart; the module keeps running until then.
- The `/armorsee` window is read-only. `/invsee` and `/endersee` can still edit items.
- With `keep-other: true` in the death penalty, items that did not drop and whitelisted items stay with the player on respawn.
- A chest lock stays when another plugin cancels the break. Breaking one half of a double chest removes only that half's lock.
- Logging out during a `/home` or `/warp` countdown cancels the teleport, and a new one can start right after rejoining.
- `/unban` completion only suggests players who are banned now.

### v2.0.0 (2026-10-21)

This entry describes the behavior of 2.0.0 when it was released. The parts about `lang/`, rewritten built-in texts and immediate uninstalling apply to UltiTools 6.x only.

#### Changed

- `plugin.yml` now declares `identify-string: ultiessentials`, the key of this module's entry in the
  UltiCloud catalogue. The framework's update check and `/upm update` skip a module that does not
  declare it, so this module now takes part in both: a later published version carrying the same key
  is reported at startup and can be installed with `/upm update` (UltiKits/UltiTools-Reborn#474).
  The README's UltiTools-API badge and install step now say UltiTools 6.3.0 or later, matching the
  `api-version: 630` the module already declares (an older framework refuses it with a warning that the
  UltiTools version is outdated).

#### Fixed

- `/setspawn` and `/setlobby` now write exactly the six location settings they set (`world`, `x`, `y`, `z`,
  `yaw`, `pitch` under `spawn.location` or `lobby.location`) and nothing else; every other line of
  `config/spawn.yml` or `config/lobby.yml`, a hand edit made while the server runs included, stays byte for
  byte. A location setting edited by hand is replaced by the command's value, as the command asks. Before, the
  commands saved the whole configuration: a hand-edited location setting was left unwritten while chat said the
  location was set, and a write the framework refused was reported as success. Now a refused write is answered
  `Spawn point not saved: <reason>. …` (or `Lobby not saved: …`), the file is unchanged, and the running
  location is restored to the values held before the command, with the reason logged once; any other failed write is answered as before and rolled back the
  same way (UltiKits/UltiEssentials#72).

- `/ul reload UltiEssentials` no longer replies that the module reloaded when one of its three background
  services (scheduled commands, scoreboard, name prefixes) did not restart: the reply now says the reload was
  partial and names the service and why, and the framework logs its partial-reload warning instead of its
  success line. The other services still restart (UltiKits/UltiEssentials#66).

- The comments above the 78 keys of this module's five configuration files (`config/essentials.yml`,
  `config/lobby.yml`, `config/motd.yml`, `config/spawn.yml`, `config/tabbar.yml`) now come from the module's
  language files: a server set to `language: en` writes English comments on a fresh install (they were
  Chinese in every language). An existing file's comments on these keys switch to the server's language at
  the next start; values are untouched. Only a comment this module wrote is switched - its catalogue text in
  either language, or the shorter comment release v1.0.0 wrote above `features.wild.cooldown`
  (UltiKits/UltiEssentials#73); a comment you wrote by hand stays byte for byte
  (UltiKits/UltiEssentials#67).

- On UltiTools-API 6.3.0 with JSON storage (`datasource.type: json`), the start-up repair of records written
  before UltiKits/UltiEssentials#34 gives them their primary key again. 6.3.0 hands out copies of stored
  records, so the repair wrote nothing there, logged an error at every start, and `/delhome`, `/delwarp`,
  `/unban` and an owner's lock removal kept failing on those records. If writing a record's key fails, every
  record of that type is left exactly as it was and the next start tries again (UltiKits/UltiEssentials#69).

- The module loads on UltiTools-API 6.3.0. 6.3.0 removes the configuration object the removed-settings
  warning read, so this module was refused at load; the warning now asks the framework whether a removed key
  is in `config/essentials.yml`, and warns exactly as before at start-up and on every `/ul reload` for a file
  holding one (a key left with an empty value included) and not at all otherwise. A file the framework could
  not read or parse produces the framework's own `Cannot load` line and no removed-setting warning
  (UltiKits/UltiEssentials#68).

- `/back` now returns only from teleports this module's own commands started (`/home`, `/warp`,
  `/spawn`, `/lobby`, `/wild`, an accepted `/tpa` or `/tpahere`, and `/back` itself). Another plugin's
  teleport or a vanilla `/tp` no longer gives `/back` a place to return to, so a teleport by something
  else after a rejoin no longer re-arms it. A second `/back` still returns to where the first one started
  (UltiKits/UltiEssentials#39).

- `/wild`'s success message now reports the height the player lands at (the feet position); it used to
  report the ground block one below (UltiKits/UltiEssentials#33).

- `/wild` no longer stalls the server while it looks for a place: each candidate chunk is loaded (and
  generated, if new) asynchronously, and the safety check and the teleport run on the main thread once it
  has loaded. A player who logs out meanwhile is not teleported, and a search still waiting for a chunk
  when the module is unloaded does nothing (UltiKits/UltiEssentials#24).

- A vanished player is no longer found through `/tpa` or `/tpahere` (a sender who may not see vanished
  players is told the player is not online, and no request is delivered) or through `/ban` and
  `/tempban` completion, and a vanished player can always un-vanish: `features.hide.enabled: false`
  now refuses only a new vanish (UltiKits/UltiEssentials#56).

- Unloading this module (`/upm uninstall UltiEssentials`) now also cancels a pending `/tpa` or
  `/tpahere` request's expiry, so neither player gets an expiry message from the uninstalled module, and
  a player who joined in the second before the uninstall is no longer put on a sidebar or into a
  name-prefix team afterwards (UltiKits/UltiEssentials#51).

- With PlaceholderAPI installed, the scoreboard now shows its built-in placeholders (`%online_players%`,
  `%max_players%`, `%player_food%` and the others) as values instead of the raw tokens: the module's own
  placeholders are filled first and PlaceholderAPI's afterwards, in the scoreboard and in name prefixes
  (UltiKits/UltiEssentials#59).

- `/scoreboard off` run right after joining now sticks: the sidebar no longer appears a moment later
  from the delayed auto-enable, nor from a reload that turns the scoreboard feature on. The choice lasts
  until the player quits or runs `/scoreboard on` (UltiKits/UltiEssentials#45).

- The sidebar no longer replaces another plugin's sidebar (such as UltiSideBar's): whichever sidebar a
  player sees first stays, and this one appears once the other is turned off. `/scoreboard on` and
  `/scoreboard` now say when another scoreboard keeps the slot, and `/scoreboard off` no longer removes
  another plugin's sidebar. When UltiSideBar's sidebar is also enabled, one console line says so after
  start-up (UltiKits/UltiEssentials#40).

- Name prefixes (`features.nameprefix`) and other main-scoreboard teams (vanilla `/team` teams, other
  plugins' teams) now show while this module's sidebar is on: the sidebar's own scoreboard now carries
  the server's main-scoreboard teams and follows their changes on every update. Previously every
  player with the sidebar on saw no team prefix on anybody. A sidebar line that reads exactly like a
  team member's name keeps its own look rather than taking that team's prefix (UltiKits/UltiEssentials#40).

- The sidebar is no longer rebuilt every second: each player keeps one sidebar scoreboard that is
  updated in place, and its lines are rewritten only when they change. If another plugin removes the
  sidebar's objective, clears or takes its slot, or resets its lines, the next update restores them;
  what another plugin puts on that board (its own teams, objectives and scores) is left alone
  (UltiKits/UltiEssentials#40).

- Two scoreboard lines that differ only after their 40th character now both show; previously the
  second one replaced the first (UltiKits/UltiEssentials#41).

- `language: en` now applies to this module's command, ban, kick and console text; most of it showed
  Chinese in every language (UltiKits/UltiEssentials#26). 162 messages whose keys were missing from
  both language files now have English and Chinese text: every command's help and description, the
  home, warp, teleport-request, scoreboard, lock and ban command replies, and the teleport warmup and
  cancel lines. Text that was fixed Chinese is now catalogued: the kick screen shown to a banned
  player, ban and temp-ban durations, the ban, temp-ban and unban announcements, the default ban
  reason (`No reason`) and the console's operator name (`Console`), the permission marker in
  `/warps`, both chest-lock refusals and the death-penalty summary. Console lines that were fixed
  English now follow `language` too: the start-up repair, reload and removed-setting warnings,
  scheduled-command, chest-lock, home, warp, ban, name-prefix and sidebar diagnostics. English
  wording of existing lines is unchanged except where it was a Chinese sentence shown to English
  players. The death-penalty summary is now sent only when a penalty was applied; it used to be sent
  whenever the line grew past ten characters. The teleport warmup line reads
  `Teleporting in <n>s, please do not move...`; it used to show the raw key `teleport_warmup`, and a
  cancelled warmup showed `teleport_cancelled_moved`.

- Reloading this module (`/ul reload UltiEssentials`) now re-reads its configuration files and
  refreshes its language files, so an edited value such as `features.speed.max-speed` applies
  without a restart. Previously this module's reload method replaced the framework's and only
  logged a line, so neither step ran. UltiTools 6.3.0 also reports `@ConditionalOnConfig` drift and
  logs its own per-module reload line at this point (UltiKits/UltiEssentials#23).

- `/ul reload UltiEssentials` (or `/ul reload`) now also restarts the scheduled-command, scoreboard
  and name-prefix services against the re-read configuration, so changes to
  `features.scheduled-commands.enabled`, `features.scheduled-commands.commands`,
  `features.scoreboard.enabled`, `features.scoreboard.update-interval`,
  `features.nameprefix.enabled` and `features.nameprefix.update-interval` apply without a restart;
  turning name prefixes on through `/ul reload UltiEssentials` now applies them to online players
  and later joins (UltiKits/UltiEssentials#28). As on a restart, a reload starts each scheduled
  command's interval again. While the scoreboard stays enabled across a reload, each online
  player's sidebar stays shown or hidden as it was, including a `/scoreboard` choice; a reload that
  turns the scoreboard off removes every sidebar, and a reload that turns it on applies
  `features.scoreboard.auto-enable` to players already online. If one of the three services fails
  to reload, the failure is logged and the other two are still reloaded.

- Turning the sidebar off with `/scoreboard off` or `/scoreboard` now returns the player to the
  server's main scoreboard, so name prefixes and other teams on it become visible to that player.
  Previously the player was given an empty scoreboard and saw none of them until they rejoined
  (UltiKits/UltiEssentials#44).

- One player whose sidebar or name prefix cannot be refreshed (for example because a PlaceholderAPI
  expansion throws for that player) no longer stops the scoreboard and name-prefix refreshes for
  every other player. That player is retried on every update, and the failure is logged once and
  again only after a refresh for that player has succeeded in between. A name-prefix team removed
  with the vanilla `team remove` command is re-created on the next update (UltiKits/UltiEssentials#44).

- Unloading this module (`/upm uninstall UltiEssentials`) now runs the framework's command
  unregistration and then its listener unregistration, so the module's commands are really removed
  and its listeners stop firing. Previously this module's unload method replaced the framework's, so
  after `/upm uninstall UltiEssentials` both its commands and its listeners stayed active until the
  server restarted (UltiKits/UltiEssentials#23).

- `/upm uninstall UltiEssentials` now stops every repeating background task this module started:
  configured entries of `features.scheduled-commands.commands` stop being dispatched to the console,
  the sidebar update timer and the name-prefix update timer stop, and a teleport warmup still
  counting down is cancelled rather than completed. Players who had a sidebar are returned to the
  server's main scoreboard and this module's name-prefix teams are emptied of their members, so no
  leftover sidebar or prefix survives the uninstall; the now-empty `up_` teams themselves stay
  registered on the main scoreboard and can be removed with the vanilla `team remove` command.
  Previously all of these kept running against the uninstalled module until the server was
  restarted, while the uninstall reported success. A player whose warmup is cancelled stays where
  they are and is not told. Pending teleport-request expiry is cancelled, and delayed sidebar and
  name-prefix join tasks do nothing after unload (UltiKits/UltiEssentials#51).
  If one of these services fails to stop, or cannot be reached at all,
  the others are still stopped and the uninstall reports that failure rather than a clean removal
  (UltiKits/UltiEssentials#43).

- `/ul reload UltiEssentials` now names, as a warning in the console, any of those services it could
  not reach — previously it reloaded the ones it found and reported success either way, so a feature
  left running on its old configuration looked identical to one that had been reloaded. The other
  services are still reloaded (UltiKits/UltiEssentials#43).

- `/delhome <name>`, `/delwarp <name>`, `/unban <player>`, `/unlock`, re-running
  `/sethome <name>` on an existing home, and breaking your own locked container now actually change
  what is stored. Every record this module writes — homes, warps, bans and container locks — was
  previously saved with an empty primary key, so the later delete or update matched no row at all
  and the stored record survived untouched: a deleted home reappeared in `/homes`, an unbanned
  player was still rejected at login with this module's own ban message, a broken container's lock
  came back after a restart, and moving an existing home kept the old coordinates. Records written
  from this version on carry that key, and records written by earlier versions are repaired once at
  start-up (UltiKits/UltiEssentials#34, UltiKits/UltiEssentials#35, UltiKits/UltiEssentials#37).

- `/fly <player>` now requires `ultiessentials.fly.other`, a separate node from the
  `ultiessentials.fly` that lets a player toggle their own flight. Previously the two shared one
  node, so any server granting ordinary players self-flight was also letting them force flight on or
  off for anyone online, including cutting another player's flight mid-air. Grant
  `ultiessentials.fly.other` to whoever should keep that ability — this matches how `/heal <player>`
  and `/gm <mode> <player>` already work (UltiKits/UltiEssentials#25).

- At start-up, this module now repairs records it wrote before the fix above, giving each the primary
  key it was saved without. It reports one line per kind of record it wrote and a summary, so such a
  line always means records were written; a record it leaves alone is reported as a warning instead,
  one line each with the reason. It runs once: a repaired record is not visited again on later start-ups. A record it
  cannot repair safely is left exactly as it is and reported as a warning — this happens when the
  record carries no identity of its own, when two stored records share one identity, or when a record
  already carries a key that disagrees with its identity. Such a record still reads normally, but
  deleting or updating it keeps failing, and the warning names it so it can be re-created by hand
  (UltiKits/UltiEssentials#34).

- New configuration key `features.data-repair.enabled` in `config/essentials.yml`, default `true`:
  whether the module's start-up repair described above runs on JSON storage. Set it to `false` to
  leave those JSON records unchanged — useful during a migration or before taking a backup. One log
  line names the key; deleting or updating those unrepaired JSON records keeps failing until you turn
  it back on. On SQLite, UltiTools-API 6.3.0 repairs missing primary keys when it opens the tables,
  regardless of this setting; MySQL cannot hold such records. There is no dry-run setting
  (UltiKits/UltiEssentials#34).

- A deletion, unban or unlock that could not change what is stored now says so, instead of saying the
  record does not exist. `/delhome`, `/delwarp` and `/unban` previously reported a surviving record
  the same way they report one that was never there, which told an operator to stop looking while
  `/homes` or `/banlist` still listed it. Each now has its own message for that case, as `/unlock`
  already did. Re-running `/sethome <name>` on an existing home checks the stored coordinates
  afterwards and reports a failure rather than confirming a move that would still teleport you to the
  old location. Unlocking a double chest reports success only when BOTH halves' records are gone; a
  surviving half is reported as a failure and stays locked (UltiKits/UltiEssentials#34,
  UltiKits/UltiEssentials#35, UltiKits/UltiEssentials#37).

- A lock on a double chest is now enforced from either side, and unlocking one is all or nothing.
  Because the two halves are one shared inventory, a lock record on either half now refuses strangers
  clicking either block — previously the check looked only at the block clicked, so a container whose
  halves disagreed could be opened from the unrecorded side. Unlocking removes every record protecting
  the container together: if any of them cannot be removed, none is, the container keeps reporting as
  locked, and the failure is reported rather than a half-unlocked container being left behind
  (UltiKits/UltiEssentials#37).

- `features.ban.broadcast-ban` and `features.ban.broadcast-unban` in `config/essentials.yml` now
  take effect. Previously `/ban`, `/tempban` and `/unban` announced every successful ban or unban to
  the whole server whatever these were set to. Both default to `true`, which is what the commands
  always did, so nothing changes unless one is `false` — and if your file already has one set to
  `false`, it takes effect from this version. With `features.ban.broadcast-ban: false`, a ban's
  notice and reason go to whoever issued it instead of to everyone — the notice was the issuer's
  only confirmation, so it is redirected rather than dropped — and the rest of the server no longer
  sees it. `/banlist` lists the ban either way. With `features.ban.broadcast-unban: false`, the
  issuer still gets the unban confirmation they always got, and nothing is broadcast
  (UltiKits/UltiEssentials#27).

- A pending `/tpa` or `/tpahere` request is now cleared as soon as its sender or its target leaves
  the server. Previously it stayed pending until `features.tpa.timeout` ran out (30 seconds by
  default), and for that whole time its target refused every other player's request as already
  having one. The player who stays online is not messaged when this happens: previously they were
  told the request had timed out once the timeout ran out, and a target who ran `/tpaccept` after the
  sender had left was told the sender was offline; now the request is simply gone, so `/tpaccept`
  and `/tpdeny` report that there is no pending request (UltiKits/UltiEssentials#30).

- A player vanished with `/hide` now stays hidden from players who join after they vanished.
  Previously `/hide` hid them only from the players online at that moment, so anyone who joined
  later could see them. A joiner holding `ultiessentials.hide.see` still sees vanished players, as
  players online at the time of the `/hide` already did (UltiKits/UltiEssentials#32).

- `/upm uninstall UltiEssentials` now shows every player vanished with `/hide` to everyone again and
  forgets the vanish state. Previously the vanish outlived the module — the hides belong to UltiTools
  itself, which stays enabled — so a vanished player stayed hidden from the players who were online
  when they vanished, was visible to anyone who joined afterwards, and could not un-vanish until they
  relogged, because `/hide` had been uninstalled with the module. The vanished player is not told
  (UltiKits/UltiEssentials#32).

- `features.wild.cooldown` in `config/essentials.yml` now sets `/wild`'s cooldown, in seconds.
  Previously the cooldown was a fixed 60 seconds and the key was never read. The default is still
  `60`, which is what every existing file already holds unless you edited it — an edited value takes
  effect from this version. `0` means no cooldown. `/ul reload UltiEssentials` applies a new value to
  the next `/wild`; a cooldown already running keeps the end time it started with, also when the new
  value is `0`. A negative value stops the module loading at start-up, with an error naming the key
  and the value. On `/ul reload UltiEssentials` a negative value is not applied: the console shows a
  warning naming the key, `/wild` keeps the cooldown it was using, and the rest of the reload —
  other settings in the file, the service restarts — completes as usual. The setting used to be
  declared with a 3600-second maximum; that limit is gone, and any value up to 2147483647 seconds is
  accepted (UltiKits/UltiEssentials#27, through UltiKits/UltiTools-Reborn#531).

#### Changed

- `/ban`, `/banlist` and `/scoreboard` deliberately take over the vanilla commands of the same name;
  this is now stated in the documentation. The vanilla commands stay reachable as
  `minecraft:ban`, `minecraft:banlist` and `minecraft:scoreboard` (UltiKits/UltiEssentials#61).

- Changed: message and title settings in `config/essentials.yml` (the scoreboard title and lines, the
  scheduled-command text and the death-punishment command text), `config/tabbar.yml` (the tab-list
  header and footer) and `config/motd.yml` (the two MOTD lines) are written in the server's language
  when the module starts, and the file is what the module shows. A setting that is still built-in
  text — in any language, or a default an earlier version shipped — follows `language`: it is
  rewritten when the module starts or after `/ul reload`. A setting you edited is kept. To keep a
  built-in text but stop it following `language`, change at least one character. Editing the
  extracted language file does not affect these settings; edit them in the config file instead.
  A blank scoreboard title is refused at load, exactly as every released version (`@NotEmpty`); a
  blank `features.scoreboard.lines`, `tabbar.header` or `tabbar.footer` is kept blank and shows
  nothing, exactly as every released version.

- Language keys were renamed to dotted ASCII keys (for example `essentials.home.set`): every key that
  was a Chinese sentence, and `teleport_success`, the one older ASCII key still in use.
  This module's official language files (`lang/en.json` and `lang/zh.json` under
  `plugins/UltiTools/pluginConfig/UltiEssentials/`) belong to UltiTools: from UltiTools-API 6.3.0 an edited
  official file is restored to the shipped text at every start, its edited copy kept as a backup and named in
  the server log, so edits made there are not kept. To customise messages, copy the official file under a new
  name that starts with its language code and a hyphen and holds only ASCII letters, digits, `_` and `-`
  (`en.json` to `en-myserver.json`), edit the copy against the new keys, and set `language: en-myserver` in
  `plugins/UltiTools/config.yml` (one setting for the framework and every module). Messages the copy lacks come
  from the official file its name starts with (`en` here), and a module with no file under that name uses its
  official `en`. A server whose
  language files were never edited needs no action.

- This module raises `api-version` in `plugin.yml` from `620` in the released v1.0.0 to `630`,
  so it loads only on UltiTools 6.3.0 or later. Its `/wild` cooldown uses a framework feature new in 6.3.0; on an older UltiTools
  it would load with no cooldown at all, silently, so it now refuses to load there instead
  (UltiKits/UltiEssentials#27, UltiKits/UltiTools-Reborn#531).

#### Removed

- Removed three aliases other UltiKits components own: `ul` of `/unlock` (the framework's own `/ul`),
  `l` of `/lock` (UltiLogin's `/l` for `/login`) and `sb` of `/scoreboard` (UltiSideBar's `/sb` for
  `/sidebar`). Use `/unlock`, `/lock` and `/scoreboard` (UltiKits/UltiEssentials#62).

- Removed the `w` alias of `/warp`: `/w` is vanilla's private-message shortcut (`/w <player> <message>`),
  which the alias could take over. Use `/warp` (UltiKits/UltiEssentials#60).

- Removed the `pardon` alias of `/unban`: `pardon` is the vanilla command that lifts the server's own
  ban, and the alias made the bare label reach this module or vanilla depending on load order. Use
  `/unban` for this module's bans (UltiKits/UltiEssentials#48).

- Removed the two unban helpers that no command reached — unbanning by player UUID and by IP address —
  and the `/unbanip` line in `/unban`'s documentation, which named a command that does not exist.
  `/unban <player>` is unchanged (UltiKits/UltiEssentials#47). Commands to ban and unban an IP were
  added in 3.0.0.

- The module's own "disabled" console line on unload (`UltiEssentials disabled!` under
  `language: en`) and its "configuration reloaded" console line on `/ul reload UltiEssentials`
  (`UltiEssentials config reloaded!`), together with the two language keys, present in both
  `lang/en.json` and `lang/zh.json`, that translated them. UltiTools 6.3.0 logs one reload line per
  module (`Module 'UltiEssentials' reloaded.`) (UltiKits/UltiEssentials#23).

- `features.recall.enabled` in `config/essentials.yml`. It never had any effect: this module has no
  `/recall` command (UltiKits/UltiEssentials#27). This only applies to 2.0.0: `/recall` and this setting
  are back since 3.0.0, so do not delete it any more.

- If the removed setting is still in your `config/essentials.yml`, which it will be on any server
  that has run an earlier version, start-up and every `/ul reload UltiEssentials` log one warning
  naming the module, the file and the key, and saying where the setting went. Deleting the key
  from the file silences the warning; leaving it there changes nothing else
  (UltiKits/UltiEssentials#27).

### v1.0.0 (2026-02-15)

- Added: /back command to return to last teleport location
- Added: /spawn and /setspawn spawn point system with first-join and respawn teleport
- Added: /lobby and /setlobby lobby system
- Added: /wild random teleport with configurable range, cooldown, and safe location finding
- Added: /home multi-home system with teleport warmup and movement cancellation
- Added: /tpa, /tpahere, /tpaccept, /tpdeny TPA request system with timeout, cooldown, and cross-world control
- Added: /warp system with permission-restricted warps and warp list
- Added: /fly flight mode toggle (supports toggling for other players)
- Added: /heal, /feed health and hunger restoration
- Added: /speed movement speed adjustment (0-10 multiplier)
- Added: /gm game mode switching with /gms /gmc /gmsp shortcuts
- Added: /hide vanish mode with ultiessentials.hide.see see-through permission
- Added: /ban /tempban /unban /banlist full ban system
- Added: /invsee /endersee /armorsee remote player inventory viewing
- Added: /wl whitelist management (add/remove/list/on/off/status)
- Added: /lock /unlock chest lock feature with admin bypass option
- Added: /scoreboard display with PlaceholderAPI support
- Added: MOTD and Tab bar customization
- Added: Overhead name prefix display with PlaceholderAPI and Vault support
- Added: Command alias system with configurable mappings
- Added: Scheduled command execution service
- Added: Death penalty system (money/item/XP/command penalties, world whitelist, bypass permission)
- Added: Chinese and English language support
