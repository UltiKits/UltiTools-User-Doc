# UltiSocial - Friend System

UltiSocial is a friend system plugin module for UltiTools-API that provides comprehensive friend management, private messaging, teleportation, and blacklist functionality.

::: warning Upgrading from an older version?
Read [Upgrading](#upgrading) first. Stop the server and make a backup before you upgrade.
:::

## Feature Overview

UltiSocial adds a full social system to your server. Players can send friend requests to each other, and once they become friends, they can see each other's online status, teleport to each other, send private messages, and block players they do not want to interact with.

Friendships are bidirectional: when player A adds player B, B will also see A in their friend list. Friend requests have a configurable timeout and expire automatically. If both players send requests to each other simultaneously, the system auto-matches and establishes the friendship immediately.

The plugin provides attractive GUI interfaces for managing the friend list and blacklist, with pagination support. The friend list displays online status, current world, game mode, and more. A favorites feature lets players pin frequently contacted friends to the top of the list.

The blacklist is bidirectional: once you block someone, neither of you can send the other friend requests, teleport to them or send them private messages. Blocking automatically removes any existing friendship and cancels pending friend requests between the two players.

All data (friendships, blacklist) is automatically persisted through UltiTools-API's data layer to JSON, SQLite, or MySQL with no additional configuration.

## Installation

### Prerequisites

- The [latest UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/latest). UltiSocial 4.x needs 7.8.0 or later
- Paper 26.3 build 258 and Java 25

### Method 1: Install via UPM

Run this command in the server console or in-game:

```
/upm install UltiSocial
```

UPM picks the latest version that is compatible with your UltiTools. Restart the server afterwards; the module loads only after a restart.

### Method 2: Manual Installation

1. Download the latest JAR from the [UltiSocial releases page](https://github.com/UltiKits/UltiSocial/releases/latest)
2. Place the JAR file in the `plugins/UltiTools/plugins/` directory. If an older UltiSocial JAR is there, move it away first
3. Restart the server
4. Edit the configuration file at `plugins/UltiTools/pluginConfig/UltiSocial/config/social.yml`

## Quick Start

Only operators have the command permission `ultisocial.use` by default. Grant it to ordinary players with the [LuckPerms commands below](#_3-how-to-set-up-permissions).

Once you have granted the permission, players can use the friend system in-game. Here is a typical workflow:

1. Player A wants to befriend Player B, so they run `/friend add B`
2. Player B receives a notification and runs `/friend accept A` to accept
3. Both become friends and can see each other's online status
4. Player A wants to teleport to B: `/friend tp B`
5. Player A wants to send a private message to B: `/friend msg B Hello!`
6. Running `/friend` opens the friend list GUI for point-and-click management

## Commands

| Command | Description |
|---------|-------------|
| `/friend` | Open friend list GUI |
| `/friend list` | List all friends in chat (with online status and favorite markers) |
| `/friend add <player>` | Send a friend request to an online player |
| `/friend accept <player>` | Accept a friend request from a player |
| `/friend deny <player>` | Deny a friend request from a player |
| `/friend remove <player>` | Remove a friend (bidirectional) |
| `/friend requests` | View all pending friend requests |
| `/friend tp <friend>` | Teleport to an online friend |
| `/friend msg <friend> <message>` | Send a private message to an online friend |
| `/friend block <player>` | Add a player to your blacklist |
| `/friend unblock <player>` | Remove a player from your blacklist |
| `/friend blocklist` | Open the blacklist management GUI |
| `/friend help` | Show help information |

For example: `/friend add Steve`, `/friend msg Steve Hello!`.

All commands are player-only (cannot be used from console).

`remove`, `tp`, `msg` and `unblock` look players up by the name **stored** in the friend list or blacklist:

- When a player has changed their name and joins again, the stored name is updated. The commands, tab completion, the menus and pending friend requests then use the new name. Until then the old name is shown, and the commands need the old name.
- If several servers share one database, joining any of them updates the name. On the other servers, `/friend list`, tab completion and the menus may show the old name for a while; it is updated when you rejoin.
- If two entries have the same name, the command does nothing and says that multiple players match. Pick the right player in the menu.

Command aliases: `/friends`, `/f` (e.g., `/f add Steve` is equivalent to `/friend add Steve`)

### Permissions

| Permission | Description | Default |
|------------|-------------|---------|
| `ultisocial.use` | All features of `/friend` | OP (grant explicitly to players) |
| `ultisocial.notify.world` | Receive and trigger the notice about a friend entering a world. A player who is denied it gets no notices, and friends are not told when that player enters their world | Allowed when unset |

All subcommands (add, remove, tp, msg, block, etc.) share the single permission node `ultisocial.use`.

## Configuration

Configuration file location: `plugins/UltiTools/pluginConfig/UltiSocial/config/social.yml`

```yaml
# Maximum number of friends per player
# Range: 1-500
max_friends: 50

# Friend request timeout in seconds
# Requests that are not handled within this time expire automatically
# Range: 10-3600
request_timeout: 60

# Notification settings
notifications:
  # Notify you when a friend comes online
  friend_online: true

  # Notify you when a friend goes offline
  friend_offline: true

  # Notify you when a friend enters your world
  friend_world_change:
    enabled: false

    # Minimum time between two notices about the same player, in seconds
    # Range: 0-3600 (0 means no limit)
    cooldown: 30

# Friend teleportation settings
tp_to_friend:
  # Whether friend teleportation is enabled
  enabled: true

  # Teleport cooldown in seconds
  # Range: 0-3600 (0 means no cooldown)
  cooldown: 30

# Friend list GUI title
# {COUNT} = current friend count, {MAX} = maximum friend count
# Supports & color codes
gui_title: "&6好友列表 &7({COUNT}/{MAX})"

# Message templates
# {PLAYER} is replaced with the relevant player's name
# Supports & color codes
messages:
  # Message both players receive when becoming friends
  friend_added: "&a你和 {PLAYER} 成为了好友！"

  # Message you receive when removing a friend
  friend_removed: "&c你已删除好友 {PLAYER}"

  # Friend online notification
  friend_online: "&a你的好友 {PLAYER} 上线了！"

  # Friend offline notification
  friend_offline: "&7你的好友 {PLAYER} 下线了"

  # Friend request sent confirmation
  request_sent: "&a已向 {PLAYER} 发送好友请求！"

  # Friend request received notification
  request_received: "&e{PLAYER} 想和你成为好友！输入 /friend accept {PLAYER} 接受"

  # Friend request denied
  request_denied: "&c已拒绝 {PLAYER} 的好友请求"

  # Maximum friends limit reached
  max_friends_reached: "&c你的好友数量已达上限！"

  # Already friends
  already_friends: "&c你已经和 {PLAYER} 是好友了！"

  # Blacklist blocking message (bidirectional)
  blocked: "&c无法与 {PLAYER} 进行好友操作，因为存在黑名单关系"

```

The title and message defaults in a new file are always Chinese. As long as you do not change them, English players see the English texts listed in the [configuration reference](#configuration-reference). See [Custom messages](#custom-messages) for how to change them.

::: warning Values out of range and empty messages
At startup a single value outside its range, or a single empty message, stops the whole module from loading, and the `/friend` command does not exist. The console names the key. A reload with such a value fails as a whole: other edits in the file are not applied either, and the previous settings stay in use. Correct the value and reload again.

To turn off join and leave notices, set `notifications.friend_online` and `notifications.friend_offline` to `false`. Do not clear the messages.
:::

### World notices

Off by default. Set `notifications.friend_world_change.enabled` to `true` and run `/ul reload UltiSocial`. When a player switches worlds, friends who are already in the destination world are then told. Logging in does not trigger a notice, and there is none if either player has blocked the other.

To leave a player out, deny the `ultisocial.notify.world` permission:

```
/lp user Steve permission set ultisocial.notify.world false
```

### Configuration reference

| Key | Type | Default (texts: as shown to English players) | Constraint |
|---|---|---|---|
| `max_friends` | number | `50` | 1–500 |
| `request_timeout` | number | `60` | 10–3600 s |
| `notifications.friend_online` | bool | `true` | on / off |
| `notifications.friend_offline` | bool | `true` | on / off |
| `notifications.friend_world_change.enabled` | bool | `false` | on / off |
| `notifications.friend_world_change.cooldown` | number | `30` | 0–3600 s |
| `tp_to_friend.enabled` | bool | `true` | on / off |
| `tp_to_friend.cooldown` | number | `30` | 0–3600 s |
| `gui_title` | text | `"&6Friend List &7({COUNT}/{MAX})"` | nonempty |
| `messages.friend_added` | text | `"&aYou and {PLAYER} are now friends!"` | nonempty |
| `messages.friend_removed` | text | `"&cYou have removed {PLAYER} from your friends"` | nonempty |
| `messages.friend_online` | text | `"&aYour friend {PLAYER} is now online!"` | nonempty |
| `messages.friend_offline` | text | `"&7Your friend {PLAYER} has gone offline"` | nonempty |
| `messages.request_sent` | text | `"&aFriend request sent to {PLAYER}!"` | nonempty |
| `messages.request_received` | text | `"&e{PLAYER} wants to be your friend! Type /friend accept {PLAYER} to accept"` | nonempty |
| `messages.request_denied` | text | `"&cYou denied {PLAYER}'s friend request"` | nonempty |
| `messages.max_friends_reached` | text | `"&cYou have reached the maximum number of friends!"` | nonempty |
| `messages.already_friends` | text | `"&cYou are already friends with {PLAYER}!"` | nonempty |
| `messages.blocked` | text | `"&cCannot perform friend operations with {PLAYER} due to blacklist"` | nonempty |

### Custom messages

Messages come in two groups that are changed in different places:

- **The friend list title and the ten `messages.*` texts**: edit `config/social.yml` and use `&` color codes. A built-in text you have not changed is shown in each player's language, and the file is not rewritten. An edited text is the same for all players.
- **All other messages** (for example the replies to blocking and unblocking, the menu buttons and the world notice): create `plugins/UltiTools/pluginConfig/UltiSocial/messages/en.yml` and add only the entries you want to change, with MiniMessage tags and placeholders such as `<player>`. For example:

```yaml
social.player.blocked: "<red>You blocked <player>"
```

Save the file and run `/ul reload UltiSocial`. See [Localization](/en/guide/essentials/language) for the general method and the [migration notes](https://github.com/UltiKits/UltiSocial/blob/master/docs/migration-6x-to-7x.md) for a list of old texts and their new keys.

UltiTools 7.x no longer reads the `lang/` folder, so old edits must be copied by hand. Do not set `language: en-myserver` any more either; it only locks all players to the built-in English.

### Reloading and uninstalling

`/ul reload UltiSocial` re-reads the configuration file. Settings such as `tp_to_friend.enabled` apply to the next command without a restart.

`/upm uninstall UltiSocial` takes effect **at the next restart**; `/friend` works until then. To cancel it before the restart, run `/upm revoke UltiSocial`.

## GUI Interface Guide

### Friend List GUI

Open with `/friend`. A 54-slot interface with 45 friend slots on top and a 9-slot navigation bar at the bottom.

Each friend is displayed as a player head item:
- Green name = online, gray name = offline. A friend whom another plugin hides from you is shown as offline, see [Friends hidden from you](#hidden-friends); so is a [friend with a block](#blocked-friends)
- Gold star prefix = favorited friend
- If a nickname is set, it displays as "Nickname (RealName)"
- Online friends also show their current world and game mode

![The friend list with four friends, one head for each. The pointer is on Mia, who is online: the name is green, and the tooltip shows the world, the game mode, the date added, and which click teleports, messages, favorites or removes.](/images/modules/ultisocial-friends-online-en.webp "UltiSocial 4.0.4: the name of an online friend is green, and a left click teleports you there.")

Mouse actions:
- **Left-click** (online friend): Teleport to the friend
- **Right-click** (online friend): Prompt to use the private message command
- **Right-click** (offline friend): Close the menu and say that the friend is offline; the friend is not removed
- **Left-click** or **right-click** on a [friend with a block](#blocked-friends): Close the menu and give the `messages.blocked` reply
- **Shift + Left-click**: Toggle favorite status
- **Shift + Right-click**: Remove friend, online or offline

![The same friend list with the pointer on Alex, who is offline. The name is gray, with a star in front because Alex is a favorite; the tooltip says offline and does not offer a teleport.](/images/modules/ultisocial-friends-offline-en.webp "UltiSocial 4.0.4: the name of an offline friend is gray. A star marks a favorite, and favorites come first.")

Navigation bar:
- Bottom-left arrow: Previous page
- Bottom-right arrow: Next page
- Book in slot 47: pending request count; a click closes the menu and shows the requests in chat. Without requests it is a glass pane that does nothing. Center slot 49 shows the page number

### Friends hidden from you {#hidden-friends}

When another plugin hides a friend from you, that friend is shown and treated as offline for you: in the friend list, the menus, teleports, private messages, friend requests, tab completion and the online and offline notices. This applies to vanish plugins, and also to plugins that let players hide others, for example in a lobby. The friend is shown as online again once they are no longer hidden from you. Players who can see the friend notice no difference.

For server owners: if friends still get the online notice of a player who joins hidden, set the plugin that hides them to do so while they join, not afterwards.

### Friends with a block {#blocked-friends}

Blocking a friend ends the friendship at once. Unblocking does not bring it back: add each other again, and set the favorite again.

If a friendship is still stored beside a block, the two are treated as follows. It makes no difference which of them blocked the other.

- Neither can teleport to the other or send the other private messages.
- `/friend tp`, `/friend msg` and left-clicks and right-clicks in the friend menu give the `messages.blocked` reply, whether the friend is online or not. A click also closes the menu. If friend teleports are turned off, `/friend tp` says that instead.
- The friend stays in `/friend list` and in the friend menu, shown as offline. Neither gets the other's online and offline notices. Tab completion of `/friend tp` and `msg` leaves the friend out; `/friend remove` still lists them.
- Once neither has the other on the blacklist, everything works between them again. If both blocked each other, both have to unblock.
- To end the friendship, use `/friend remove` or Shift+right-click in the friend menu. The player who set the block can also run `/friend block` once more.

### Menus and favorites

The requests button is slot 47 (zero-based), not the center page-number book. Clicking it closes the menu and shows the result of `/friend requests` in chat. Without pending requests the slot shows a glass pane; a click on it does nothing. If the last request expires or is answered while the menu is open, a click on the button does not close the menu; the button turns into a glass pane. A repeated left-click on the same icon within 250 ms is ignored. Nicknames display existing data only: this module has no nickname-setting command or menu.

If a favorite cannot be stored, or another server has removed the friendship, the console logs `Failed to update friend data` while the player may still see `Favorite status updated!`. Trust what you see after refreshing. Blocking a friend also replies `(Friend relationship has been automatically removed)`, for online and offline players alike.

### Blacklist Management GUI

Open with `/friend blocklist`. Displays all blocked players.

Each blocked player is shown as a player head with a red X marker:
- Shows the date/time they were blocked
- Shows the block reason if the entry has one. No command or menu of this module sets a reason, so you normally do not see one

Mouse actions:
- **Left-click**: Unblock the player

![The blacklist with one player, Griefer. The pointer is on the head: a red cross stands before the name, and the tooltip shows when the player was blocked and that a left click unblocks. The book below leads back to the friend list.](/images/modules/ultisocial-blocklist-en.webp "UltiSocial 4.0.4: the blacklist that /friend blocklist opens. Left-click a head to unblock the player.")

The navigation bar includes a "Back to Friend List" button to switch to the friend list interface.

## Usage Tutorials

### Scenario 1: Complete Friend Request Workflow

Suppose you want to become friends with a player named Alex:

1. Make sure Alex is online, then run `/friend add Alex`
2. Alex receives a message saying you want to be friends
3. Alex can run `/friend accept YourName` to accept, or `/friend deny YourName` to decline
4. If Alex does not respond within 60 seconds (default timeout), the request expires automatically. You are not told when a request is denied or expires
5. Once accepted, both players receive a "You and XX are now friends!" message. The friend limit is checked for both players; if either has reached it, the request cannot be accepted

Tip: If you send a request to Alex and Alex also sends one to you at the same time, the system auto-matches and establishes the friendship immediately.

### Scenario 2: Friend Teleportation

When you want to meet up with a friend:

1. Run `/friend tp Alex`
2. If teleportation is enabled and Alex is online, you are teleported directly to Alex's location
3. After teleporting, a cooldown starts (default 30 seconds) during which you cannot teleport again. A teleport cancelled by another plugin does not start the cooldown, so you can try again at once
4. You can also left-click an online friend's head in the friend list GUI to teleport. If the friend has gone offline, you are told so and the menu stays open; if you are no longer friends or there is a block between you, the menu closes and tells you why

If the admin has disabled teleportation (`tp_to_friend.enabled: false`), you will see a "Teleport to friend feature is disabled!" message.

### Scenario 3: Private Messaging

Friends can send private messages that only the recipient can see:

1. Run `/friend msg Alex Want to go mining tonight?`
2. Alex sees a purple `[PM]` prefixed message
3. You also see a confirmation of what you sent
4. Only friends can message each other; non-friends cannot send private messages

### Scenario 4: Managing the Blacklist

If someone is bothering you, you can block them:

1. Run `/friend block Griefer` (works for online players; an offline player must have joined this server before). If the server has not cached the name, it is looked up in the background and the reply comes a little later; if you leave before the lookup finishes, nobody is blocked
2. If Griefer was your friend, the friendship is automatically removed; pending friend requests between you are cancelled too
3. After blocking, Griefer cannot send you friend requests, teleport to you or send you private messages, and neither can you to Griefer (bidirectional block)
4. Run `/friend blocklist` to open the blacklist GUI for viewing and management
5. To unblock, run `/friend unblock Griefer`

### Scenario 5: Favoriting Friends

If you frequently play with certain friends, you can favorite them so they appear at the top of your friend list:

1. Run `/friend` to open the friend list GUI
2. Hold Shift and left-click the friend's head you want to favorite
3. A gold star appears before their name
4. Shift + left-click again to remove the favorite

## FAQ

### 1. What if the plugin doesn't work after installation?

Check the following:
- Is UltiTools 7.8.0 or later, and does the server run Paper 26.3 build 258 with Java 25?
- Is the JAR file placed in `plugins/UltiTools/plugins/` (not the `plugins/` root directory)?
- Did you restart the server? (First installation requires a restart.)
- Check the server console for error messages. A value out of range or an empty message in `config/social.yml` also stops the module from loading.

### 2. Config changes not taking effect?

After saving the configuration file, you need to run `/ul reload UltiSocial` or restart the server to reload the configuration. Make sure the YAML format is correct -- indentation must use spaces, not tabs. If a value is out of range or empty, a reload reports an error in the console and fails as a whole, so other edits in the file are not applied either.

### 3. How to set up permissions?

UltiSocial uses one permission node, `ultisocial.use`, for all subcommands of `/friend`. Only operators have it by default; grant it explicitly to ordinary players. The world notice has its own permission, `ultisocial.notify.world`; see [Permissions](#permissions). If you want to restrict certain players from using the friend system, manage it through a permissions plugin like LuckPerms:

```
/lp group default permission set ultisocial.use true
/lp user Griefer permission set ultisocial.use false
```

### 4. Friend request was sent but the other player didn't receive it?

- Confirm the target player is online (they must be online when you run `/friend add`)
- Confirm there is no blacklist relationship between you (either party blocking the other prevents requests)
- Confirm you haven't already sent a request to the same player (only one pending request per target)
- Requests have a timeout (default 60 seconds) and expire automatically

### 5. Cannot teleport to a friend?

Check the following:
- Is `tp_to_friend.enabled` set to `true` in the configuration?
- Is the target friend online? (Cannot teleport to offline friends, or to [friends hidden from you](#hidden-friends).)
- Are you within the cooldown period? (Default 30 seconds; the command will show remaining time.)
- Is the target actually on your friend list?
- Is there a blacklist relationship between you? (See [Friends with a block](#blocked-friends).)

### 6. Nothing happens when clicking in the friend list GUI?

- Make sure you are using the correct mouse action (left-click to teleport, right-click for the private message hint, Shift+left-click to favorite, Shift+right-click to remove)
- Teleportation requires the friend to be online
- If teleportation is disabled by the admin, left-clicking an online friend will not trigger a teleport

### 7. I blocked someone but they can still message me in chat?

The blacklist only blocks friend requests and friend operations, including friend teleports and `/friend msg`. It does not block public messages in server chat. If you need to fully mute someone's chat messages, use a chat management plugin (such as UltiChat).

## Data Storage

All data is automatically saved through UltiTools-API's data layer, supporting JSON, SQLite, and MySQL (depending on the UltiTools global configuration).

With SQLite, the default, a power failure or operating system crash can lose the last few friend or block changes; a crash of the server process alone does not. To write every change to disk immediately, set `sqlite.synchronous` to `FULL` in `plugins/UltiTools/config.yml` and restart the server.

Database tables:
- **friendships** -- Friend relationship table. Fields: `player_uuid`, `friend_uuid`, `friend_name`, `created_time`, `nickname`, `favorite`
- **blacklist** -- Blacklist table. Fields: `player_uuid`, `blocked_uuid`, `blocked_name`, `created_time`, `reason`

Friend requests are not persisted -- they are stored in memory and cleared on server restart. Expired requests are automatically cleaned up by a scheduled task every 60 seconds.

## Upgrading

1. Stop the server and back up the `plugins/UltiTools/pluginConfig/UltiSocial/` directory and the friendship data (the database or data files).
2. Update UltiTools first, then replace the UltiSocial JAR. An older UltiTools refuses to load a newer module.
3. Start the server. `/ul reload` cannot load a new JAR; a full restart is required.
4. If you come from 6.x and edited texts in `lang/`, move them by hand to the new place. See [Custom messages](#custom-messages).
5. If you customized the message `social.gui.click.remove.offline`, change its text: since 4.0.0 a right-click on an offline friend no longer removes the friend.
6. If you come from 4.0.1 or earlier, players who changed their name before the update must join once more before their name in friend lists and blacklists is updated.

To go back from 7.x to 6.x, restore the backup you made before upgrading.

Old files may still contain the keys `notifications.friend_join_world`, `messages.player_blocked` and `messages.player_unblocked`. They never had any effect; delete them to silence the warnings at startup and on reload. To be told when a friend enters your world, use the new [`notifications.friend_world_change`](#world-notices) setting.

## Changelog

See the [GitHub releases](https://github.com/UltiKits/UltiSocial/releases) for the full notes.

### v4.0.4 (2026-12-26)

Requires UltiTools 7.8.0 or later. When updating from 4.0.3, replace the JAR and restart. From an earlier version, see [Upgrading](#upgrading).

- Where a friendship is still stored beside a block, the two can no longer teleport to each other or send each other messages. Such a friend stays in the list, shown as offline, and everything works again once the block is lifted. Blocking a friend still ends the friendship, as before. See [Friends with a block](#blocked-friends).
- `/friend block` for a player who is already on your blacklist now also ends a friendship that is still stored. The update itself removes no friendship.

Full notes: [4.0.4 release](https://github.com/UltiKits/UltiSocial/releases/tag/v4.0.4).

### v4.0.3 (2026-12-26)

Requires UltiTools 7.8.0 or later. When updating from 4.0.2, replace the JAR and restart. From an earlier version, see [Upgrading](#upgrading).

- A friend whom another plugin hides from a player is now shown and treated as offline for that player, in the friend list, the menus, all friend commands, tab completion and the online and offline notices. This includes plugins that let players hide others. `/friend block` still works for every player. See [Friends hidden from you](#hidden-friends).

Full notes: [4.0.3 release](https://github.com/UltiKits/UltiSocial/releases/tag/v4.0.3).

### v4.0.2 (2026-12-25)

- When a player has changed their name and joins again, friend lists, blacklists, commands, tab completion and pending friend requests use the new name. Players who changed their name before the update must also join once more after it.
- Blocking an online player by their former name stores their current name.

Full notes: [4.0.2 release](https://github.com/UltiKits/UltiSocial/releases/tag/v4.0.2).

### v4.0.1 (2026-12-25)

- `/friend block` looks up a name that is not cached in the background instead of making the server wait, and replies afterwards.
- Clicking the glass pane in the friend list no longer closes the menu when there are no pending requests.

Full notes: [4.0.1 release](https://github.com/UltiKits/UltiSocial/releases/tag/v4.0.1).

### v4.0.0 (2026-12-23)

#### Changed

- Requires UltiTools 7.8.0 or later. Upgrade UltiTools before replacing the module JAR.
- Right-clicking an offline friend no longer removes the friend; it only says that the friend is offline. Shift + right-click removes a friend in all cases.
- Blocking a player cancels pending friend requests between the two, and a request can no longer be accepted while either has blocked the other.
- When two friends or two blocked players have the same stored name, `/friend remove`, `tp`, `msg` and `unblock` do nothing and say that multiple players match.
- If the database cannot look up a block or friendship, accepting a request, teleporting from the menu and unblocking stop with an error in the console.
- With SQLite, changes are no longer forced to disk one by one by default. See [Data Storage](#data-storage).

#### Fixed

- The friend limit now also applies to the player who sent the request.
- Adding or removing a friend updates both players' lists together. One-sided entries from before are not repaired.
- An expired friend request no longer prevents a new one.
- A friend teleport cancelled by another plugin no longer reports success or starts the cooldown.
- Changing a favorite no longer overwrites a newer nickname.
- Unblocking removes all duplicate block entries of that player.
- The blacklist title shows the new count after unblocking, and a menu moves back a page when its last page becomes empty.

### v3.0.0 (2026-12-06)

#### Added

- A notice when a friend enters your world (`notifications.friend_world_change`), off by default. The permission `ultisocial.notify.world` can leave out single players.

#### Changed

- Requires Paper 26.3, Java 25 and UltiTools 7.1.0 or later.
- `lang/` is no longer read. Move edited texts by hand to `messages/<language>.yml`.
- Built-in texts in `config/social.yml` that were not changed are shown in each player's language, and the file is no longer rewritten.
- Players can rearrange the items in their own inventory while a menu is open. A repeated left-click on the same icon within 250 ms is ignored.

#### Fixed

- After you click to teleport from the menu, the teleport is refused and the list closes if the friend goes offline before it happens, is no longer a friend or a block exists.
- Removing a friend also deletes duplicate entries of that friend in old data.

### v2.0.0 (2026-10-21)

This entry describes the behavior of 2.0.0 when it was released. The parts about `lang/` and rewritten built-in texts apply to UltiTools 6.x only.

#### Added

- A warning for a setting this version no longer reads. If `notifications.friend_join_world` (removed,
  see "Removed" below) is still in your `config/social.yml`, which it will be on any server that has run
  an earlier version, the module logs one warning when it is enabled and on every reload of it
  (`/ul reload` or `/ul reload UltiSocial`), naming the module, the file and the key and saying that
  nothing replaces it. Deleting the key from the file silences the warning; leaving it there changes
  nothing else (UltiKits/UltiSocial#15).

#### Changed

- This version requires UltiTools 6.3.0 or later and declares `api-version: 630` in `plugin.yml`,
  up from `620` in the last release, 1.0.0. A framework older than 6.3.0 refuses it at
  load with a warning containing `UltiSocial load failed` and `UltiTools version is outdated`, and the
  module's own start-up does not run; depending on the framework version, an error stack trace may be
  logged before that warning (UltiKits/UltiTools-Reborn#544).

- `plugin.yml` now declares `identify-string: ultisocial`, the key of this module's entry in the
  UltiCloud catalogue. The framework's update check and `/upm update` skip a module that does not
  declare it, so this module now takes part in both: a later published version carrying the same key
  is reported at startup and can be installed with `/upm update` (UltiKits/UltiTools-Reborn#474).

- Message and title settings in `config/social.yml` — the friend-list title (`gui_title`) and
  the ten messages (`messages.friend_added`, `friend_removed`, `friend_online`, `friend_offline`,
  `request_sent`, `request_received`, `request_denied`, `max_friends_reached`, `already_friends`,
  `blocked`) — are written in the server's language when the module starts, and the file is what the
  module shows (for example `messages.friend_added` holds `&aYou and {PLAYER} are now friends!` under
  `language: en`); previously they were fixed Chinese text, so `language: en` had no effect on them
  (UltiKits/UltiSocial#14). A setting that is still built-in text — in any language, or a default an
  earlier version shipped — follows `language`: it is rewritten when the module starts or after
  `/ul reload`. A setting you edited is kept. To keep a built-in text but stop it following
  `language`, change at least one character. The text written is this module's built-in text: edit
  these settings in `config/social.yml`; an edit of the extracted language file does not change them
  (earlier versions never read them from the language file either).

#### Fixed

- Toggling a friend's favorite star (shift+left-click in `/friend`) for a friendship whose stored row is
  gone, for example because another server sharing the same database removed it, is now logged as
  `Failed to update friend data` on every storage type. Before, the write did nothing and nothing was
  logged, except on JSON storage, where it failed with a raw error. The same applies to
  `FriendService#setNickname`, which no command or menu of this module calls. A write that fails in the
  storage layer is now logged by the module with its cause and the click carries on (the menu refreshes and
  says `Favorite status updated!`), where before the failure aborted the click with an error in the
  console. The cached friend list is dropped in both cases, so the next view reads the stored rows
  (UltiKits/UltiSocial#29).

- The pending-requests button in the friend list (`/friend`, slot 47) now closes the menu and runs
  `/friend requests` on the next server tick instead of inside the click event, where Paper forbids
  changing the player's view and where the framework now runs a command at the moment it is dispatched.
  What the player sees is unchanged: the menu closes and the list of requests appears in chat
  (UltiKits/UltiSocial#27). The same holds for every other click in the friend list that closes it
  (teleport to a friend, the private-message hint, removing a friend) and for the blacklist's Back button,
  which closes the blacklist and opens the friend list: the close or open, and what follows it, now happen
  on the next tick in one task instead of inside the click event, and the teleport cooldown is checked again when
  that task runs, so two clicks in one tick still teleport once (UltiKits/UltiSocial#30).

- The warning about a key this version no longer reads now prints the configuration file's path exactly
  as it is. A path containing `{KEY}` or `{REASON}` was rewritten by the placeholders filled after it.

- The README's configuration example now names the real file, `config/social.yml`, with its real keys
  (`max_friends`, `request_timeout`, `notifications.*`, `tp_to_friend.*`, `gui_title`, `messages.*`)
  and defaults (`tp_to_friend.cooldown` is 30). It named `config/social_config.yml` and Java field
  names that nothing reads (UltiKits/UltiSocial#22).

- Blocking a friend with `/friend block <player>` now also says that the friendship was removed
  ("(Friend relationship has been automatically removed)"), for an online or an offline player. The
  command asked whether the two were friends only after the block had already removed the friendship,
  so the line never sent (UltiKits/UltiSocial#17).

- `language: en` now applies to everything this module shows or logs: every `/friend` reply and the
  help, both GUIs (titles, lore, game-mode names, click tips, buttons), the replies to GUI clicks, the
  command description, and the console lines. Most of this was fixed Chinese text in every language,
  although the language files already held English text for it that no code read; the console lines
  were fixed English text and now follow `language: zh` too (UltiKits/UltiSocial#14). A private
  message's own words are shown exactly as typed. The enable line now reads
  `UltiSocial has been enabled!`; it used to name a version, v1.1.0, that this module never had.

- Reloading this module (`/ul reload UltiSocial`, or `/ul reload` for every module) now re-reads
  `config/social.yml` and refreshes the language files, so an edited value such as
  `tp_to_friend.enabled` applies to the next command without a restart. The framework's reload
  already performed both steps, but this module's reload method replaced it and only logged a line,
  so neither step ran and the reload reported success without reloading anything. UltiTools 6.3.0
  also logs its own per-module reload line (UltiKits/UltiSocial#13).

- After `/upm uninstall UltiSocial`, the module's `/friend` command (with its `/friends` and `/f`
  aliases) is now really removed and its listeners (friend online/offline notifications and the
  friend-list and blacklist GUI clicks) stop firing; this module has no unload work of its own.
  Previously both stayed active until the server restarted (UltiKits/UltiSocial#13).

#### Removed

- `messages.player_blocked` and `messages.player_unblocked` never took effect and have been removed;
  they can be deleted from existing `config/social.yml` files. Nothing ever read them: `/friend block`
  and `/friend unblock` replied with fixed text, and now reply from the language file (`lang/en.yml`,
  `lang/zh.yml`); to customise them, copy the official language file to one whose name starts with its
  language code and a hyphen (for example `lang/en-myserver.yml`), edit the replies there and set
  `language: en-myserver` in `plugins/UltiTools/config.yml` (an edit made in the official file itself is
  restored at the next start or module reload, UltiKits/UltiTools-Reborn#616). A file that still holds either key gets
  the same warning as `notifications.friend_join_world`, at start-up and on every reload of the
  module (UltiKits/UltiSocial#23).

- The module's own console lines `UltiSocial has been disabled!` (on unload) and
  `UltiSocial configuration reloaded!` (on `/ul reload UltiSocial` or `/ul reload`). Both were
  English literals, not language keys; the never-consulted `social_disabled` language key, which
  described the unload line, is removed from both language files. UltiTools 6.3.0 logs one reload
  line per module (`Module 'UltiSocial' reloaded.`) (UltiKits/UltiSocial#13).

- The `notifications.friend_join_world` setting in `config/social.yml` (default `false`, described
  as "Notify when friend joins your world"). It never had any effect in any version: nothing read
  it, and this module has no notification for a friend entering your world at all, so switching it
  on or off never changed anything a player saw. The notification is recorded as a feature request,
  UltiKits/UltiSocial#21 — removing the setting does not reject the feature. A server upgraded from
  an earlier version keeps the key in its `social.yml`, because the framework never deletes a key
  from your file; the key can simply be deleted, and leaving it there changes nothing
  players see (UltiKits/UltiSocial#15).

### v1.0.0 (2026-02-15)

Initial release.

Added:
- Friend request system (send, accept, deny, with automatic timeout expiration)
- Friend list GUI with pagination and online/offline status display
- Friend favorites feature
- Friend online/offline notifications
- Bilingual support (Chinese and English)
