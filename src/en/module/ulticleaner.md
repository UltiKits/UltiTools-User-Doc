# UltiCleaner - High-Performance Server Cleanup Module

UltiCleaner removes dropped items and selected entities. Decide what to protect, then test the rules with two stacks before letting it run on your server.

::: danger The timers start on first launch
By default, dropped items are cleared every 5 minutes and entities every 10 minutes. There is no undo command. **Stop the server, make a backup and install on a test copy with no regular players.** Check the protection lists before deploying the configuration and module together.

Avoid `/clear`. That vanilla command clears inventory contents.
:::

::: warning Upgrading from an older version?
Read [Upgrading](#upgrading) first. Stop the server and make a backup before you upgrade.
:::

## Feature Overview

With the default settings, these rules apply.

- **Dropped items** are counted by stack. Inventories, chest contents and placed blocks are untouched. Diamonds, emeralds, nether stars, beacons and elytra are protected, as are items with a custom display name or less than 30 seconds on the ground. Items can still despawn naturally.
- **Entities** are limited to zombies, skeletons, creepers, spiders, cave spiders, endermen, witches, slimes and phantoms. Named, leashed, tamed and persistent mobs are spared.
- **Worlds** are excluded by name. Only `world_creative` is excluded by default. Add any other creative worlds yourself.

::: danger On 4.0.1 and earlier, keep ITEM out of entity.types
On these versions, entity cleanup skips item protections. Even a gold ingot on the whitelist can disappear when you run `/clean entities`. Until you upgrade, list only the mobs you want to remove.
:::

From 4.0.2 on, adding `ITEM` to `entity.types` includes drops in entity cleanup. It checks the whitelist (`item.whitelist`), custom names (`item.ignore-named`) and age (`item.ignore-recent`) both when selecting drops and just before removing them. For example, on a test copy, add gold ingots to the whitelist and drop a gold ingot and some unnamed dirt. With default settings, wait at least 30 seconds and run `/clean entities`. The dirt disappears and the gold stays.

## Installation

Install UltiTools 7.8.0 or later, then choose one method below.

**Method 1: Install via UPM**

```
/upm install UltiCleaner
```

Check the request with `/upm pending` and restart the server fully. Omit the leading `/` in the console.

**Method 2: Manual installation**

1. Stop the server. Check [UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/latest) and [server and Java compatibility](/en/guide/compatibility), then download [UltiCleaner-4.0.2.jar](https://github.com/UltiKits/UltiCleaner/releases/tag/v4.0.2).
2. Place the JAR file in your server's `plugins/UltiTools/plugins/` directory
3. Restart the server

Check the UltiCleaner version in `/ul list`. This guide covers 4.0.2. Open `plugins/UltiTools/pluginConfig/UltiCleaner/config/cleaner.yml`, created on first start.

## Quick Start

1. Set `item.enabled`, `entity.enabled` and `smart.enabled` to `false` in the existing file. A dot separates levels. For example, `item.enabled` means `enabled:` under `item:`.
2. Find `whitelist:` under `item:`. Keep the five entries and add `- GOLD_INGOT` directly below `- ELYTRA` with the same indentation. Keep just one `item:` section.
3. Save and run `/ul reload UltiCleaner`. Check the console for configuration errors. Run `/clean status` and check that both schedules are off. Check the smart cleanup switch separately in the file.

![Both scheduled cleanups are off](/images/modules/ulticleaner-status-en.webp "Manual commands still work with both timers off.")

4. In an included world, drop a stack of cobblestone and a gold ingot apart from each other. Leave both unnamed. Stay nearby for over 30 seconds of game time. Allow longer if the server pauses or the chunk unloads.
5. Run `/clean check`. With just these stacks, the ground item count should be 2. **This is a count. There is no dry run.**
6. **On the test copy only**, run `/clean items`. It immediately targets eligible drops in every included world. Expect one stack removed and only the gold left. Check again with `/clean check`, then pick up the ingot.

![Two ground items counted and one removed](/images/modules/ulticleaner-clean-en.webp "The initial count includes the protected ingot.")

If the gold disappears too, keep players off the server. Check the material spelling, reload log and module version. On 4.0.1 or earlier, also check `entity.types`. Rule out other cleanup plugins and players picking up drops. After accidental deletion, stop the server and preserve its current state before comparing with and restoring from a backup.

## Automatic cleanup

Start with just `item.enabled` set back to `true`. Reload and check the countdown with `/clean status`. Players receive warnings before the timer expires. Review `entity.types` and mob protections before enabling `entity.enabled` if needed.

<div class="module-gallery">

![Chat shows warnings at five and three seconds, followed by a report of two ground items removed](/images/modules/gallery/ulticleaner-1-countdown-en.webp "Players get time to pick up their items before cleanup. The final message shows how many items were removed.")

</div>

**Smart cleanup is off by default and runs without a countdown.** Set `smart.enabled` to `true` and reload to check every 100 ticks (normally 5 seconds). The default thresholds are 2,000 stacks or 1,000 listed mobs. Only categories above their threshold are cleaned. Both share a 60-second cooldown. Thresholds can drop when the server slows down.

## Commands

Players and the console can use `/clean` or `/cleaner`. Only operators have `ulticleaner.clean` by default. **Anyone who can see the counts can also delete items and entities.** Grant it only to trusted admins.

| Command | Description |
|---------|-------------|
| `/clean items` | Immediately clean ground items, except in the worlds in `worlds.blacklist` |
| `/clean entities` | Immediately clean configured entity types, except in the worlds in `worlds.blacklist` |
| `/clean all` | Clean both items and entities, except in the worlds in `worlds.blacklist` |
| `/clean check` | Show server entity stats: ground item count, cleanable mob count, total entities, loaded chunks, current TPS |
| `/clean status` | Show cleanup status: next item/entity cleanup countdown, whether cleaning is in progress, TPS status |

- The item and mob counts in `/clean check` include protected targets and blacklisted worlds, so the number actually removed can be much smaller.
- With scheduled cleanup switched off, the line in `/clean status` reads `Scheduled item cleanup: Off` or `Scheduled entity cleanup: Off`.
- A cleanup command sent through RCON only gets the "Started cleaning" line back. For the result, look at the server console or run `/clean check` again.

## Configuration

Config file path: `plugins/UltiTools/pluginConfig/UltiCleaner/config/cleaner.yml`

The defaults, with explanations:

```yaml
# ============ Item Cleanup ============
item:
  enabled: true              # Scheduled item cleanup only
  interval: 300                              # Cleanup interval (seconds, range: 10-3600)
  warn-times:                                # Warning time points before cleanup (seconds)
    - 60
    - 30
    - 10
    - 5
    - 3
    - 2
    - 1
  whitelist:                                 # Item whitelist - these items will not be cleaned (Material names)
    - DIAMOND
    - EMERALD
    - NETHER_STAR
    - BEACON
    - ELYTRA
  ignore-named: true                         # Ignore items with a custom display name (e.g. renamed on an anvil)
  ignore-recent: 30                          # Ignore recently dropped items (seconds, range: 0-300, 0 to disable)

# ============ Entity Cleanup ============
entity:
  enabled: true                              # Enable scheduled entity cleanup (does not affect smart and manual cleanup)
  interval: 600                              # Cleanup interval (seconds, range: 10-7200)
  warn-times:                                # Warning time points before entity cleanup (seconds)
    - 60
    - 30
    - 10
    - 5
    - 3
    - 2
    - 1
  types:                                     # Entity types to clean (EntityType names)
    - ZOMBIE
    - SKELETON
    - CREEPER
    - SPIDER
    - CAVE_SPIDER
    - ENDERMAN
    - WITCH
    - SLIME
    - PHANTOM
  whitelist-named: true                      # Don't clean entities with custom names (name-tagged entities)
  whitelist-leashed: true                    # Don't clean leashed entities
  whitelist-tamed: true                      # Don't clean tamed entities (e.g. tamed wolves/cats)
  whitelist-persistent: true                 # Don't clean mobs with the persistence mark (e.g. name-tagged, or picked up gear)

# ============ World Settings ============
worlds:
  blacklist:                                 # Worlds excluded from cleanup (world names)
    - world_creative

# ============ Smart Cleanup ============
smart:
  enabled: false                             # Enable smart cleanup (auto-trigger based on entity count thresholds)
  item-threshold: 2000                       # Item count threshold (range: 100-10000, triggers when exceeded, protected items count too)
  mob-threshold: 1000                        # Mob count threshold (range: 100-5000, triggers when exceeded, protected mobs count too)
  cooldown: 60                               # Smart cleanup cooldown (seconds, range: 30-600)

# ============ Batch Processing ============
batch:
  size: 50                                   # Entities removed per tick (range: 10-500)
  show-progress: false                       # Show cleanup progress to OPs

# ============ TPS Adaptive ============
tps:
  adaptive-enabled: true                     # Enable TPS-adaptive threshold adjustment
  sample-window: "1m"                        # TPS sample window (options: 1m / 5m / 15m)
  low-threshold: 18.0                        # Low TPS threshold (range: 10-20, reduces cleanup thresholds when below)
  critical-threshold: 15.0                   # Critical TPS threshold (range: 5-18)
  low-reduction: 30                          # Threshold reduction percentage when TPS is low (range: 0-80)
  critical-reduction: 50                     # Threshold reduction percentage when TPS is critical (range: 0-90)

# ============ Messages ============
messages:                                    # Empty means built-in text in each player's language
  warn:                                      # Item cleanup warning, can use {TIME}
  entity-warn:                               # Entity cleanup warning, can use {TIME}
  item-cleaned:                              # Item cleanup finished, can use {COUNT}
  entity-cleaned:                            # Entity cleanup finished, can use {COUNT}
  smart-triggered:                           # Smart cleanup triggered
  clean-progress:                            # Cleanup progress, can use {CURRENT} and {TOTAL}
  clean-cancelled:                           # Cleanup cancelled by another plugin
```

Run `/ul reload UltiCleaner` after a change. The reload reads the file again and resets the cleanup countdowns.

::: danger These values stop the module from starting
With any of the following at startup, the whole module is not loaded, all cleanup stops, and the console names the setting:

- A number outside the range given in the comments above, for example `item.interval: 5`
- `tps.sample-window` set to an empty string `""`

Fix the file and restart. If you introduce the mistake while the server is running and reload, the module keeps all old values; fix it and reload again.
:::

### Editing lists in the panel

After you change `item.whitelist`, `entity.types` or `worlds.blacklist` in the panel, no reload is needed. The next cleanup uses the new lists, and the cleanup countdowns are not reset.

If a cleanup is running while you make the change, added protection applies at once to the items and mobs it has not removed yet, and removed protection applies from the next cleanup. The same goes for `item.ignore-named`, `item.ignore-recent` and the `whitelist-*` settings under `entity`.

### Switching entity cleanup off

`entity.enabled: false` only switches the scheduled cleanup off. Smart cleanup, `/clean entities` and `/clean all` can still remove listed entities, including drops if you listed `ITEM`. To stop all automatic entity cleanup, set both:

```yaml
entity:
  enabled: false
smart:
  enabled: false       # This also stops the cleanup triggered by the item count
```

Do not use `entity.types: []` for this: an empty list uses the default mob types and logs a warning.

### Which mobs are spared

- `whitelist-persistent` spares mobs with the persistence mark, for example name-tagged mobs or mobs that picked up gear.
- To have name-tagged mobs cleaned as well, set both `whitelist-named` and `whitelist-persistent` to `false`.
- Villagers, cattle and other mobs without this mark are still removed when they are listed in `entity.types`.

### Broadcast messages

The seven entries under `messages` are empty by default, and players see the built-in text in their own language (with `language: auto` in UltiTools). Nothing after the colon, `null` and an empty string `''` all mean the built-in text, so an empty string cannot be used to silence a broadcast.

- **One text for the whole server**: enter it directly in `cleaner.yml`; `&` color codes work. All players see the same text regardless of language. Text identical to a factory text still counts as built-in.

  ```yaml
  messages:
    warn: "&c[Sweeper] &fGround items disappear in &e{TIME} &fseconds!"
  ```

- **Changing one language only**: leave the entry in `cleaner.yml` empty, write it in `plugins/UltiTools/pluginConfig/UltiCleaner/messages/en.yml` (`zh.yml` for Chinese), then run `/ul reload UltiCleaner`. This file uses MiniMessage tags and `<time>`, `<count>`, `<current>`, `<total>`:

  ```yaml
  cleaner.item.warn: "<red>[Sweeper] <white>Ground items disappear in <yellow><time> <white>seconds!"
  ```

The detailed steps are in [Custom language](/en/guide/essentials/language). How the keys match:

| Key in `cleaner.yml` | Key in `messages/<locale>.yml` |
|---|---|
| `messages.warn` | `cleaner.item.warn` |
| `messages.entity-warn` | `cleaner.entity.warn` |
| `messages.item-cleaned` | `cleaner.item.cleaned` |
| `messages.entity-cleaned` | `cleaner.entity.cleaned` |
| `messages.smart-triggered` | `cleaner.smart.clean.triggered` |
| `messages.clean-progress` | `cleaner.clean.progress` |
| `messages.clean-cancelled` | `cleaner.clean.cancelled` |

### Message Placeholders

| Placeholder | Description |
|-------------|-------------|
| `{TIME}` | Seconds remaining in cleanup countdown |
| `{COUNT}` | Number of items/entities cleaned |
| `{CURRENT}` | Number processed so far, including those that were skipped |
| `{TOTAL}` | Total number to be processed |

### Other rules

- `warn-times` entries are whole seconds; wrong entries are named in the console and skipped. An empty or entirely unreadable list uses `[60, 30, 10, 5, 3, 2, 1]` and does not switch the warnings off.
- Misspelled names in `entity.types` are each warned about. If all of them are wrong, no entity is cleaned.
- `item.whitelist` accepts lower-case names such as `diamond`. Unknown material names log a warning and protect nothing.
- The old `messages.prefix` and the four `chunk.*` keys are no longer read, warn at every startup and reload, and can be deleted. To change the prefix, edit each message itself.
- Manual cleanup commands are refused while any cleanup is running.
- `/upm uninstall UltiCleaner` takes effect at the next restart; cleanup continues until then.

## Usage Tutorials

These are partial examples. Change the matching keys in place and keep other settings and protections. Player counts are illustrative. Tune against actual entity counts and lag on a test copy.

### Scenario 1: Small Survival Server (10-20 players)

To give players more time, extend the interval to 10 minutes and protect fresh drops for 60 seconds. Natural despawning still applies.

```yaml
item:
  interval: 600        # Clean every 10 minutes
  ignore-recent: 60    # Ignore items dropped in the last minute
smart:
  enabled: false       # Disable smart cleanup
```

### Scenario 2: Medium Server (around 50 players)

For sudden spikes in drops, try these thresholds. Larger batches finish sooner but do more work per tick.

```yaml
item:
  interval: 300        # Clean every 5 minutes
smart:
  enabled: true
  item-threshold: 1500
  mob-threshold: 800
batch:
  size: 100            # Remove 100 per tick for faster cleanup
```

### Scenario 3: Large Server (100+ players)

These settings trigger earlier and shorten the cooldown. Check for excessive removals before adopting them.

```yaml
item:
  interval: 180        # Clean every 3 minutes
smart:
  enabled: true
  item-threshold: 1000
  mob-threshold: 500
  cooldown: 30         # Shorter cooldown between smart cleanups
tps:
  adaptive-enabled: true
  low-threshold: 19.0  # More sensitive TPS detection
batch:
  size: 200
  show-progress: true  # Show progress to OPs for monitoring
```

### Scenario 4: Protecting Specific Items

The whitelist protects items dropped on the ground, not blocks that have been placed. To keep valuable items such as diamond blocks and totems from being cleaned when they are dropped:

```yaml
item:
  whitelist:
    - DIAMOND
    - EMERALD
    - NETHER_STAR
    - BEACON
    - ELYTRA
    - GOLD_INGOT
    - DIAMOND_BLOCK      # Add diamond blocks
    - TOTEM_OF_UNDYING   # Add totems
  ignore-named: true     # Protect items with a custom display name
```

### Scenario 5: Excluding Creative Worlds

If your server has a creative mode world that should not be cleaned:

```yaml
worlds:
  blacklist:
    - world_creative
    - creative_world
    - build_world
```

### Scenario 6: How TPS-Adaptive Works

TPS measures game ticks per second, normally about 20. With smart cleanup on and the default adaptive settings, the one-minute TPS average determines the thresholds. Below 18 TPS, the item threshold falls from 2,000 to 1,400 (30% lower).

When TPS drops below 15 (default critical threshold), the threshold drops from 2000 to 1000 (50% reduction) for more aggressive cleanup.

When TPS recovers, thresholds return to their normal values automatically.

## Developer API

UltiCleaner provides three custom events that other plugins can listen to and interact with:

| Event | When Fired | Cancellable |
|-------|-----------|-------------|
| `PreItemCleanEvent` | Before item cleanup starts | Yes |
| `PreEntityCleanEvent` | Before entity cleanup starts | Yes |
| `CleanCompleteEvent` | After cleanup completes (async), see below | No |

The `getItemUuids()` / `getEntityUuids()` lists returned by `PreItemCleanEvent` and `PreEntityCleanEvent` are mutable -- you can remove specific entity UUIDs to prevent them from being cleaned. `getWorld()` on these two events can be `null`: one cleanup covers all worlds together and does not belong to a single world, so check it before use.

`CleanCompleteEvent` fires once a cleanup has been processed, with type `ITEMS` or `ENTITIES`. It does not fire when there was nothing to clean or the cleanup was cancelled. After both halves of `/clean all` have ended, one more event of type `ALL` fires with the combined count.

## FAQ

### 1. What if the plugin doesn't work after installation?

Check these points:
- Make sure the JAR file is in `plugins/UltiTools/plugins/` (not the `plugins/` root directory)
- Confirm that UltiTools 7.8.0 or later is installed
- Restart the server fully (not just `/ul reload` -- new modules require a full restart)
- Check the console for the `UltiCleaner has been enabled!` log message. The text follows the server language; a Chinese server shows `UltiCleaner 已启用！`
- Check the console for configuration errors. A number out of range, for example, stops the module from loading, see [Configuration](#configuration)

### 2. Config changes not taking effect?

After saving the config file, use `/ul reload UltiCleaner` to reload the configuration. Make sure your YAML formatting is correct (indentation must use spaces, not tabs). If changes still don't apply, check the console for configuration errors: when one value is invalid, all old values are kept. Do not restart with a faulty configuration, because the module will then not load.

### 3. How to set up permissions?

UltiCleaner has a single permission node: `ulticleaner.clean`, which controls access to all `/clean` commands. Set it up with a permissions plugin like LuckPerms:

```
/lp group admin permission set ulticleaner.clean true
```

Regular players typically don't need this permission -- only admins need to manually trigger cleanup and check status.

### 4. Server still lags during cleanup?

Reduce the `batch.size` value. The default is 50 entities per tick. If your server hardware is limited, try 20 or 30. Smaller batches spread the cleanup over more ticks, reducing per-tick load at the cost of longer total cleanup time.

### 5. Where did chunk settings and /clear go?

Chunk unloading was removed entirely; the server manages idle chunks itself. `/clean chunks` no longer exists. The four old `chunk.*` settings only cause deprecation warnings and can be removed. `/clear` belongs to vanilla again, so use `/clean` or `/cleaner` for this module. The loaded-chunk count in `/clean check` is only a statistic, not a remaining chunk-cleanup feature.

### 6. What's the difference between smart cleanup and scheduled cleanup?

Scheduled cleanup runs at fixed intervals regardless of entity count. Smart cleanup only triggers when counts exceed configured thresholds -- it acts as a safety net. Both can be enabled simultaneously.

The counts used by smart cleanup include protected items and mobs but skip blacklisted worlds. If the protected targets alone exceed a threshold, smart cleanup triggers again and again and removes little; raise the threshold in that case.

### 7. How can other plugins prevent a cleanup?

Other plugins can listen to `PreItemCleanEvent` or `PreEntityCleanEvent` and call `setCancelled(true)` to prevent that cleanup cycle. They can also remove specific entity UUIDs from the event's UUID list to partially prevent cleanup.

## Upgrading

You can keep your 4.0.1 settings when upgrading to 4.0.2. After replacing the JAR and restarting, check `entity.types`. Leave `ITEM` out if you want only the item cleanup schedule to handle drops.

1. Stop the server and back up the server files and the database.
2. Update UltiTools first, then replace the old UltiCleaner JAR with the latest one and start the server. UltiTools 7.x refuses module JARs of version 2.0.0 and earlier.
3. Check the points below.

- **Fewer mobs are removed**: 4.0.0 adds `entity.whitelist-persistent`, which is on by default, even if your existing file does not contain it. It spares mobs that carry the persistence mark, see [Which mobs are spared](#which-mobs-are-spared).
- **Broadcast texts**: a broadcast that is identical to an old factory text counts as built-in text and is shown in each player's language. Edited text is kept as it is and is the same for everyone.
- **Custom language files**: when you come from UltiTools 6.x, texts in the old `lang/` files are no longer read. Enter them again as described in [Broadcast messages](#broadcast-messages). For the old 6.x key names see the [UltiCleaner key table](https://github.com/UltiKits/UltiCleaner/blob/master/docs/migration-6x-to-7x.md).

## Changelog

The full history is on the [UltiCleaner releases page](https://github.com/UltiKits/UltiCleaner/releases).

### v4.0.2 (2027-01-02)

Entity cleanup now respects item protections when `entity.types` includes `ITEM`. This covers whitelisted, renamed and recently dropped items. Requires UltiTools-API 7.8.0 or later. [Release notes for 4.0.2](https://github.com/UltiKits/UltiCleaner/releases/tag/v4.0.2).

### v4.0.1 (2026-12-25)

- Changes to `item.whitelist`, `entity.types` and `worlds.blacklist` in the panel apply from the next cleanup, without a reload.
- Protection added while a cleanup is running applies at once to the items and mobs not removed yet; removed protection applies from the next cleanup.
- An empty string under `messages` uses the built-in text and no longer stops the module from loading.
- With scheduled cleanup switched off, `/clean status` shows "Off" instead of a countdown that never moves.

Full notes: [4.0.1 release](https://github.com/UltiKits/UltiCleaner/releases/tag/v4.0.1).

### v4.0.0 (2026-12-23)

#### Added

- `entity.whitelist-persistent`, on by default: spares mobs with the persistence mark, for example name-tagged mobs or mobs that picked up gear. Fewer mobs are removed after the upgrade.

#### Changed

- Requires UltiTools 7.8.0 or later; an older framework refuses to load it.
- The comments in the configuration file follow `fallback-language`.

#### Fixed

- Every target is checked again just before it is removed. Mobs that were named, leashed or tamed after the cleanup started, and targets that entered a blacklisted world, are no longer removed.

### v3.0.0 (2026-12-06)

#### Changed

- Requires UltiTools 7.1.0 or later, Paper 26.3 and Java 25.
- The seven broadcasts are empty by default. With `language: auto`, each player sees the built-in text in their own language; a text you enter is the same for everyone.
- `lang/` files are no longer read. Custom texts go into `messages/<locale>.yml`.
- `/upm uninstall UltiCleaner` takes effect at the next restart.
- The console now also receives the completed and cancelled messages; when there are no ground items to clean, the console gets a count of 0.

### v2.0.0 (2026-10-21)

#### Added

- On startup, and again on every `/ul reload`, this module now checks your own `config/cleaner.yml`
  for keys this version no longer reads and logs one warning per leftover, naming the module, the
  file and the key, and saying where the setting went. Deleting a key from the module stops a
  *fresh* file being written with it but does nothing to the file you already have — the framework
  only ever writes a default for a key that is missing — so without this warning an edited value
  would simply stop meaning anything, silently. The keys checked for are `messages.prefix`,
  `chunk.enabled`, `chunk.max-distance`, `chunk.batch-size` and `chunk.timeout`; delete them from
  the file to silence it.

#### Changed

- This version requires UltiTools 6.3.0 or later and declares `api-version: 630` in `plugin.yml`
  (the released 1.0.0 declared `620`). An older framework now refuses the module before its start-up runs,
  with a warning that the UltiTools version is outdated; the refusal names the module by its `plugin.yml`
  `name:`, here `UltiCleaner` (UltiKits/UltiTools-Reborn#544).

- `plugin.yml` now declares `identify-string: ulticleaner`, the key of this module's entry in the
  UltiCloud catalogue. The framework's update check and `/upm update` skip a module that does not
  declare it, so this module now takes part in both: a later published version carrying the same key
  is reported at startup and can be installed with `/upm update` (UltiKits/UltiTools-Reborn#474).

- (Applies to 2.0.0 only; since 3.0.0 the entries are empty by default and the file is no longer rewritten.) Message settings in `config/cleaner.yml` — the seven broadcast messages (`messages.warn`,
  `messages.entity-warn`, `messages.item-cleaned`, `messages.entity-cleaned`, `messages.smart-triggered`,
  `messages.clean-progress`, `messages.clean-cancelled`) — are written in the server's language when the
  module starts, and the file is what the module broadcasts (for example `messages.item-cleaned:
  '&a[Cleaner] &fCleaned &e{COUNT} &fground items!'` under `language: en`); previously they were fixed
  Chinese text, so `language: en` had no effect on any cleanup broadcast. A setting that is still built-in
  text — in any language, or a default an earlier version shipped — follows `language`: it is rewritten
  when the module starts or after `/ul reload`. A setting you edited is kept. To keep a built-in text but
  stop it following `language`, change at least one character (UltiKits/UltiCleaner#17). The text written is this module's built-in text: edit these settings in `config/cleaner.yml`; an edit of the extracted
  language file does not change them (earlier versions never read them from the language file either).

#### Fixed

- The comments above the keys of `config/cleaner.yml` now come from the module's language files: a
  server set to `language: en` writes English comments on a fresh install (earlier versions wrote
  Chinese-only comments in every language). The comments the framework wrote on these 33 keys, the Chinese
  ones earlier versions wrote included, switch to the server's language at the next start, and after you
  change `language` and run a bare `/ul reload`; a comment you wrote yourself is kept as you wrote it
  (UltiKits/UltiTools-Reborn#611). On `/ul reload` this module writes `config/cleaner.yml` only to re-render a
  broadcast message that still holds built-in text in another language, as every message does after a
  `language` change. That write changes only those message lines: a value the framework could not read (for
  example `interval: 3O0`), a key you deleted and your own comments stay as you left them
  (UltiKits/UltiTools-Reborn#611). A reload that finds no such message and no framework comment in another
  language writes nothing to the file, which is the usual case when `language` did not change
  (UltiKits/UltiCleaner#33).

- `item.whitelist` entries are now read the way the server reads a material name, so a lower-case
  entry such as `diamond` protects diamonds. An entry that names no material (for example a typo) is
  ignored and named in a console warning at start-up and on `/ul reload`; before, it was accepted
  silently and protected nothing.

- `/upm uninstall UltiCleaner` now stops a cleanup that is still removing items or entities. The
  batch task belonged to the UltiTools plugin, so it kept deleting entities for a module that had
  already been unloaded until it reached the end of its list. A cleanup stopped this way broadcasts
  nothing (UltiKits/UltiCleaner#26).

- Countdown warnings before a scheduled cleanup ("Ground items will be cleaned in T seconds!" and the
  entity line) are broadcast again. Earlier framework versions read each `item.warn-times` / `entity.warn-times`
  entry from `config/cleaner.yml` as text, and the module compared it with a number, so no warning was
  ever sent once the file existed. Each entry is now read as a whole number of seconds, including a number
  an older file stored as text. An entry that cannot be read as one (for example `abc` or `2.5`) is skipped
  with a console warning naming the key, the entry's position and its value, and the other entries are used.
  A list that is empty, or in which no entry could be read, is not used: the default
  `[60, 30, 10, 5, 3, 2, 1]` applies and start-up and every `/ul reload` log a warning naming the key and
  the default; before, such a list silently switched every countdown warning off (UltiKits/UltiCleaner#22,
  UltiKits/UltiCleaner#34).

- `entity.types: []` in `config/cleaner.yml` no longer switches entity cleanup off without a word. The
  framework's `@NotEmpty` now covers lists, so an empty `entity.types` runs on the declared default types
  (`ZOMBIE`, `SKELETON`, `CREEPER`, `SPIDER`, `CAVE_SPIDER`, `ENDERMAN`, `WITCH`, `SLIME`, `PHANTOM`) with one
  warning from the framework naming the key, the empty value and the default; the file is not changed. The
  two `warn-times` lists keep this module's own empty-list warning. A list that holds only names that are no
  entity type is not empty: each unknown name is warned about and nothing is cleaned
  (UltiKits/UltiCleaner#34).

- The warning about a key this version no longer reads now prints the configuration file's path exactly
  as it is. A path containing `{KEY}` or `{REASON}` was rewritten by the placeholders filled after it.

- For plugin authors: `/clean all` now fires one `CleanCompleteEvent` of type `ALL` after both of its
  halves have finished, with the combined count and trigger `MANUAL`. A half with a non-empty cleanup
  list that is not cancelled still fires its own `ITEMS` or `ENTITIES` event first, as before; an empty
  or cancelled half does not fire that component event. `CleanType.ALL` was declared but never fired
  (UltiKits/UltiCleaner#16).

- `/clean all` now removes entities as well as ground items. The item cleanup and the entity cleanup
  shared one "cleaning in progress" flag, so an entity cleanup started in the same tick as an item
  cleanup was skipped without a message while `/clean all` still reported the entities as started.
  The same collision dropped the mob cleanup when smart cleanup exceeded both thresholds at once, and
  dropped one of the two scheduled cleanups whenever their countdowns reached zero in the same second.
  Each cleanup now has its own flag; `/clean items`, `/clean entities` and `/clean all` still refuse
  while any cleanup is running (UltiKits/UltiCleaner#15).

- `language: en` now applies to everything `/clean` prints (the started, in-progress, `check`,
  `status` and help lines) and to the command description, which were fixed Chinese text in every
  language although the language files already held English text for most of them
  (UltiKits/UltiCleaner#17). `language: zh` now also applies to the console lines that were fixed
  English text: the detected-server and TPS-monitor start-up lines, an unknown entity type in
  `entity.types`, the TPS band shown by `/clean check` and `/clean status` (`Normal`, `Low`,
  `Critical`), and the warning about a key this version no longer reads. Their English wording is
  unchanged.

- `/ul reload UltiCleaner` (and a bare `/ul reload`) now re-reads `config/cleaner.yml` and
  refreshes the module's language files before the module rebuilds the cleaner service's caches and
  resets its cleanup countdowns. Previously this module replaced the framework's reload method, so
  the file was never re-read and an edited value such as `item.interval` did not take effect until a
  restart (UltiKits/UltiCleaner#14).

- After `/upm uninstall UltiCleaner`, the module's `/clean` command is now really removed.
  Previously this module replaced the framework's unload method with one that only logged a line, so
  the command stayed active until the server restarted (UltiKits/UltiCleaner#14).

- `/clean status` now names the TPS threshold reduction actually configured in
  `tps.low-reduction` and `tps.critical-reduction`. Previously the warning line printed a fixed
  "30%" and "50%" whatever those keys were set to, so an operator who had raised either one was
  shown a number the module was not applying (UltiKits/UltiCleaner#21).

#### Removed

- Removed the `clear` alias of `/clean`. It took over vanilla's `/clear` command, so `/clear <player>`
  printed this module's help instead of clearing an inventory. `/clear` is vanilla's again; use
  `/clean` or `/cleaner` for this module (UltiKits/UltiCleaner#30).

- For plugin authors: removed `CleanCompleteEvent.CleanType.CHUNKS`. Nothing could fire it once the
  chunk-unload feature was removed, so a listener's `CHUNKS` branch could never run. A plugin that
  names the constant must drop that branch before it compiles against this version
  (UltiKits/UltiCleaner#16).

- Five language-file entries that no code ever displayed were removed from `lang/en.yml` and
  `lang/zh.yml`: `smart_clean_items`, `smart_clean_mobs`, `clean_complete`, `tps_low_warning` and
  `tps_critical_warning`. No message changes; a copy of them in an already-extracted language file
  is simply not read.

- Removed the module's own "UltiCleaner has been disabled!" console line and its
  `cleaner_disabled` language key. The unload override that printed it did no other work, so it
  was deleted rather than moved to the new unload hook.

- **Removed the chunk-unloading feature entirely.** The server engine already unloads idle chunks
  by itself, so this feature could only ever reach the chunks the server deliberately keeps
  resident. Measured with no players online, three worlds held 147 loaded chunks — exactly the
  49-chunk spawn-keep area of each — and the module's own unload condition excluded all 147, so none would be unloaded. The deprecated
  platform check behind that condition says the same thing in its own words: chunks "will not be
  loaded for more than 1 tick unless they are in use". Removing the feature is not a rejection of
  it; `UltiKits/UltiCleaner#27` records the measurements and the conditions for bringing it back
  (UltiKits/UltiCleaner#23, UltiKits/UltiCleaner#20). What went, item by item:
  - the command `/clean chunks`, which no longer exists and now prints the usual unknown-format
    help instead;
  - the scheduled chunk-unload task that ran every 30 seconds;
  - the configuration keys `chunk.enabled`, `chunk.max-distance`, `chunk.batch-size` and
    `chunk.timeout` in `config/cleaner.yml` — these four keys still sit in your existing file and
    are now ignored (the module logs one warning per leftover key at startup);
  - the `PreChunkUnloadEvent` extension point, which only this feature ever fired;
  - the "unloadable chunks" line of `/clean check`, and the `chunk_unloaded`, `cmd_help_chunks`
    and `stats_chunks_unloadable` language keys.
  `/clean check`'s "loaded chunks" line stays: it is a plain server statistic, not a readout of
  this feature.

- Removed the configuration key `messages.prefix` from `config/cleaner.yml`. No code ever read it, so
  no message was ever prefixed from it and nothing you see changes. The prefix in a cleanup broadcast
  is part of that broadcast's own text — the seven other `messages.*` keys in the same file, each
  still read from the configuration and each carrying its own tag (`[Cleaner]` in the English
  built-in text, `[清理]` in the Chinese) — so to change a prefix, edit the message it belongs to.
  Those broadcasts now follow the server's `language` setting, as described under Changed above
  (UltiKits/UltiCleaner#17). The removed key stays in your existing file and is now ignored; the
  module logs one warning about it at startup (UltiKits/UltiCleaner#18).

### v1.0.0 (2026-02-15)

Initial release.

Added:
- Scheduled item cleanup with configurable interval and countdown warnings
- Scheduled entity cleanup with per-entity-type configuration
- Item whitelist to protect specified item types from cleanup
- Ignore items and entities with custom display names
- Ignore leashed entities and tamed entities
- Ignore recently dropped items with configurable time window
- World blacklist to exclude specific worlds from cleanup
- Smart cleanup based on entity count thresholds
- TPS-adaptive threshold adjustment with 1m/5m/15m sample windows
- Batch processing to remove a fixed number of entities per tick, reducing lag
- Cleanup progress display for OPs
- Chunk unload feature to automatically unload idle chunks far from players
- Async chunk unloading and entity load detection
- Four custom events (PreItemCleanEvent, PreEntityCleanEvent, PreChunkUnloadEvent, CleanCompleteEvent)
- Fully customizable cleanup messages with color code support
