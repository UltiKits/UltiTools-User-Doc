<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# UltiWorlds

Use UltiWorlds to create or import a map alongside your survival world. Choose who can visit, which blocks they can change and whether items travel with them.

::: danger Check the version before removing a world
In 5.3.0, `/world unload` saves and closes the world with its settings intact. Confirming `/world delete` also removes its settings (including protections) and startup entry. The save stays on disk. **Version 2.0.0 permanently deletes the save.** Back up the whole server and check the world name and version before [removing a world](#removing-a-world).
:::

<div class="module-gallery">

![A gold lock marks one of five worlds](/images/modules/gallery/ultiworlds-1-list-en.webp "The list shows the type, population and lock status of five worlds on one page.")

![A teleport message and pink petals in hand among cherry trees](/images/modules/gallery/ultiworlds-2-teleport-en.webp "The teleport to Blossom ends among the cherry trees.")

![Side-by-side inventories containing ores in one and plants in the other](/images/modules/gallery/ultiworlds-3-inventory-en.webp "With inventory isolation enabled, the same player keeps mining gear in one world and gathering tools in another.")

</div>

To upgrade, stop the server, back up settings and data, remove the old UltiTools and UltiWorlds JARs, install the new ones, then start the server. `/ul reload` does not load new JARs.

::: warning Upgrading from an older version?
Read the [upgrade warning](#upgrading) and check your world protections before you stop the server and make a backup.
:::

## Feature Overview

- **New map**. Follow [Quick Start](#quick-start) for a normal world. Use `/world wizard` to choose the Nether, the End, a terrain type or a seed.
- **Existing save**. Read [Loading Existing Maps](#loading-existing-maps) first. Importing moves files.
- **Player items**. Items travel with players by default. See [inventory isolation](#tutorial-4-configuring-inventory-isolation) to keep creative items in their own world.

## Installation

You need [UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/latest) 7.15.0 or later. Choose one method.

- **Manual installation**. Stop the server. Download `UltiWorlds-5.3.0.jar` from the [UltiWorlds release](https://github.com/UltiKits/UltiWorlds/releases/tag/v5.3.0), put it in `plugins/UltiTools/plugins/` and start the server.
- **Module manager**. As an operator, run `/upm install UltiWorlds` in game. Check `/upm pending` for a compatible version in the queue, then restart the server. Omit the leading slash in the console.

Run `/ul list` and look for `UltiWorlds` and its version. This guide covers 5.3.0.

![UltiWorlds 5.3.0 in the module list](/images/modules/ultiworlds-loaded-530-en.webp "Check the version in /ul list.")

::: warning The server directory must not be a symbolic link
If the path of the server contains a symbolic link, creating and loading worlds is refused. Use the real path.
:::

## Quick Start

Try this in game as an operator. This example assumes your starting world is `world`. Check `/world list` and your saves to make sure the name `myworld` is free.

1. Run `/world create myworld`. Wait for the creation message.
2. Run `/world tp myworld`, then check `/world info` for the name `myworld`.
3. Stand somewhere safe, face the direction visitors should face and run `/world setspawn`.
4. Allow more than 10 seconds between teleports. Return with `/world tp world`. Open `/world` and select the new world to check the arrival point. Give ordinary players [permission](#permissions) to use the menu.

![Chat confirms that myworld has been created](/images/modules/ultiworlds-create-en.webp "Wait for the second message before teleporting to myworld.")

`/world` lists up to 8 worlds per page with their environment and player count. Hover for details. Selecting a world starts a teleport attempt. Players who load the [server resource pack](/en/guide/essentials/module#dialog-panel) see the panel shown at the top of this page. Without it, a plain dialog offers the same actions. In the tooltip, “⛔ Blocked” appears in bright red by default.

If your client cannot display dialogs, use `/world list` to see visible worlds and `/world tp <world>` to teleport if enabled. Confirming world removal requires dialogs.

::: tip Loading new worlds automatically after a restart
A created or loaded world is not added to the startup list automatically. Add it in `config/worlds.yml`:

```yaml
load_worlds_on_start:
  - "myworld"
```

If you forget this, the world is not lost. `/world load myworld` opens it again.
:::

## Usage Tutorials

### Tutorial 1: Creating a World with the Wizard

The wizard provides step-by-step guidance, ideal for admins unfamiliar with command parameters:

```
/world wizard
```

![The wizard asks for a world name in chat](/images/modules/ultiworlds-wizard-en.webp "Reply with a name or enter cancel to quit.")

The wizard will ask you in sequence:
1. World name (letters, numbers, underscores, and hyphens only)
2. Environment type (1 = Normal / 2 = Nether / 3 = The End)
3. Terrain type (1 = Normal / 2 = Flat / 3 = Amplified / 4 = Large Biomes)
4. Whether to generate structures (villages, temples, etc.)
5. World seed (type `random` for a random seed; clients normally cannot send an empty message)
6. Confirmation

Each step has a 60-second input limit and the wizard is cancelled when the time is up. Type `cancel` at any time to abort.

If you are told that the creation could not be finished, the reason is in the console, for example "Cannot create world …: …". The same applies when `/world create` fails.

After the creation, the wizard teleports you to the new world. If it says that there is no safe place to arrive, the world has been created; see [Where players arrive](#arrival) for what to do.

After creating the world, add it to `load_worlds_on_start` so that it is loaded after a restart.

### Tutorial 2: Configuring World Rules

Disable combat between players and set the difficulty to Peaceful. Run one line at a time.

```text
/world set myworld pvp false
/world difficulty myworld PEACEFUL
```

![Chat confirms pvp is false and difficulty is PEACEFUL](/images/modules/ultiworlds-rules-en.webp "Check both values with /world info myworld.")

Choose any of these additional settings. Turning weather off leaves any rain already falling in place.

```text
/world set myworld monsters false
/world set myworld weather false
/world set myworld displayname Meadow
/world set myworld description Peaceful
/world set myworld icon EMERALD
```

A display name can use color codes such as `&a`. They are shown as colors both in the world list and in chat (teleport message, `/world list`).

Use `/world set myworld icon EMERALD` to set an icon. The panel substitutes the items below. UltiTools 7.15.2 and later use a substitute texture for panel icons without a matching image. On 7.15.0 and 7.15.1 these icons may appear blank.

| Configured item | Panel icon |
| --- | --- |
| `GRASS_BLOCK` | `OAK_SAPLING` |
| `CHEST`, `TRAPPED_CHEST`, `BARREL` | `BUNDLE` |
| `ENDER_CHEST` | `ENDER_PEARL` |
| `TNT` | `FIRE_CHARGE` |
| `COMPASS`, `CLOCK` | `MAP` |
| `SHIELD` | `IRON_HELMET` |
| `PLAYER_HEAD` | `LEATHER_HELMET` |

#### How the PVP setting works {#pvp-rule}

A world also has its own PvP rule, the one `/gamerule pvp` shows. Players can attack each other only when both are on.

- `/world set <world> pvp <true/false>` saves the setting and changes the world's own rule at once.
- While the setting is off, the rule is turned off whenever a player enters from another world.
- PvP that you turn off with `/gamerule` or another plugin stays off when players enter the world. To turn it on again, run `/world set <world> pvp true`.
- `/world info` and the world list show PVP as "Enabled" only when both the setting and the rule are on.
- When you come from 4.0.3 or earlier and several servers share one database: if the PVP setting of a world was turned back on from another server and the rule on this server did not follow, run `/world set <world> pvp true` once on this server.

### Tutorial 3: Setting Up World Protection

Run `/world protect myworld` to turn on all four protections. Replace `myworld` with your world’s name. Test with an ordinary player who lacks `ultiworlds.bypass.protection`. That permission bypasses the first three restrictions.

- **Break protection** (`protectBreak`) stops players from breaking blocks, collecting liquids or aquatic mobs in buckets, or knocking items out of frames. It blocks melee attacks and player projectiles against paintings, item frames, armor stands, boats, minecarts and non-hostile mobs such as animals and villagers. Lingering damage potions thrown by players cannot hurt those mobs either. Players can still milk cows. [PvP settings](#pvp-rule) control damage between players.
- **Placement protection** (`protectPlace`) stops players from placing blocks, planting seeds, laying redstone dust or string, emptying buckets and placing paintings, item frames, armor stands, boats, minecarts or end crystals.
- **Interaction protection** (`protectInteract`) blocks opening doors or chests, pressing buttons, triggering pressure plates, trampling farmland, tilling soil and using bone meal or flint and steel. Left-clicking a dragon egg or a note block won’t teleport the egg or play a note. Players cannot insert or rotate items in frames or change armor stand equipment. Trading, riding and feeding still work.
- **Explosion protection** (`protectExplosion`) keeps explosions from breaking blocks, including blasts from creepers, TNT, beds and respawn anchors. Players still take explosion damage.

**Let players dig and build but keep chests closed.** In 5.3.0 and later, these three settings work independently. Run the following commands in game. They leave explosion protection unchanged.

```
/world set myworld protectInteract true
/world set myworld protectBreak false
/world set myworld protectPlace false
```

![Interaction protection is on and break and placement protection are off in village](/images/modules/ultiworlds-build-530-en.webp "The world here is called village. Of these three settings, only protectInteract should be true.")

Have an ordinary player dig up a dirt block, then right-click the side of a chest with planks in hand. The dirt breaks and the planks go against the chest without opening it. An empty hand won’t open the chest either.

**Allow chests but prevent digging and building.** Start with `/world protect myworld`, then run `/world set myworld protectInteract false`. Players can now open doors and chests, use item frames, change armor stand equipment, till soil, trample farmland and use bone meal. With break and placement protection still on, they cannot scoop up water or pour out water or lava.

![Full protection enabled, then interaction protection turned off](/images/modules/ultiworlds-protect-en.webp "Try opening a door and pouring water onto stone as an ordinary player. The door should open and the water should stay in the bucket.")

::: warning Known protection limits
- A flaming arrow can still detonate a TNT minecart. The blast can hurt nearby mobs.
- With all protections on, players cannot place cushions (`Cushion`) but can still break existing ones. Turning off interaction protection alone also lets players place cushions.
- With interaction protection on, water aimed at a fence can land beside it even if you sneak.
- If using a bucket or boat against a chest or cauldron does nothing, hold the sneak key and try again with enough room.

**In 5.2.0 and earlier**, with all other protections on, disabling placement protection alone still blocked placement, while disabling break protection alone showed an interaction warning but could still let players dig up dirt after holding the left mouse button for about a second.

**In 5.1.0 and earlier**, even full protection could let players scoop up deep water, knock items out of frames, break frames and armor stands or hurt animals. Turning off interaction protection alone could also let them pour out water and lava. Use a dedicated protection plugin if you need these restrictions before you can upgrade.
:::

To turn off all protections, run `/world unprotect myworld`.

### Tutorial 4: Configuring Inventory Isolation

By default, players take their inventory with them. Turn on `world_isolation.enabled` and restart to share one inventory within each group. When players cross groups, the module saves their items to the old group in the database and loads the destination inventory. A group with no saved inventory starts empty.

<ManualDiagram kind="steps" title="Try this with isolation on and the default groups" :items="[
  ['world', 'Start with three diamonds'],
  ['First visit to myworld', 'Arrive empty and collect two oak logs'],
  ['Back in world', 'Find the three diamonds'],
  ['Return to myworld', 'Find the two oak logs']
]" />

**Switching isolation off does not merge inventories.** After restarting, players carry their current items between worlds. Saved items for other groups stay in the database. Before switching, move items you need out of each group into ordinary chests in its worlds. Stop the server and back up the database, worlds and configuration. Check each group on a copy before turning isolation back on. The `separate_*` switches control individual parts.

**Enabling it for the first time**

1. Stop the server and back up the database, the main world folder (it contains the player data) and `config/worlds.yml`.
2. Edit `config/worlds.yml`. Write each group as "ID=world,world":

   ```yaml
   world_isolation:
     enabled: true
     separate_inventory: true
     separate_ender_chest: true
     separate_experience: true
     shared_worlds:
       - "group_0=world,world_nether,world_the_end"   # Overworld dimensions share inventory
       - "group_1=creative_world"                      # Creative world has its own inventory
   ```

3. Start the server and make sure the console shows no error about `shared_worlds`.

With this configuration:
- The overworld (world), nether (world_nether), and end (world_the_end) share the same inventory
- creative_world has a separate inventory
- All other worlds have their own individual inventories

Player inventories and ender chests are automatically saved and loaded when switching between worlds of different groups.

**The group format**

- An ID is `group_` plus a number, for example `group_0` or `group_12`, and must be unique.
- Write IDs either on every group or on none. If none has an ID, the first start with isolation on adds `group_0=`, `group_1=` and so on in order.
- World names are separated by commas and matched ignoring case. A world listed in two groups belongs only to the first one, and the console warns.

**Adding or changing groups later**

Items are saved under the group ID, or under the world name for a world that is in no group. Changing the groups does not move saved items: if no world uses the old ID or world name afterwards, players see an empty inventory without any message, and the old items stay in the database. First check which worlds have to be emptied for your change:

| Change | Worlds to empty first |
|------|------|
| Adding a new world that nobody has entered yet to a group | None |
| Adding a world that is in use but in no group to a new or existing group | That world |
| Removing a group, or giving it another ID | All worlds of the group |
| Moving a world to another group, or out of its group | None if the old group still has other worlds: the items stay with the old group and can be reached in those worlds. If it has no other world, all worlds of the old group |
| Merging two groups | Keep the ID of one group and empty all worlds of the other |
| Splitting a group in two | None: the items stay with the part that keeps the ID, and the split-off worlds start with an empty inventory |

If nothing has to be emptied, do steps 1, 4 and 5. Otherwise do all steps in order:

1. Stop all servers that share this database, back up the database and the whole folder of every server, then start them again.
2. Have every player who has been in these worlds enter each world to be emptied (one world per group is enough), put everything from the inventory, armor slots, off hand and ender chest into **ordinary chests in that world**, and then go to a world whose grouping does not change. The items cannot be carried out: carried items and the ender chest are switched with the group. Ordinary chests belong to the world and are not affected by groups. Isolated experience, health, hunger and potion effects cannot be moved this way and start from their initial state after the change.
3. Stop all servers and make sure no player's items are left there. Do both checks:

   Run this query in the database. The SQLite file is `plugins/UltiTools/sqliteDB/UltiWorlds.db`. Replace `skyblock` with the name of the world to be emptied; for a group, check both forms, `group/group_1` and `group_1`.

   ```sql
   SELECT player_uuid, world_group FROM ulti_world_inventory
   WHERE world_group IN ('skyblock', 'group/group_1', 'group_1')
     AND (REPLACE(REPLACE(SUBSTR(inventory_data, 9), 'A', ''), '=', '') <> ''
       OR REPLACE(REPLACE(SUBSTR(ender_chest_data, 9), 'A', ''), '=', '') <> '');
   ```

   In the server folder, look for players who logged out in these worlds. Replace `world` with the folder name of the main world and `skyblock` with the name of the world to be emptied, then search again for the group ID (for example `group_1`):

   ```bash
   zgrep -il 'skyblock' world/players/data/*.dat
   ```

   Players listed by the query still have items stored there (records left by 6.x are listed even when empty). The file names are player UUIDs; a player found this way may have logged out there, or may only have slept in a bed there. If any player is listed, start the servers with the old groups, ask those players to join and do step 2, then stop the servers and check again. The database query must end up listing nobody. The file search may still list players who slept there; it is enough that they confirm having done step 2. With JSON storage, or without the `zgrep` command, confirm the players one by one from a list. If someone cannot be reached or confirmed, do not change the groups yet.
4. With the servers still stopped, edit `worlds.yml` on every server. Give a new group a number that was never used:

   ```yaml
   shared_worlds:
     - "group_0=world,world_nether,world_the_end"
     - "group_1=creative_world"
     - "group_2=skyblock,skyblock_nether"      # New worlds that nobody has entered yet
   ```

5. Start the servers and check the console, then ask the players who emptied their inventories to return to the world and take their items out of the chests.

Existing groups must keep their IDs. The order of the groups may change. Do not use the ID of a removed group again, except to get items back as described below. Do not change `shared_world_ids_migrated`.

When several servers share one database, items are told apart only by player and ID, not by server: `group_1` on two servers is the same inventory, and so are worlds with the same name that are in no group. Plan the IDs for all servers together; "a number that was never used" means never used on any of them.

**When items are missing after a group change**

The old items are still in the database and can be seen again once the old groups are back:

1. Have the affected players put the items they got after the change into ordinary chests in that world, then go to a world whose grouping does not change. Items not put away stay under the new ID.
2. Stop all servers that share the database and back up the database and the whole folder of every server.
3. Change `shared_worlds` back to what it was, with the same IDs. Remove a world from the group if it was in no group before.
4. Start the servers. The old items appear again when a player enters that world.
5. If you still want to change the groups, follow the steps above and empty the worlds first. Give these worlds the same new ID again, so that items left under it appear again.

::: warning A new group without an ID does not switch inventories
If you add only `"creative_world"` while other groups already have IDs, inventories are not switched when entering or leaving that world. Each time players enter it, they see "Your inventory could not be switched. You kept your items. Return to your original world or contact an administrator."; there is no message when they join the server directly in that world. At startup, the console reports an error and says what to write. Add an ID and restart. After the restart, items carried by players who went through this world may be saved as a recovery copy; see "Using a recovery copy" below.

A comment on its own line between two entries also makes the first automatic conversion fail. Move the comment above `shared_worlds:` and restart. A comment at the end of a line does no harm.
:::

**When a switch fails**

- When a player sees `Your inventory could not be switched. You kept your items. Return to your original world or contact an administrator.`, they still have the items they carried. Ask the player to return to the previous world, then look for the reason in the console.
- For a slow database, raise `mysql.socketTimeout` in `plugins/UltiTools/config.yml` (milliseconds, 30 seconds by default, `0` means no limit) and restart.
- With SQLite, a power cut or system crash can lose the last few saves. To write every save to disk at once, set `sqlite.synchronous` in the same file to `FULL` and restart.

**Switching a `separate_*` option off and on again**

Before the change, stop the server and back up the database, the main world folder and `worlds.yml`. While the option is off, its contents stay with the player and are not switched between worlds. After it is on again, players first keep what they carry; at the next group change it is saved to the group it belonged to before. If that group can no longer be entered (its world was removed or the groups were changed), the contents are saved as a recovery copy.

**Using a recovery copy**

Recovery copies are stored in the table `ulti_world_inventory` under a key of the form `recovery/<UUID>`. The player and the console receive a message with this key. Before returning anything:

1. Stop the server and back up the database.
2. Find all rows of that player in this table, for every group and every other recovery copy.
3. Compare them with the recovery copy one by one and return only items that no other row contains, because the same item may also be stored in another row.

### Tutorial 5: Using Post-Teleport Commands

These commands run as the server console. Use a test world. Add a speed effect for arriving players and check the list.

```text
/world postcmd myworld add effect give {player} speed 600 1
/world postcmd myworld list
```

![The post-teleport list contains one speed command](/images/modules/ultiworlds-post-en.webp "Check the player placeholder and duration.")

You can also use `/world postcmd myworld add gamemode survival {player}` to switch players to Survival. Save the list before using `/world postcmd myworld clear`. It removes **every** arrival command for this world.

Supported placeholders:
- `{player}` -- player name
- `{world}` -- target world name

They run only for teleports made with `/world tp` or a click in the world list, not when a player enters the world through a portal, another plugin or a vanilla command.

::: danger Never use `world delete` as a post-teleport command
Post-teleport commands run as the server console. Two teleports within 30 seconds are the same as confirming the removal in the console, and the teleporting players are not told. Give the `ultiworlds.admin.settings` permission, which allows adding post-teleport commands, only to trusted admins.
:::

### Tutorial 6: Managing World Access

Use `/world block myworld` to close the world and move players out. Reopen it with `/world unblock myworld`.

![Chat confirms myworld was blocked and then unblocked](/images/modules/ultiworlds-access-en.webp "Other entry restrictions still apply after unblocking.")

Use `/world set myworld locked true` to lock a world. `/world set myworld hidden true` just hides it from the list. Anyone who knows its name can still try to teleport. Change `true` to `false` to undo either setting.

- Only `/world block` moves out players who are already inside. `/world set … blocked true` and `locked true` only stop later entries.
- `/world block`, `/world unload` and `/world delete` move players out whether or not they have the permission for the default world, and also when the default world is blocked or locked. For the place where they arrive, see [Where players arrive](#arrival).
- If some players could not be moved, for example because another plugin cancelled the teleport, the admin sees "… player(s) could not be moved to the default world and are still in world …." Unloading or removing the world then fails and the world stays loaded; a block by `/world block` still applies.
- To keep players out of a world, use lock, block or `permission_per_world`. `tp_to_world.enabled: false` only switches the `/world tp` command off; players can still teleport by clicking a world in the list.
- With `permission_per_world: true` players who go to the default world on their own need its permission as well. Grant it to players, otherwise they cannot return there:

  ```
  /lp group default permission set ultiworlds.world.world true
  ```

### Removing a World

For a temporary closure, notify players and run `/world unload myworld`. Reopen it with `/world load myworld`. Both settings and terrain are preserved.

![myworld unloaded and loaded again](/images/modules/ultiworlds-reload-en.webp "Use unload for temporary closures.")

`/world delete` saves and unloads the world, takes it off `load_worlds_on_start` and deletes its UltiWorlds settings. The save stays on disk, and the success message names the directory. The default world and worlds in `protected_worlds` are refused, ignoring case.

::: warning 2.0.0 deletes the save
If you still run 2.0.0, this command permanently deletes the save. Check the installed version and make a backup before confirming.
:::

**In game**, run `/world delete myworld`, check the name and choose **Remove world** on the panel (**Remove myworld** in the plain dialog) within 30 seconds. Cancelling or closing the dialog leaves the world in place.

![Confirmation to remove myworld, with Cancel on the left](/images/modules/ultiworlds-remove-en.webp "Check the name. Cancel if unsure.")

**In the server console**: run `world delete myworld`, then run exactly the same command again (including case) within 30 seconds.

RCON, command blocks and UltiCloud cannot remove a world and get `Only a player or the server console can delete a world.` In UltiCloud this reply appears in `data.output`. Use the command in the game or the server console instead. Scheduled tasks, menus, kits and other commands that run as the console share one confirmation with it, so do not put `world delete` into them.

During the 30 seconds of a pending confirmation, do not replace the world with another one of the same name by hand or with another plugin, because the confirmation would apply to the new world.

**Bringing a removed world back**: run `/world load myworld`. Terrain and builds are still there, but the earlier settings and protection are not restored and the world is not added to `load_worlds_on_start`; set these again.

**Deleting the save for good**: stop the server, check the directory from the success message and your backup, then delete the directory by hand.

### Loading Existing Maps

You can import a downloaded map or an old 6.x save as a world. Try it on a copy of the server first, then on the live server.

1. Stop the server and back up the whole server directory.
2. Put the map folder next to the main world folder (on the same level as `world`). The folder name becomes the world name and may contain only letters, digits, underscores and hyphens.
3. Make sure the folder meets all conditions:
   - It has `level.dat` and a valid `uid.dat` (exactly 16 bytes).
   - It has **exactly one** top-level directory named `region`, `DIM-1` or `DIM1` for the overworld, Nether or End respectively. Each of the latter two must contain a `region` directory. Even an empty extra dimension directory causes rejection.
   - No world under the main world's `dimensions/` has that name. No sibling folder differs only in capitalization.
   - It contains no symbolic links.
4. Start the server. For a folder named `harbor`, run `/world load harbor`, or add the name to `load_worlds_on_start` in advance.

5. Enter the world and check the terrain, then add the name to `load_worlds_on_start`.

![Chat confirms harbor has loaded](/images/modules/ultiworlds-import-en.webp "Visit the map and check a familiar landmark.")

Paper moves the folder to `<main world>/dimensions/minecraft/<name>` and nothing stays in the old place, which is why the backup in step 1 matters.

A map that does not meet the conditions is refused, not loaded with a default environment, and the console gives the reason. A single-player save usually keeps all three dimensions in one folder; move the dimensions you do not need out of it in the copy first. Move them, do not delete them, because they may hold player builds.

`/world create` cannot import a map.

## Commands

Command alias: `/worlds` (e.g., `/worlds list` is equivalent to `/world list`).

### Basic Commands

These commands all need `ultiworlds.use`.

| Command | Description | Executor |
|---------|-------------|----------|
| `/world` | Open world list GUI | Player only |
| `/world list` | List worlds with player counts, except hidden worlds | Player only |
| `/world tp <world>` | Teleport to a world (see [Teleport cooldown](#teleport-cooldown) and [Where players arrive](#arrival)) | Player only |
| `/world info [world]` | View detailed info about your current world or the named one, including difficulty and all switches | Player only |
| `/world help` | Show help; console lists deletion only | Player / server console |

### Creation and Management Commands

Non-operator staff need `ultiworlds.use` and the permission listed for each action. `ultiworlds.admin` alone only changes the help listing.

| Command | Description | Permission | Executor |
|---------|-------------|------------|----------|
| `/world wizard` | Start interactive world creation wizard | `ultiworlds.admin.create` | Player only |
| `/world create <name>` | Create a NORMAL world, or reopen a verified save with the same name and environment | `ultiworlds.admin.create` | Player only |
| `/world create <name> <type>` | Create a world in the chosen environment (NORMAL / NETHER / THE_END), or reopen a verified save with the same name and environment | `ultiworlds.admin.create` | Player only |
| `/world load <name>` | Load a world that is not loaded, including a save kept after removal and an [existing map](#loading-existing-maps) | `ultiworlds.admin.load` | Player only |
| `/world unload <name>` | Save and unload a world (players are moved to the default world). Only the default world is refused; other worlds in `protected_worlds` can be unloaded by hand | `ultiworlds.admin.unload` | Player only |
| `/world delete <name>` | After confirmation, remove the world from management and keep the save on disk, see [Removing a world](#removing-a-world) | `ultiworlds.admin.delete` | Player / server console; not RCON |
| `/world setspawn` | Set where teleports to the current world arrive: your position and view direction | `ultiworlds.admin.setspawn` | Player only |

World names have at most 32 characters and may contain only letters, digits, underscores and hyphens. When an existing save is reopened, its seed and world type do not change, and the command says so.

### Settings Commands

These commands can only be run by players in the game and all need `ultiworlds.admin.settings`.

| Command | Description |
|---------|-------------|
| `/world set <world> pvp <true/false>` | Toggle PVP |
| `/world set <world> monsters <true/false>` | Toggle monster spawning. Monsters from commands, plugins and spawn eggs are not affected |
| `/world set <world> animals <true/false>` | Toggle animal spawning. Animals from commands, plugins, spawn eggs and buckets are not affected |
| `/world set <world> weather <true/false>` | `false` stops new rain and thunder; rain that is already falling continues |
| `/world set <world> hidden <true/false>` | Hide world from list |
| `/world set <world> locked <true/false>` | Lock the world: players without `ultiworlds.bypass.locked` cannot enter; players already inside stay |
| `/world set <world> blocked <true/false>` | Block world entry; players already inside stay, use `/world block` to move them out |
| `/world set <world> displayname <name>` | Set display name; `name` also works |
| `/world set <world> description <text>` | Set description text (one line); `desc` also works |
| `/world set <world> icon <material>` | Set GUI icon; it must be the name of an item |
| `/world set <world> difficulty <level>` | Set difficulty (PEACEFUL / EASY / NORMAL / HARD) |
| `/world set <world> autoUnload <true/false>` | Whether this world may be unloaded automatically while empty, `true` by default |
| `/world set <world> protectBreak <true/false>` | Prevent block breaking, filling buckets, damaging decorations or vehicles, and attacking non-hostile mobs |
| `/world set <world> protectPlace <true/false>` | Prevent placing blocks (even against chests), planting seeds, laying redstone dust or string, placing decorations, vehicles or end crystals and emptying buckets |
| `/world set <world> protectInteract <true/false>` | Prevent opening chests or doors, triggering pressure plates, trampling farmland, tilling soil, using bone meal or flint and steel, inserting or rotating items in frames and changing armor stand equipment |
| `/world set <world> protectExplosion <true/false>` | Whether explosions are kept from breaking blocks, including creepers, TNT, beds and respawn anchors. Damage to players does not change |

From 5.3.0 on, only `protectBreak` controls mining and only `protectPlace` controls block placement. You can [allow both while keeping chests closed](#tutorial-3-setting-up-world-protection) with `protectInteract` enabled.

Which mobs `monsters` and `animals` cover:

- `monsters` covers all monsters, including hoglins. In a world with an ender dragon fight, the dragon still spawns normally.
- `animals` also covers bats and water creatures such as fish and squid.
- When set to `false`, the mobs it covers do not appear from spawners, breeding or thrown eggs either.

Switches also accept `on` / `off` and `1` / `0`. Put names and descriptions with spaces in double quotes; post-teleport commands need no quotes.

### Difficulty Command

This command can only be run by players in the game and needs `ultiworlds.admin.settings`.

| Command | Description |
|---------|-------------|
| `/world difficulty <world> <level>` | Directly set world difficulty |

Difficulty options: `PEACEFUL`, `EASY`, `NORMAL`, `HARD`.

### Protection Commands

These commands can only be run by players in the game and all need `ultiworlds.admin.protect`.

| Command | Description |
|---------|-------------|
| `/world protect <world>` | Enable [all four protections](#tutorial-3-setting-up-world-protection) |
| `/world unprotect <world>` | Disable all protection |

### Access Control Commands

These commands can only be run by players in the game and all need `ultiworlds.admin.block`.

| Command | Description |
|---------|-------------|
| `/world block <world>` | Block all players from entering (players in the world are moved to the default world) |
| `/world unblock <world>` | Allow players to enter the world |

### Post-Teleport Commands

These commands can only be run by players in the game and all need `ultiworlds.admin.settings`.

| Command | Description |
|---------|-------------|
| `/world postcmd <world> add <command>` | Add a command to execute after teleporting |
| `/world postcmd <world> list` | View configured post-teleport commands |
| `/world postcmd <world> clear` | Clear all post-teleport commands |

Post-teleport commands support `{player}` and `{world}` placeholders and run as console. They run only for teleports made with `/world tp` or a click in the world list.

## Configuration

All configuration files are located in `plugins/UltiTools/pluginConfig/UltiWorlds/`.

### Main Config: config/worlds.yml

Check the name of your default world first. These are the default teleport settings. The table below covers the remaining options.

```yaml
tp_to_world:
  enabled: true
  permission_per_world: false
  cooldown: 10
  show_description: true
```

::: danger These values stop the module from starting
With any of the following at startup, the whole module is not loaded and the console names the setting:

- `default_world` is an empty string `""`
- `auto_unload.check_interval` is outside 1–107374182
- `auto_unload.unload_after` is outside 60–86400
- `tp_to_world.cooldown` is outside 0–300

Fix the file and restart. If you introduce the mistake while the server is running and reload: with a wrong `auto_unload.check_interval` only the check interval keeps its old value, the other changes take effect and the reload is reported as partial; with any of the other three, none of the changes take effect and the old values stay in use. Fix it and reload again.
:::

#### Configuration reference (defaults for this language)

| Key | Type | Default | Description / range |
|---|---|---|---|
| `default_world` | text | `"world"` | Default world name, must not be empty. If the world is not found, the console warns and the server's first world is used |
| `protected_worlds` | list | `["world", "world_nether", "world_the_end"]` | Worlds that are not unloaded automatically and cannot be removed with `/world delete`; `/world unload` by hand still works |
| `load_worlds_on_start` | list | `[]` | Worlds to auto-load on server start; add new worlds yourself |
| `auto_unload.enabled` | boolean | `false` | Enable auto-unloading of empty worlds; applies to all worlds except the default world and `protected_worlds` |
| `auto_unload.check_interval` | number | `60` | Check interval (seconds, 1-107374182; at least 10 recommended) |
| `auto_unload.unload_after` | number | `300` | Unload after being empty for (seconds, 60-86400) |

**Teleportation**

| Key | Type | Default | Description / range |
|---|---|---|---|
| `tp_to_world.enabled` | boolean | `true` | Whether `/world tp` may be used; clicks in the world list are not affected |
| `tp_to_world.permission_per_world` | boolean | `false` | Require permission for each world |
| `tp_to_world.cooldown` | number | `10` | Teleport cooldown (seconds, 0-300), covers both the command and the world list |
| `tp_to_world.show_description` | boolean | `true` | Show world description on teleport |
| `world_spawn.use_spawn_location` | boolean | `true` | `true` uses the exact position saved by `/world setspawn`, `false` uses the world's own spawn. See [Where players arrive](#arrival) |

**Inventory isolation**

| Key | Type | Default | Description / range |
|---|---|---|---|
| `world_isolation.enabled` | boolean | `false` | Enable inventory isolation (off by default) |
| `world_isolation.separate_inventory` | boolean | `true` | Isolate inventories |
| `world_isolation.separate_ender_chest` | boolean | `true` | Isolate ender chests |
| `world_isolation.separate_experience` | boolean | `false` | Isolate XP levels |
| `world_isolation.separate_health` | boolean | `false` | Isolate health |
| `world_isolation.separate_hunger` | boolean | `false` | Isolate hunger |
| `world_isolation.separate_effects` | boolean | `false` | Isolate potion effects |
| `world_isolation.shared_world_ids_migrated` | boolean | `false` | Set to `true` by the module after the group IDs are assigned; do not change |
| `world_isolation.shared_worlds` | list of strings | `["world,world_nether,world_the_end"]` | Each string is one group; for the format see [Tutorial 4](#tutorial-4-configuring-inventory-isolation) |

Run `/ul reload UltiWorlds` after a change. `enabled` and `shared_worlds` under `world_isolation` are read only at startup and need a restart.

#### Teleport cooldown

Two cooldowns apply at the same time:

- The `/world tp` command has a fixed 5 seconds that cannot be changed.
- `tp_to_world.cooldown`, 10 seconds by default, covers both the command and clicks in the world list. With `0`, the command still has its fixed 5 seconds.

From 5.2.0 on, when `tp_to_world.cooldown` blocks a teleport, the remaining time rounds up to at least one second.

If another plugin cancels a teleport, the player sees "You could not be teleported to world …." The cooldown of `tp_to_world.cooldown` does not start then, and the post-teleport commands do not run. The fixed 5 seconds of `/world tp` still apply.

#### Where players arrive {#arrival}

For `/world tp` and a click in the world list, the place is chosen like this:

- A spawn was saved with `/world setspawn` and `use_spawn_location` is `true`: players go straight to the saved position and view direction. It is not checked for safety.
- Otherwise: players go to the world's own spawn point. In creative or spectator mode they go straight there without a check. If it does not hurt, it is used unchanged. If a player in survival or adventure mode would be hurt there (for example by lava, fire, being stuck in solid blocks, a fall that causes damage, or the void), the player arrives at the nearest safe place instead: at most 16 blocks to the side, at any height.

This is common in Nether worlds. The creation wizard treats the spawn point of the new world in the same way when it sends the player there.

**Without a safe place, there is no teleport.** The player sees "World … has no safe place to arrive near its spawn point, so you were not teleported. An administrator can enter it in creative or spectator mode and run /world setspawn." The cooldown of `tp_to_world.cooldown` does not start, and the post-teleport commands do not run. When this happens in the creation wizard, the world has been created and the player just stays where they are.

To fix it, an admin switches to creative or spectator mode, enters the world with `/world tp`, goes to a suitable place and runs `/world setspawn`.

When `/world block`, `/world unload` and `/world delete` move players to the default world, its own spawn point is treated in the same way; the exact position and view direction saved by `/world setspawn` are not used. These players have to leave, so **without a safe place they are still sent to the spawn point of the default world** and may be hurt. Make sure that the spawn point of the default world is safe.

::: warning Known limitations
- The safe place may be in a small closed cave. The module picks the nearest safe place and does not check for a way out, so the player may have to dig or teleport again. An admin can choose a better place with `/world setspawn`.
- When a safe place has to be found and the chunks around it have never been generated, the teleport causes a slightly longer lag spike.
:::

#### Unloading empty worlds

With `auto_unload.enabled` set to `true`, **every** world except the default world and those in `protected_worlds` can be unloaded automatically, because `autoUnload` of each world is `true` by default.

- After a world has been empty for `unload_after` seconds, it is saved and unloaded at the next check. Any visit restarts the count.
- Players cannot enter an unloaded world until an admin runs `/world load <world>`.
- To keep a world loaded at all times:

  ```
  /world set lobby autoUnload false
  ```

#### Custom messages

The title of the world list and all messages can be changed. Put the keys you change into `plugins/UltiTools/pluginConfig/UltiWorlds/messages/en.yml` (`zh.yml` for Chinese) in MiniMessage format, then run `/ul reload UltiWorlds`. The steps are in [Custom language](/en/guide/essentials/language); for the old 6.x key names see the [UltiWorlds key table](https://github.com/UltiKits/UltiWorlds/blob/master/docs/migration-6x-to-7x.md).

Leftover `gui_title`, `messages.world_teleport`, `messages.world_not_found`, `messages.no_permission`, `messages.world_created`, `messages.world_deleted`, `unload_empty_worlds` and `unload_delay` entries in the configuration file do nothing, warn at every startup and reload, and can be deleted.

## Permissions

These permission nodes have no declared default grant and are operators-only by default; grant them explicitly to players. For the basic features below, grant `ultiworlds.use` as needed. For example, with LuckPerms:

```text
/lp group default permission set ultiworlds.use true
```

| Permission | Description | Default |
|------------|-------------|---------|
| `ultiworlds.use` | Basic usage (open GUI, teleport, view info) | OP (grant explicitly to players) |
| `ultiworlds.admin` | Controls which admin commands the help lists; grant each `ultiworlds.admin.*` node separately (a wildcard provided by your permission plugin also works) | OP |
| `ultiworlds.admin.create` | Create worlds | OP |
| `ultiworlds.admin.delete` | Remove worlds from management | OP |
| `ultiworlds.admin.load` | Load worlds | OP |
| `ultiworlds.admin.unload` | Unload worlds | OP |
| `ultiworlds.admin.setspawn` | Set world spawn | OP |
| `ultiworlds.admin.settings` | Modify world settings | OP |
| `ultiworlds.admin.protect` | Manage world protection | OP |
| `ultiworlds.admin.block` | Manage world access control | OP |
| `ultiworlds.bypass.locked` | Bypass world lock restriction | OP |
| `ultiworlds.bypass.blocked` | Bypass world block restriction | OP |
| `ultiworlds.bypass.protection` | Bypass world protection | OP |
| `ultiworlds.world.*` | Access all worlds (when `permission_per_world` is enabled) | OP |
| `ultiworlds.world.<worldname>` | Access a specific world (when `permission_per_world` is enabled), needed for the default world as well | OP |

## FAQ

**Q: What if the plugin doesn't work after installation?**

A: Check the following: (1) UltiTools-API version is 7.15.0 or later; (2) The JAR is in `plugins/UltiTools/plugins/`, not in `plugins/`; (3) You fully restarted the server. Check the console for the `UltiWorlds has been enabled!` message (`UltiWorlds 已启用！` when the console language is Chinese). If the console reports an invalid configuration value, see [Configuration](#configuration).

**Q: Config changes not taking effect?**

A: After editing `config/worlds.yml`, run `/ul reload UltiWorlds` to hot-reload most settings, and check whether the console reports an invalid value. `world_isolation.enabled` and `shared_worlds` require a full server restart to take effect.

**Q: How to set up permissions?**

A: Use the standard Bukkit permission system; we recommend LuckPerms. The basic permission `ultiworlds.use` should be given to all players. Admin commands require OP by default. To control per-world access, set `tp_to_world.permission_per_world: true` in the config, then assign `ultiworlds.world.<worldname>` to the appropriate groups. Assign the default world too, for example `ultiworlds.world.world`.

**Q: The world I created is gone after a restart?**

A: The world is still on disk, it is just not loaded. Run `/world load <name>` to open it and add the name to `load_worlds_on_start`.

**Q: What happens to the save after removing a world?**

A: The save stays on disk, and `/world load <name>` opens it again. The steps are in [Removing a world](#removing-a-world).

**Q: What happens to existing items when inventory isolation is enabled?**

A: When inventory isolation is first enabled, the items a player carries belong to the group of the world they are in. On the first visit to another group, the inventory is empty. Enable it while no players are online, and make a backup first. The steps are in [Tutorial 4](#tutorial-4-configuring-inventory-isolation).

**Q: What if the wizard times out?**

A: Each wizard step has a 60-second input limit. On timeout, the creation process is cancelled automatically with no side effects. You can start a new wizard at any time with `/world wizard`.

**Q: What format does the world description support?**

A: World descriptions support color codes (using `&` prefix, e.g., `&a` for green) and two placeholders: `{player}` for the player name and `{world}` for the display name of the world. Other placeholders are not supported. A command can currently set only one line; `\n` does not start a new line.

**Q: When are settings synchronized between servers that share one database?**

A: A setting changed on another server takes effect here when this server next changes any setting of that world, or after a restart. The world's own PvP rule follows when a player enters the world (a rule that was turned off with `/gamerule` or another plugin does not turn on by itself; see [How the PVP setting works](#pvp-rule)), and the difficulty after a restart. If the console says that world settings could not be updated, the change is held only in this server's memory; run the command again. Use MySQL when several servers share settings, and do not let them write to one SQLite file.

Do not edit the database by hand while the server is running.

## Upgrading

::: danger Check worlds with interaction protection before upgrading
In worlds with `protectInteract` on, upgrading to 5.3.0 **allows mining if `protectBreak` is off, placement if `protectPlace` is off, and both if both are off**. To prevent this, set both `protectBreak` and `protectPlace` to `true` before upgrading. Worlds with all protections still enabled by `/world protect` are unaffected.
:::

From 5.2.0, follow the steps below for your inventory settings. Stop the server, back up configuration and data, replace the module with `UltiWorlds-5.3.0.jar` and restart. For older versions, read the [5.2.0 upgrade notes](https://github.com/UltiKits/UltiWorlds/blob/v5.2.0/CHANGELOG.md#520---2027-01-02) first. If you edited the protection messages, check them against [Tutorial 3](#tutorial-3-setting-up-world-protection).

Dialogs no longer use `worlds.gui.click_to_tp`, `worlds.gui.first` or `worlds.gui.last`. See the [translation changes](https://github.com/UltiKits/UltiWorlds/blob/v5.0.0/CHANGELOG.md#500---2026-12-31).

### Without inventory isolation

1. Stop the server and make a complete backup with [the steps in the upgrade guide](/en/guide/upgrade#backup).
2. Remove the old UltiTools and UltiWorlds JARs, install the new ones and start the server. UltiTools 7.x refuses module JARs of version 2.0.0 and earlier.
3. When you come from UltiTools 6.x, custom texts in the old `lang/` files are no longer read. Enter them again as described in [Custom messages](#custom-messages). For old world saves see [Loading existing maps](#loading-existing-maps).
4. When you come from 4.0.0 or earlier, read [A spawn saved at X = 0](#spawn-x0). If you customized `worlds.wizard.error` in `messages/`, remove `<error>` from it, or players see it as plain text. The reason for a failed creation is in the console.
5. When you come from 4.0.2 or earlier and a world's own spawn point would hurt players, they arrive in a different place than before; see [Where players arrive](#arrival).
6. When you come from 4.0.3 or earlier and several servers share one database, read the last item of [How the PVP setting works](#pvp-rule).

Existing configuration values and comments you wrote yourself are not replaced.

### With inventory isolation enabled

1. Stop **all** servers that share the database.
2. Make a complete backup with [the steps in the upgrade guide](/en/guide/upgrade#backup). Three things in it must come from the same stop: the database, the main world folder (for example `world`; it contains the player data) and the folder `plugins/UltiTools/pluginConfig/UltiWorlds/` of every server (it includes `config/worlds.yml`). Check `world/players/data` and the older `world/playerdata`. If both folders exist, back up both.
3. When you come from 3.0.0 or earlier, check `shared_worlds` in `worlds.yml`. Do not reorder the groups and do not add IDs yourself: the first start assigns the IDs in the current order. If there is a comment on its own line between two entries, move it above `shared_worlds:` first.
4. When you come from 3.0.0 or earlier, or did so before and some players have not joined since, follow [Before players from the old version join](#first-join) below. Its settings must be in place **before you start the servers**.
5. On all servers, remove the old UltiTools and UltiWorlds JARs, then install the new ones. Start them, but keep players out for now, for example with the whitelist.
6. After the start, open `worlds.yml`, make sure every group begins with an ID such as `group_0=`, and check the console for errors. Let players in only after all servers are updated and checked.
7. When you come from 4.0.2 or earlier, also read steps 4 and 5 of [Without inventory isolation](#without-inventory-isolation) above; when you come from 4.0.3 or earlier, read step 6.
8. When you come from 4.0.3 or earlier and `separate_health` is on, read [Maximum health that is too high](#max-health).

An example before and after the conversion:

```yaml
# 3.0.0 and earlier
shared_worlds:
  - "world,world_nether,world_the_end"
  - "creative_world"
```

```yaml
# After the first start of 4.0.0
shared_world_ids_migrated: true
shared_worlds:
  - "group_0=world,world_nether,world_the_end"
  - "group_1=creative_world"
```

::: danger Going back to an old version means restoring all three backups
Once 4.0.0 or later has started, putting the old JAR back is not enough: the old version does not understand the new group format and leaves the first world of each group out of the group, and it cannot switch inventories saved with `separate_effects` on. The database, the player data and `worlds.yml` must be restored together from the same backup. For the steps, see [Restoring everything](/en/guide/upgrade#restore-all) in the upgrade guide; changes made since the backup are lost. Restore the player data with the whole main world folder, because the server does not read a `playerdata` folder that was put back on its own. Item data written on UltiTools 7.x also cannot be read on 6.x.
:::

#### Before players from the old version join {#first-join}

3.0.0 and earlier did not record which group a player's inventory belongs to. The world in which a player logged out must therefore be loaded when that player first joins with the new version. Otherwise the inventory saved for the main world's group may be replaced later. Worlds in the same group as the main world are not affected.

1. Before the first start of the new version, make the backup described above.
2. Still before that start, list every world in which players may have logged out in `load_worlds_on_start` of `worlds.yml`. Worlds that another plugin loads before players join need no entry.
3. Set `auto_unload.enabled` to `false` as well, or empty worlds are unloaded again.
4. After the start, keep players out (for example with the whitelist) until you have checked that the console shows no warning that an entry of `load_worlds_on_start` could not be loaded.
5. Keep these settings until every player from before the update has joined once with the new version, not only for the first start.

#### Maximum health that is too high {#max-health}

With `separate_health` on, 4.0.3 and earlier could leave a maximum health that is too high. It does not go back by itself after the update. While the player is online, `/attribute <player> minecraft:max_health base get` shows the current base value. To set it back, have that player enter one world of each affected group, and run this once in each:

```
/attribute <player> minecraft:max_health base set 20
```

20 is the vanilla default; use your server's value if it differs. Each group keeps its own value.

### A spawn saved at X = 0 {#spawn-x0}

::: warning From 4.0.0 or earlier, this spawn takes effect at once
If you ever saved a spawn with `/world setspawn` at exactly X = 0, it never worked: teleports used the world's own spawn point. After the update it takes effect without setting it again. `/world tp` and the world list take players to the position and view direction that were saved.

After the update, check with `/world tp` where players arrive in each world. To use another place, run `/world setspawn` there again. With `world_spawn.use_spawn_location` set to `false`, nothing changes.
:::

## Changelog

The full history is on the [UltiWorlds releases page](https://github.com/UltiKits/UltiWorlds/releases).

### v5.3.0 (2027-01-02)

Break, placement and interaction protection now work independently. If you use interaction protection, read the [upgrade warning](#upgrading) first. Requires UltiTools-API 7.15.0 or later. [Release notes for 5.3.0](https://github.com/UltiKits/UltiWorlds/releases/tag/v5.3.0).

### v5.2.0 (2027-01-02)

World protection now covers buckets, decorations, vehicles and non-hostile mobs. The teleport cooldown message shows at least one second. Requires UltiTools-API 7.15.0 or later. [Release notes for 5.2.0](https://github.com/UltiKits/UltiWorlds/releases/tag/v5.2.0).

### v5.1.0 (2027-01-01)

Hover over a blocked world in `/world` to see “⛔ Blocked” in brighter red by default, with or without the resource pack. Custom text and colors stay unchanged. Requires UltiTools-API 7.15.0 or later. [Full release notes](https://github.com/UltiKits/UltiWorlds/blob/v5.1.0/CHANGELOG.md#510---2027-01-01).

### v5.0.0 (2026-12-31)

Requires UltiTools-API 7.15.0 or later. The world dialog lists up to eight worlds per page. Select one to request a teleport. [Full release notes](https://github.com/UltiKits/UltiWorlds/blob/v5.0.0/CHANGELOG.md#500---2026-12-31).

### v4.0.4 (2026-12-26)

Requires UltiTools 7.8.0 or later. When updating from 4.0.1, 4.0.2 or 4.0.3, replace the JAR and restart; if several servers share one database or inventory isolation is on, read [Upgrading](#upgrading) first. From an earlier version, also see [Upgrading](#upgrading). For the full notes, see the [release page](https://github.com/UltiKits/UltiWorlds/releases/tag/v4.0.4).

#### Fixed

- PvP that was turned off with `/gamerule` or by another plugin now stays off when players enter the world. `/world set <world> pvp <true/false>` still changes the rule at once.
- `/world info` and the world list now show PVP as "Enabled" only when both the setting and the world's own rule are on. See [How the PVP setting works](#pvp-rule).
- With `world_isolation.separate_health` on (it is off by default), each group now stores and restores the base value of maximum health. Bonuses from potions, equipment and other plugins are counted on top of it, and current health above the base value is kept.

### v4.0.3 (2026-12-25)

Requires UltiTools 7.8.0 or later. When updating from 4.0.1 or 4.0.2, replace the JAR and restart; no configuration or data has to be changed. From an earlier version, see [Upgrading](#upgrading). For the full notes, see the [release page](https://github.com/UltiKits/UltiWorlds/releases/tag/v4.0.3).

#### Fixed

- When a world's own spawn point would hurt (lava, fire, inside solid blocks, high above the ground and so on), players in survival or adventure mode now arrive at the nearest safe place within 16 blocks to the side instead of being sent there and hurt. This covers `/world tp`, the world list, the creation wizard, and players moved to the default world by `/world block`, `/world unload` and `/world delete`.
- Without a safe place nearby, the player is not teleported and is told that an administrator can set a spawn with `/world setspawn`; the cooldown of `tp_to_world.cooldown` does not start and the post-teleport commands do not run. Players who have to leave a world that is being blocked, unloaded or removed are still sent to the spawn point of the default world.
- Nothing changes for a spawn point that does not hurt, for a spawn saved with `/world setspawn`, and for players in creative or spectator mode.

The rules and the known limitations are under [Where players arrive](#arrival).

### v4.0.2 (2026-12-25)

Requires UltiTools 7.8.0 or later. When updating from 4.0.1, replace the JAR and restart. For the full notes, see the [release page](https://github.com/UltiKits/UltiWorlds/releases/tag/v4.0.2).

#### Fixed

- When players could not be moved out, `/world unload` and `/world delete` now say how many are still in the world after they fail. `/world block` gives the same number, and the world is blocked all the same. Players who are still inside are no longer told that they were moved.
- With `tp_to_world.permission_per_world` on (it is off by default), these three commands can now move out players who have no permission for the default world. Players who go to the default world on their own still need its permission.
- These three commands can now also move players to a default world that is itself blocked or locked.

### v4.0.1 (2026-12-25)

Requires UltiTools 7.8.0 or later. For the upgrade steps, see [Upgrading](#upgrading); for the full notes, see the [release page](https://github.com/UltiKits/UltiWorlds/releases/tag/v4.0.1).

#### Changed

- A spawn that was saved with `/world setspawn` at X = 0 and always ignored takes effect after the update; see [the note](#spawn-x0).
- The message `worlds.wizard.error` no longer has the `<error>` argument. If you customized this message, remove `<error>` from it.
- With inventory isolation on, players now see a message when they enter a world whose inventory switching is disabled.
- The comments of `tp_to_world.enabled` and `world_spawn.use_spawn_location` in `config/worlds.yml` now describe what the options do. They are updated at the next start; comments you wrote yourself stay.

#### Fixed

- A teleport that another plugin cancels is no longer reported as a success. The cooldown of `tp_to_world.cooldown` does not start and the post-teleport commands do not run.
- Explosion protection now also covers beds and respawn anchors.
- Admin commands refused for lack of permission now say so and name the missing permission.
- When `/world create` or the creation wizard fails, the console logs the reason.
- Color codes in the display name of a world are now shown as colors in chat too.
- The console error for a `shared_worlds` entry without a valid ID now also explains what to write for a new group.
- The seed prompt of the creation wizard no longer suggests an empty answer.

### v4.0.0 (2026-12-23)

The upgrade steps are under "Upgrading" above. With inventory isolation enabled, stop the servers and make the three backups first.

#### Changed

- Requires UltiTools 7.8.0 or later; an older framework refuses to load it.
- Inventory groups now carry an ID, for example `group_0=world,world_nether`. The first start with isolation on converts them automatically. Reordering the groups afterwards no longer gives players the inventory of another group.
- A world whose name looks like a group ID (such as `group_0`) now has its own inventory, which starts empty.
- The monster and animal switches now cover all matching mobs, for example husks, cave spiders, donkeys and mooshrooms. Mobs from commands, plugins, spawn eggs and buckets are not affected.
- With a comment on its own line between list entries, the first start with isolation on cannot convert the groups, and `/world delete` may not be able to remove the entry from `load_worlds_on_start`. Move the comment above the list key and restart.
- SQLite no longer writes every save to disk at once by default, so a power cut can lose the last few saves; `sqlite.synchronous: FULL` restores the old behavior. MySQL reads time out after 30 seconds by default, adjustable with `mysql.socketTimeout`.

#### Fixed

- When an inventory cannot be saved or loaded during a world change, the player keeps the items they carry and is told.
- The default world is no longer unloaded automatically. An empty world is unloaded at the first check after `unload_after`, and any visit restarts the count. Switching `auto_unload.enabled` off for a full check interval and on again restarts the count too.
- New Nether and End worlds have their own icons in the world list; worlds already recorded keep theirs.
- After a `separate_*` option is switched on again, what players carry is saved to the group it belonged to; if that group cannot be entered, it becomes a recovery copy and its key is given.
- With `separate_effects` on, potion effects keep their icon setting after a group change.

### v3.0.0 (2026-12-06)

#### Changed

- Requires UltiTools 7.1.0 or later, Paper 26.3 and Java 25.
- `/world delete` now saves the world and removes it from management instead of deleting the save. `/world load` can open it again later.
- When `/world create` finds a verified save of the same name, it reopens it and says that the seed and world type had no effect.
- `/world load` and `load_worlds_on_start` can import 6.x saves that meet the conditions under "Loading Existing Maps" above.
- `lang/` files are no longer read. Custom texts go into `messages/<locale>.yml`.
- Player-only subcommands such as `world list` from the console reply with unknown command and the help available to the console.
- In the world list and the confirmation window, another click on the same icon within 250 milliseconds is ignored.
- Item data written on 7.x cannot be read on 6.x; back up isolated inventories before upgrading.

### v2.0.0 (2026-10-21)

#### Added

- On startup, and again on every `/ul reload`, this module now checks your own `config/worlds.yml`
  for the eight keys this version no longer reads (the entries under Removed) and logs one warning per
  leftover, naming the module, the file and the key, and saying where the text comes from. Deleting
  a key from the module stops a *fresh* file being written with it but does nothing to the file you
  already have, so without this warning an edited value would go on meaning nothing, silently. Delete
  the keys from the file to silence it (part of UltiKits/UltiWorlds#38).

#### Changed

- **Requires UltiTools 6.3.0.** `plugin.yml` raises `api-version` from `620` in released 1.0.0 to `630`.
  UltiTools 6.2.x refuses to load this module because of that `api-version`.

- The empty-world check now runs on the framework's own config-bound scheduling, bound to
  `auto_unload.check_interval` (UltiTools 6.3.0, UltiKits/UltiTools-Reborn#531), instead of a one-second tick
  inside this module. The first check comes one interval after the module loads. `/ul reload` applies a changed
  value keeping the check's place in its cycle; a value outside 1 to 107374182 seconds refuses the module at
  start, and at `/ul reload` is not applied: the running interval is kept, a warning names the key, and the
  reload is reported as partial. **The minimum drops from 10 seconds to 1 second**; at least 10 seconds is
  recommended. Your `config/worlds.yml` is not rewritten; only a newly written file, or a key the framework newly inserts,
  carries the new comment.

- `plugin.yml` now declares `identify-string: ultiworlds`, the identifier the UltiKits catalogue lists this
  module under. With it the framework's update check at start and `/upm update` include this module; without
  it they skipped it. A module jar published before this change carries no identifier and cannot be an update
  source for this version.

- `/world delete <name>` now asks before it deletes. After the checks it always made (permission,
  a world by that name exists, not the default world, not in `protected_worlds`), it opens a
  confirmation window titled "Confirm Delete: &lt;name&gt;" instead of deleting on the spot; the world is
  deleted only when you click the window's green `OK` button. The red `Cancel` button, or closing
  the window any other way, deletes nothing. Clicking `OK` checks the permission, the default world
  and `protected_worlds` again, because they can change while the window is open, and a window
  deletes at most once, never after it has been closed, and only for a click on its own `OK` button
  (not for a click at the same slot in your own inventory). The window is valid for 30 seconds, the
  same limit and clock as the console's confirmation: `OK` after that deletes nothing and asks you
  to run the command again. If this module deletes that world for another request while your window
  is open -- or starts to and fails part-way -- your `OK` deletes nothing either. The chat lines change with it: the old "Deleting world &lt;name&gt;, please
  wait..." / "World &lt;name&gt; has been deleted!" / "Failed to delete the world!" lines
  (`world.delete.deleting`, `world.delete.success`, `world.delete.failed`) are no longer sent to a
  player; the window sends "World &lt;name&gt; has been deleted" or "Failed to delete world &lt;name&gt;"
  (`command.delete.success`, `command.delete.failed`), and "Delete operation cancelled"
  (`command.delete.cancelled`) for `Cancel`. If you customised those three old lines for players (the steps here apply to UltiTools 6.x only; for 7.x see "Custom messages" above), carry
  your text over to the new keys in a custom language file, not in the official `lang/*.yml`: copy the
  official file in the same `lang/` folder to a name that starts with its language code and a hyphen
  (for example `lang/en-myserver.yml`) and set `language: en-myserver` in `plugins/UltiTools/config.yml`.
  An earlier edit made in an official file is not kept: the first start after the upgrade restores the
  file and keeps your previous file as `.bak`, where your old text is (UltiKits/UltiTools-Reborn#616). The
  old lines are now the console's (next entry) (UltiKits/UltiWorlds#19).

- **The server console can now delete a world, behind a typed confirmation.** Until now the whole
  `/world` command was player-only, so the console could not run `/world delete` at all. It now
  can, and it never deletes on the first request: `/world delete <name>` from the console makes the
  same checks as for a player (a world by that name exists, it is not the default world, it is not
  in `protected_worlds`), deletes nothing, and asks you to run the same command again within 30
  seconds. Only that repeat -- same world name, spelled and cased exactly the same, within 30
  seconds -- deletes, and it makes every check again first; it then prints "Deleting world &lt;name&gt;,
  please wait..." followed by "World &lt;name&gt; has been deleted!" or "Failed to delete the world!". A
  repeat after 30 seconds deletes nothing and starts a new 30-second wait; a repeat made after this
  module has deleted (or started deleting) a world by that name for another request deletes nothing, says so, and counts
  as a new request; a check that refuses the
  request or the repeat cancels the pending request; each request allows one deletion. A pending
  request lives in memory only and is lost on restart, and the 30 seconds are measured on a clock
  that changes to the system time do not affect. Command blocks and other non-player,
  non-console senders are refused, and so is RCON (the remote console protocol used by tools such
  as `mcrcon` and many chat bridges): it cannot delete a world. Every other `/world` subcommand stays player-only, as before;
  `/world help` from the console now lists only `/world delete` (UltiKits/UltiWorlds#19).

- **Every command that runs as the server console counts as the console**, and they all share one
  identity: each reports the name `CONSOLE`, so there is one pending confirmation per world name
  for all of them together, and any one of them confirms a request made by any other. That
  includes UltiPanel remote commands, post-teleport commands added with `/world postcmd add`, and
  console commands run by other modules or plugins (for example scheduled commands, menu actions,
  kit commands and mail commands).
  - **UltiPanel** (UltiTools 6.x only; since 7.1.0 a panel command no longer counts as the console and is refused)**.** A panel user can delete a world by sending `world delete <name>` twice within 30
    seconds. When the server accepts the command dispatch, `command_result`'s `data.output` reads
    "Command dispatched to the server console. Its output appears in the server log stream."
    This acknowledges dispatch, not deletion: the command runs as the server console, and its prompt,
    outcome and any refusal go to the server log, not to `data.output`. Read those lines in the
    server log (or in the panel's log view, if log streaming is on).
  - **Post-teleport commands.** A `world delete <name>` stored as a post-teleport command runs every
    time any player teleports into that world with `/world tp` or the world list. Any two such
    teleports within 30 seconds, by the same player or by different players, delete the named world;
    so do one such teleport plus the same command from the console, the panel or any other
    console-run command within 30 seconds. Stored as `world delete {world}`, it targets whichever
    world is teleported into. The prompt goes to the console, so the teleporting players are never
    told. Do not add one. Adding post-teleport commands requires `ultiworlds.admin.settings`, so that
    permission is in effect enough to delete any unprotected world (UltiKits/UltiWorlds#19).

- **Known limitation.** A delete confirmation, from a player or from the console, does not try to
  recognise "the same world": it is bound to its 30 seconds and to this module's own deletions. A
  world deleted by another plugin or by hand, and created again under the same name within those 30
  seconds, is deleted by a confirmation given for the one before it (UltiKits/UltiWorlds#19).

#### Fixed

- **World settings on servers that share one database.** A world setting changed on one server is no longer
  undone by the next settings command on another server that shares the database. Each server kept every
  world's settings row in memory from its first read and wrote that whole copy back on every change, so a
  change made elsewhere in the meantime -- `/world set`, `protect`, `unprotect`, `block`, `unblock`,
  `difficulty`, `postcmd add`/`clear` or `setspawn`, on any setting of that world -- was reverted. Every change
  now reads the world's row from the database, changes only what the command sets, and writes it only if the
  row still holds what was read; if another server wrote the row in between, the change is read again and
  re-applied, up to three times, after which the console logs "Failed to update world settings" and the change
  is kept in this server's memory only, as after any failed write, until this server's next successful change to
  that world or a restart. A change made on another server reaches this server's own checks (the module's PvP
  damage check, protection, access, the world list) when this server next changes any setting of that world, or
  after a restart; the world's own PvP flag follows when a player changes into that world, and a difficulty
  change reaches this server's world only after a restart (UltiKits/UltiWorlds#55).

- `/world delete` typed in another letter case than the world's name now deletes the world's own folder.
  The world was found ignoring case and unloaded, but the folder was looked up under the typed text; on a
  case-sensitive filesystem (Linux) that folder does not exist, so nothing was removed and the deletion
  was reported as done, leaving the world on disk (UltiKits/UltiWorlds#52).

- A world-settings change whose stored row no longer exists is now logged on the console as failed
  ("Failed to update world settings"); before, it passed as saved without a trace. This can happen when
  two servers share one database and one deletes a world's row while the other still has it in memory,
  or when someone deletes the row by hand: the command answered success and the setting was gone after
  the next restart. The command's own reply is unchanged; only the console line is new. Needs
  UltiTools-API 6.3.0 (UltiKits/UltiWorlds#51, UltiKits/UltiTools-Reborn#558).

- Clicking a world in the world list now teleports you one tick after the click, not inside it. The
  teleport runs the world's post-teleport commands, and since UltiTools 6.3.0 a command of an
  UltiTools module runs the moment it is dispatched; one that opens another module's window (a menu,
  say) would otherwise try to open it inside the click event, which Paper refuses. A player who
  leaves in that tick is not teleported. `/world tp` typed as a command is unchanged
  (UltiKits/UltiWorlds#50).

- A world-inventory save whose stored row no longer exists is now reported as failed on every storage
  type, in the same console line a failed write always produced ("Failed to save inventory for
  &lt;player&gt;"). Before, only the JSON storage reported it; on SQLite and MySQL the save wrote nothing
  and passed as saved. Needs UltiTools-API 6.3.0 (UltiKits/UltiWorlds#49, UltiKits/UltiTools-Reborn#558).

- `/world list` no longer lists a world you marked hidden (`/world set <world> hidden true`). The world
  list window already left it out; the text list showed it anyway, and counted it in the total
  (UltiKits/UltiWorlds#48).

- Every `/world` command now reads and writes a world's settings under the world's own name, however
  you type it. `/world set MYWORLD pvp false` found `myworld` (the server ignores case) but stored the
  change in a new settings row named `MYWORLD` that nothing reads, so the change applied once and was
  undone the next time a player entered the world, while the command reported success. `set`,
  `protect`, `unprotect`, `block`, `unblock`, `difficulty`, `postcmd`, `tp` (and a click in the world
  list) and `delete` all use the world's own name now; `/world tp` also no longer opens a blocked or
  locked world typed in another case. Rows already stored under another spelling are not merged:
  at start-up each one that matches a loaded world only when case is ignored is listed in one warning,
  naming the row and the world, and is otherwise left alone; the warning says that on MySQL, whose default
  collation ignores case, a lookup may still reach such a row (UltiKits/UltiWorlds#46).

- A value UltiWorlds cannot use is now named instead of being passed over silently: a
  `default_world` that is no loaded world is reported at start and on `/ul reload`, with the world
  players are sent to instead (the server's first world); a `load_worlds_on_start` entry that cannot
  be loaded is reported at start; and `/world set <world> icon <item>` refuses a name that is no
  item, where it stored it and showed the default icon.

- `auto_unload.check_interval` now decides how often empty worlds are checked, in seconds; a value
  changed with `/ul reload` applies at that reload (see the UltiTools 6.3.0 entry above). The check ran every
  60 seconds whatever the key said (UltiKits/UltiWorlds#38).

- `world_isolation.shared_worlds` now matches world names ignoring case, as the server does. An
  entry typed in another case than the world's name (`MyWorld` for `myworld`) matched nothing, so
  each world became its own group and walking through a portal between them emptied the player's
  inventory. A world listed twice, in any case, is reported at start and stays in the group of its
  first entry (UltiKits/UltiWorlds#34).

- Console and chat lines show a path, a world name or text you typed exactly as it is. A value that
  contained a later placeholder of its line, such as `{KEY}` in the configuration file's path, or
  `{WORLD}` in a description set with `/world set`, was rewritten by it. This covers the removed-key
  warning, the world-environment and invalid-difficulty warnings, the `/world list` lines and the
  `/world set` confirmation (UltiKits/UltiWorlds#43).

- `/world info` shows every setting a world stores: its difficulty and all twelve flags by name
  (PvP, monsters, animals, weather, the four protections, hidden, locked, blocked and auto-unload).
  It showed four, one of them a single "protection" line for all four protections. `/world info <world>` shows a named world. `/world set` now also accepts `autoUnload`, `protectBreak`,
  `protectPlace`, `protectInteract` and `protectExplosion`, which had no command to change them
  (UltiKits/UltiWorlds#17).

- A world description with several lines shows every line in the world list's icon. The whole
  description was one lore line, and the client shows nothing after a line break inside one, so
  only the first line appeared. A Windows line break (`\r\n`) now splits the same way in the list
  and in the lines shown on teleport (UltiKits/UltiWorlds#26).

- A player who hits another player in a world with PvP off is now told "PVP is disabled in this
  world!". The hit was stopped, but the line never arrived: the server stops such a hit before the
  module's damage handler runs, so the line is now sent on the attack attempt (UltiKits/UltiWorlds#23).

- A world with weather disabled (`/world set <world> weather false`) now also keeps thunder from
  starting. Rain was blocked, but thunder is a separate state, so a world could still turn
  thundering (UltiKits/UltiWorlds#24).

- `language: zh` now applies to this module's console lines that were fixed English text: the
  lines about a world's environment when it is loaded, the refusal to delete a protected world, the
  symbolic-link and incomplete-deletion lines of `/world delete`, the empty-world auto-unload line,
  an invalid stored difficulty, and a failed save of world settings or of a player's inventory.
  Their English wording is unchanged. The `/world` command's description (shown by `/help`) now
  follows `language` too; it was fixed Chinese text.

- `/world help` now shows an admin the `/world unprotect` and `/world unblock` lines. Both commands
  worked, and the language files carried their help text, but the help never printed it.

- `/world load` now brings a NETHER or THE_END world back as itself instead of as an overworld.
  Reloading such a world previously reported success while rebinding it to the `NORMAL`
  environment, so overworld terrain generated over the stored world. The environment is read from
  the dimension folder the server writes inside the world folder, and it is read again every time
  the command runs -- so it survives a restart, and it describes the folder as it is now rather
  than as it was earlier in the session (UltiKits/UltiWorlds#22).

- `/world load` now works out a world's environment when it has to, refuses to work it out when
  the world folder is ambiguous, and says in the console which of those happened and what it saw.
  The console line reports what was found. An environment is applied in one case only: the folder
  has one real dimension directory (`DIM-1` or `DIM1`) and no top-level `region`. When a dimension
  directory is a link, when both are present, or when one stands beside `region`, nothing is worked
  out and the server uses its default. These rules apply to 2.0.0 only; for the current rules see
  "Loading Existing Maps" above (UltiKits/UltiWorlds#22).

- `/world unload` and `/world delete` now compare the name you typed against `default_world`
  without regard to letter case. With `default_world: lobby`, `/world unload LOBBY` used to miss
  the "Cannot unload the default world!" refusal and unload the lobby anyway, after which players
  ejected from other worlds landed somewhere else; and `/world delete WORLD` could be told it was
  "listed in protected_worlds" when that list was empty (UltiKits/UltiWorlds#20).

- `/world delete` now refuses a world listed in `protected_worlds`, as that key's own comment
  ("Worlds that cannot be auto-unloaded or deleted") always promised. The sender is told
  "World `<name>` is listed in protected_worlds and cannot be deleted!" and nothing is removed —
  neither the world folder nor its stored settings. With the shipped defaults this means
  `/world delete world_nether` and `/world delete world_the_end` no longer permanently delete those
  worlds. The refusal lives in the service rather than in the command, so any future caller
  inherits it (UltiKits/UltiWorlds#20).

- `/world delete` no longer deletes through a symbolic link. A world folder that is itself a link
  had that link followed: everything under the directory it pointed at was deleted, and only the
  link entry was removed, so the command reported success for data that lived somewhere else
  entirely. The module already held that a linked directory is not part of a world folder and that
  only the link entry is removed — that rule covered a link found inside a world folder and not one
  standing in the world folder's own position, and it now covers both. A link whose own name is not
  in `protected_worlds` is therefore not a route to a protected world's data. The console says when
  the thing named is a link, and says it as a statement of what the command can reach rather than of
  what it has already done, so the line stays true even when the link cannot be removed; a link that
  could not be removed is reported as a link left in place, not as files left in a folder
  (UltiKits/UltiWorlds#20).

- `protected_worlds` is now matched without regard to letter case, both when refusing a deletion and
  when the empty-world auto-unload task skips a world. A world listed as `MyWorld` while the server
  calls it `myworld` is now covered by both; previously only an exact spelling matched
  (UltiKits/UltiWorlds#20).

- After `/upm uninstall UltiWorlds`, this module's commands are now really removed and its
  listeners stop firing. Previously this module's unload method replaced the framework's and only
  logged a line, so both stayed active until the server restarted (UltiKits/UltiWorlds#27).

#### Removed

- The `/w` alias of `/world`. `w` is a vanilla command label (`/msg`'s alias, with `/tell`), so
  `/w <player> <message>` could reach this module instead of a private message. Use `/world` or
  `/worlds` (UltiKits/UltiWorlds#45).

- Six `config/worlds.yml` keys that no code ever read: `gui_title` and `messages.world_teleport`,
  `messages.world_not_found`, `messages.no_permission`, `messages.world_created`,
  `messages.world_deleted`. Changing any of them never changed anything: the world list's title and
  every world message come from the language files (`lang/en.yml`, `lang/zh.yml`); to customise them (UltiTools 6.x only; for 7.x see "Custom messages" above), copy
  the official language file to one whose name starts with its language code and a hyphen (for example
  `lang/en-myserver.yml`), edit the entries there and set `language: en-myserver` in
  `plugins/UltiTools/config.yml` (an edit made in the official file itself is restored at the next start or module reload,
  UltiKits/UltiTools-Reborn#616). They are gone from the shipped `config/worlds.yml` too, so a new server's file no
  longer carries them. A leftover key in an existing file is reported at startup and on reload (see
  Added) (part of UltiKits/UltiWorlds#38).

- Two deprecated `config/worlds.yml` keys that no code read: `unload_empty_worlds` (the key that
  decides is `auto_unload.enabled`) and `unload_delay` (`auto_unload.unload_after`). They are gone
  from the shipped file, and a leftover in an existing file is reported like the six above
  (UltiKits/UltiWorlds#38).

- 38 language-file entries that no code displayed, from `lang/en.yml` and `lang/zh.yml`: the older
  `command.help.*` help lines (other than `unprotect`, `unblock`, `difficulty` and `postcmd`, which
  `/world help` shows), `command.usage`, `command.set_options`, the unused `common` words for on and
  off, the `error.*` and `success.*` lines whose messages come from other entries, the
  `gui.delete.confirm`, `gui.delete.cancel` and `gui.delete.warning` lines (the confirmation window's
  buttons come from UltiTools itself), and the four `inventory.*` lines.

- The module's own console lines "UltiWorlds has been disabled!" on unload (and its
  `worlds_disabled` language key in `lang/en.yml` and `lang/zh.yml`) and
  "UltiWorlds configuration reloaded!" on `/ul reload UltiWorlds` (printed in English under either
  `language` setting). UltiTools 6.3.0 logs one reload line per module
  (`Module 'UltiWorlds' reloaded.`); reloading still re-reads `config/worlds.yml` and still
  says when a changed switch needs a restart
  (UltiKits/UltiWorlds#27).

### v1.0.0 (2026-02-15)

First published UltiWorlds module.
