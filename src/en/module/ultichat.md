# UltiChat - Smart Chat Management

Use UltiChat to separate local conversations from server-wide chat, announce events and answer common questions. Try all three with a village market.

<div class="module-gallery">

![Steve asks where the market is in Global chat and receives directions from the guide](/images/modules/gallery/ultichat-1-autoreply-en.webp "The channel and player names use different colors. A configured rule replies with directions.")

</div>

::: warning Upgrading from an older version?
Read [Upgrading](#upgrading-an-older-installation) first. Stop the server and make a backup before you upgrade.
:::

## Feature Overview

Start with [chat formatting and channels](#quick-start), then add [announcements](#scenario-3-set-up-scheduled-broadcasts) or [automatic replies](#directions). You can also customize join and quit messages, mentions, emojis and spam protection. If you relay chat, check [what DiscordSRV forwards](#using-discordsrv-and-other-forwarders) first.

## Installation

Use [UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/tag/v7.18.0) 7.8.0 or later, Paper 26.3 build 258 and Java 25. Choose one method.

### Method 1: Install via UPM (Recommended)

As an operator (OP), run `/upm install UltiChat`. Check for the request with `/upm pending`, then restart the server. Omit the leading slash in the console.

### Method 2: Manual Installation

Stop the server. Download `UltiChat-4.0.7.jar` from the [UltiChat release](https://github.com/UltiKits/UltiChat/releases/tag/v4.0.7). Move the old JAR out of `plugins/UltiTools/plugins/`, put the new one there and start the server.

With either method, look for **UltiTools-Chat** in `/ul list`. Restart after changing the JAR. `/ul reload` only refreshes settings and messages.

## Quick Start

Back up `plugins/UltiTools/pluginConfig/UltiTools-Chat/config/`. All the files below are in that folder. Edit the indicated section in place. Keep the other settings and avoid duplicate keys. To undo a change, restore the backup and reload the same way.

### Format chat and set up two channels

1. Replace the `chat` section of `chat.yml`. The words in braces stand for the speaker's name and message.

```yaml
chat:
  format-enabled: true
  format: "&b{player} &7» &f{message}"
```

2. Find the two levels of `channels` in `channels.yml`. This complete example is for a new server with two public channels. On an existing server, edit just `global` and `local`. **Keep staff and other restricted channels and their permission checks.**

```yaml
channels:
  enabled: true
  default-channel: global
  channels:
    global:
      display-name: "&6[Plaza]"
      permission: ""
      range: -1
      cross-world: true
    local:
      display-name: "&a[Nearby]"
      permission: ""
      range: 100
      cross-world: false
      format: "{display} &e{player}&7: &f{message}"
```

3. Run `/uchat reload` as an OP. **Restart the server** if you changed `channels.enabled` so the channel commands follow the new setting.
4. As a regular player, run `/ch global` and send `Hello!`. Plaza has no format of its own, so its name goes before the shared chat format.

![Alex appears in aqua and Hello! in white in Plaza](/images/modules/ultichat-format-en.webp "Plaza uses the format from chat.yml.")

5. Run `/ch local` and send `Hi!`. Nearby has its own format. Only players in that channel and world within 100 blocks can hear you. Have a friend stay in Plaza, then switch to Nearby and try again. Return with `/ch global`.

![After switching to Nearby, Alex appears in yellow](/images/modules/ultichat-channel-en.webp "Nearby sets its own name color and separator.")

### Answer questions about the market {#directions}

Add `directions` and its settings under the existing `rules` in `autoreply.yml`. Keep any other rules you use. On a new server you can use this entire file for a single rule.

```yaml
autoreply:
  enabled: true
  cooldown: 10
  rules:
    directions:
      keyword: "market"
      mode: contains
      case-sensitive: false
      response:
        - "&6Guide &7» &f{player}, the market is by the clock tower."
```

Run `/uchat reload`, then check for `directions` with `/uchat autoreply list`. Have a **non-OP** send `Market?`. The rule matches any message containing `market`, regardless of case. The channel sees the question. Only the person who asked gets the reply.

![Alex asks Market? and the guide replies with directions](/images/modules/ultichat-market-en.webp "The guide addresses the player who asked.")

**No answer?** OPs bypass replies and spam checks by default. Each player normally waits 10 seconds after triggering any rule. UltiChat picks the first match before checking its permission. If the check fails, it skips the reply and stops looking. When editing `server-ip`, [change both the keyword and the response](#built-in-texts-and-languages). Avoid duplicating a keyword.

### Placeholders and colors

| In a chat format | Result |
|---|---|
| `{player}`, `{displayname}` | Account name, display name (which may include a title) |
| `{message}`, `{world}` | Chat message, current world |
| `{display}` | Channel label, only in that channel's own `format` |
| `&6`, `&a`, `&b`, `&e` | Gold, light green, aqua, yellow |
| `&7`, `&f`, `&l`, `&r` | Gray, white, bold, reset |

Auto-replies only substitute `{player}`. Use text and colors in announcements. See [placeholder support](#soft-dependencies) for other settings. Players need `ultichat.color` to type color codes themselves.

## Usage Tutorials

Run `/uchat reload` after each change.

### Scenario 1: Configure Join/Quit Messages

Want custom messages when players join and leave? Edit `config/chat.yml`:

```yaml
join-quit:
  join-message-enabled: true
  join-message-format: "&a&l>>> &e%player_name% &ajoined the game"
  quit-message-enabled: true
  quit-message-format: "&c&l<<< &e%player_name% &cleft the game"
  welcome-enabled: true
  welcome-lines:
    - ""
    - "&6&l    Welcome back, &e%player_name%&6!"
    - "&7    Currently &f%online_players% &7players online"
    - "&7    Type &a/help &7for assistance"
    - ""
  title:
    enabled: true
    main: "&6&lWelcome Back"
    sub: "&e%player_name%"
  first-join-message: "&b&l* &6New player &e%player_name% &6has joined for the first time! Welcome! &b*"
```

![A join notice for Sam](/images/modules/ultichat-joined-en.webp "Other players see a join notice with Sam’s name.")

### Scenario 2: Create a Staff-Only Channel

**Check who can read relayed messages and server logs first.** Channel permissions cannot prevent a relay from forwarding console logs.

Edit the existing `staff` channel in `config/channels.yml` to give it its own chat format. If you used the earlier example with just two public channels, add the `staff` block below under the inner `channels` key, at the same indentation as `local`.

```yaml
channels:
  channels:
    staff:
      display-name: "&c[Staff]"
      format: "{display} &f{player}&7: {message}"
      permission: "ultichat.channel.staff"
      range: -1
      cross-world: true
```

Give staff both `ultichat.channel` and `ultichat.channel.staff` and run `/uchat reload`. They can then use `/ch staff` to switch to the staff channel. Messages in this channel are only visible to others in the same channel. If you use DiscordSRV, see [Using DiscordSRV and other forwarders](#using-discordsrv-and-other-forwarders) for whether it forwards them to Discord.

![A player switches to Staff and sends Ready!](/images/modules/ultichat-staff-en.webp "Check the channel label after /ch staff before posting.")

### Scenario 3: Set Up Scheduled Broadcasts

Edit the `chat` section under `announcements` in `announcements.yml`. Keep the `bossbar` and `title` settings.

```yaml
announcements:
  chat:
    enabled: true
    interval: 15
    prefix: "&6[News] &f"
    messages:
      - "The village market is open!"
```

After reloading, watch chat for the gold News label for about 15 seconds. Multiple messages rotate in order. After testing, set `interval` to `600` for ten minutes or set this section's `enabled` to `false`, then reload again.

![News announces that the village market is open](/images/modules/ultichat-news-en.webp "Set the prefix and message separately.")

### Scenario 4: Use Regex Auto-Reply

To match more complex messages with a regular expression, edit the default `server-ip` rule in `config/autoreply.yml`. If you used the earlier example with just the `directions` rule, add the `server-ip` block below under `rules`, at the same indentation as `directions`.

```yaml
autoreply:
  rules:
    server-ip:
      keyword: "(\\bip\\b|server address|how.+join)"
      mode: regex
      case-sensitive: false
      response:
        - "&aServer address: &fmc.example.net"
        - "&aPort: &f25565"
```

This rule triggers when a player's message contains the separate word "ip", "server address", or "how to join" (and similar variations). `\b` marks a word boundary (written `\\b` inside double quotes); it keeps words such as "ship" and "skip" from triggering the rule.

![The standalone word ip triggers the example address](/images/modules/ultichat-regex-en.webp "Send ip on its own to check which rule responds.")

### Scenario 5: Add Custom Emojis

Edit `config/emojis.yml`:

```yaml
emojis:
  enabled: true
  mappings:
    ":heart:": "&c❤&r"
    ":star:": "&e★&r"
    ":check:": "&a✔&r"
    ":cross:": "&c✘&r"
    ":fire:": "&c&l🔥&r"
```

When a player types `:heart:` in chat, it is automatically replaced with a red heart symbol. Using emojis requires the `ultichat.emoji` permission. The colors in a mapping apply for every player who may use emojis; `ultichat.color` is not needed. That permission only controls whether players can type color codes in chat themselves.

- The color and style apply only to the emoji. The text after it goes back to its previous color, with or without `&r`.
- To show a plain `&` in the replacement text, put a space after it, as in `R & D`. In `R&D`, the `&D` is read as a color code.
- To make an auto-reply match a colored emoji, write the color code in the keyword with `§` and a lower-case letter, for example `§c❤`. `❤` alone only works in `contains` or `regex` mode, and only if the keyword has no text before the emoji.

![A red heart appears between Hi and Sam](/images/modules/ultichat-heart-en.webp "Type Hi :heart: Sam. The name after the heart returns to the original color.")

## Commands

### Admin Commands

Base command: `/uchat`. Requires permission `ultichat.admin`. Usable by both players and console.

| Command | Description |
|---------|-------------|
| `/uchat reload` | Reload all configuration files |
| `/uchat autoreply list` | List all auto-reply rules |
| `/uchat autoreply add <name> <response>` | Add an auto-reply rule (contains mode; the rule name is used as the keyword at first) |
| `/uchat autoreply setkeyword <name> <keyword...>` | Change the keyword to a word or phrase other than the rule name |
| `/uchat autoreply remove <name>` | Remove an auto-reply rule |

Try a temporary rule in the console. Check the keyword with `uchat autoreply list` after each change. The last command removes the rule.

```text
uchat autoreply add ferry Boats leave at noon
uchat autoreply setkeyword ferry dock hours
uchat autoreply remove ferry
```

### Channel Commands

Base command: `/ch` or `/channel`. Requires permission `ultichat.channel`. Both switching and listing are player-only in practice; console receives the players-only refusal.

| Command | Description |
|---------|-------------|
| `/ch list` | List all channels you have permission to join |
| `/ch <channel>` | Switch to a specific channel |

For example: `/ch local`.

> The channel system is controlled by `channels.enabled` in `config/channels.yml`. When disabled, channel commands will be unavailable. **Restart the server** after changing this switch; `/uchat reload` neither enables nor disables the channel commands.

## Permissions

The module registers `ultichat.channel` as granted to all players by default and `ultichat.admin` as operators-only. The other fixed nodes have no registered default grant and are operators-only by default; grant them explicitly to players. For example, grant emoji access to the default player group with LuckPerms:

```text
/lp group default permission set ultichat.emoji true
```

To restrict `/ch`, explicitly deny the channel command permission for the default player group first, then grant it to the groups that should have access:

```text
/lp group default permission set ultichat.channel false
```

| Permission | Description | Default |
|------------|-------------|---------|
| `ultichat.admin` | Admin commands (`/uchat`) | OP |
| `ultichat.channel` | Channel commands (`/ch`) | All players (registered by the module as granted by default) |
| `ultichat.channel.<name>` | Join and use a specific channel (set via `permission` field in channel config) | Varies |
| `ultichat.color` | Type `&` color codes in chat; not needed for the colors of an emoji mapping | OP |
| `ultichat.emoji` | Use emoji shortcodes in chat | OP (grant explicitly to players) |
| `ultichat.spam.bypass` | Bypass anti-spam checks and automatic muting | OP |
| `ultichat.autoreply.bypass` | Bypass auto-reply triggers | OP |

## Soft Dependencies

| Plugin | Purpose |
|--------|---------|
| [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/) 2.12.3 or later | Use `%xxx%` variables in the chat format, channel formats, and join, quit and welcome texts |
| [DiscordSRV](https://github.com/DiscordSRV/DiscordSRV/releases) 1.26.0 or a later 1.x version | Forward player chat to Discord, see [Using DiscordSRV and other forwarders](#using-discordsrv-and-other-forwarders) |

Variables that work in each place:

| Place | Without PlaceholderAPI | With PlaceholderAPI |
|-------|------------------------|---------------------|
| Chat format, channel formats | `{player}`, `{displayname}`, `{message}`, `{world}` | `%xxx%` variables work |
| Join, quit, welcome and first-join texts | `%player_name%`, `{player}`, `{displayname}`, `%online_players%`, `%max_players%` | `%xxx%` variables work |
| Auto-reply responses and commands | `{player}` | `%xxx%` variables are not supported |
| Scheduled broadcasts | None | `%xxx%` variables are not supported |

Without PlaceholderAPI, other `%xxx%` variables are shown as written. `%player_world%` in a chat format is the exception: it still shows the world name.

With PlaceholderAPI installed, UltiChat also offers two variables to other plugins, such as scoreboards:

| Variable | Content |
|----------|---------|
| `%ultichat_channel%` | Name of the player's current channel, such as `global` |
| `%ultichat_channel_display%` | Display name of the player's current channel, with colors, such as `[Local]` |

Both are empty while the channel system is disabled. Restart the server after installing or removing PlaceholderAPI.

## Configuration

UltiChat uses 5 separate configuration files, all located in `plugins/UltiTools/pluginConfig/UltiTools-Chat/config/`.

The values below are the defaults of a new installation. The built-in texts in the files are English, but each player sees them in their own language. A text you have edited is shown to everyone as written. See [Built-in texts and languages](#built-in-texts-and-languages).

### chat.yml - Main Chat Configuration

::: details Show default settings
```yaml
# UltiChat - Main Chat Configuration

# Chat formatting
chat:
  format-enabled: true  # Enable custom chat formatting
  # Chat format, supports PlaceholderAPI variables
  # {player} = player name, {message} = message content, {displayname} = display name, {world} = current world
  format: "&7[&f{world}&7] &f{player}&7: &f{message}"

# Join/quit messages
join-quit:
  join-message-enabled: true  # Enable custom join message
  # Join message format, supports PlaceholderAPI variables
  join-message-format: "&a[+] &e%player_name% &7joined the server"
  quit-message-enabled: true  # Enable custom quit message
  # Quit message format
  quit-message-format: "&c[-] &e%player_name% &7left the server"
  welcome-enabled: true  # Enable welcome message on join (sent only to the joining player)
  # Welcome message lines, one per line
  welcome-lines:
    - "&7========================================"
    - "&6Welcome, &e%player_name%&6!"
    - "&7Online: &f%online_players%&7/&f%max_players%"
    - "&7========================================"
  title:
    enabled: true  # Show title on join
    main: "&6Welcome Back"  # Title main text
    sub: "&7%player_name%"  # Title subtitle
  # First-join broadcast message (visible to entire server), leave empty to disable
  first-join-message: "&6Welcome new player &e%player_name%&6!"

# @Mentions
mentions:
  enabled: true  # Enable @mentions
  format: "&e@{player}&r"  # Mention highlight format, {player} = mentioned player name
  sound: "ENTITY_EXPERIENCE_ORB_PICKUP"  # Sound played when mentioned; leave empty ("") for silence
  self-mention: false  # Allow @self

# Anti-spam
anti-spam:
  enabled: true  # Enable anti-spam
  cooldown: 2  # Minimum interval between messages (seconds, range: 0-60)
  max-duplicate: 3  # Maximum allowed consecutive duplicate messages (range: 1-20)
  duplicate-window: 0  # Seconds, 0-600; 0 has no window expiry, but clears history after 24 hours idle
  caps-limit: 70  # Maximum uppercase letter percentage (0-100, 0 or 100 = no limit; messages under 5 characters are not checked)
  auto-mute:
    enabled: false  # Automatically mute players who trip anti-spam repeatedly
    threshold: 3  # Refusals before a mute (range: 2-20)
    window: 60  # Time window in which refusals are counted (seconds, range: 1-600)
    duration: 30  # Length of the mute (seconds, range: 5-600)
```
:::

**Writing a mention**: use the complete name of an online player with the same upper and lower case, for example `@Alex`. `@alex` or `@Ale` is not highlighted and plays no sound.

![Sam writes a message with @Alex highlighted in yellow](/images/modules/ultichat-mention-en.webp "The mentioned player sees their name highlighted.")

**Mention sound**: prefer Paper names such as `minecraft:ui.button.click`. To see the available names, type `/playsound ` in-game and press Tab. Older names such as `ENTITY_EXPERIENCE_ORB_PICKUP` still work.

**Chat cooldown.** Send two messages in quick succession as a regular player. The second one is blocked if it arrives within the interval set by `anti-spam.cooldown`.

![Chat asks the player to wait before sending another message](/images/modules/ultichat-cooldown-en.webp "The default gap is two seconds. This warning alone does not mean the player is muted.")

**Automatic muting**: off by default. Set `anti-spam.auto-mute.enabled` to `true` and run `/uchat reload` to turn it on; `anti-spam.enabled` must be `true` as well. With the default values, a player whose message is refused by anti-spam for the third time within 60 seconds is muted for 30 seconds. Trying to chat while muted does not extend the time. A mute survives reconnecting and configuration reloads and is cleared by a server restart. It only blocks chat messages, not commands. There is no unmute command: either give that player the `ultichat.spam.bypass` permission for a while, or turn automatic muting off and run `/uchat reload`, which clears the mutes of all players.

### autoreply.yml - Auto-Reply Configuration

::: details Show default settings
```yaml
# UltiChat - Auto-Reply Configuration

autoreply:
  enabled: true  # Enable auto-reply
  cooldown: 10  # Global cooldown after triggering auto-reply per player (seconds, range: 0-300)
  rules:
    server-ip:  # Rule name (unique identifier)
      keyword: "server IP"  # Match keyword; while the rule is unchanged, the Chinese "服务器IP" also triggers it
      response: "Server address: play.example.com"  # Response (string or list)
      mode: contains  # Match mode: contains / exact / regex
      case-sensitive: false  # Case sensitive matching
    rules-info:
      keyword: "rules"  # While the rule is unchanged, the Chinese "规则" also triggers it
      response: "Please check /rules for server rules."
      mode: contains
      case-sensitive: false
```
:::

::: danger Rules can run console commands
This example gives out five loaves every time it matches. A player can claim more after the cooldown. For text alone, remove `commands` and the command below it. Keep administrative actions out of player-triggered rules.
:::

```yaml
autoreply:
  enabled: true
  cooldown: 10
  rules:
    welcome:
      keyword: "new here"
      mode: contains
      case-sensitive: false
      response:  # Multi-line response, {player} = the player who triggered it
        - "&aWelcome to the server, {player}!"
        - "&7Type /help for assistance"
      permission: ""  # Empty means anyone can trigger it
      commands:  # Console commands executed when triggered
        - "give {player} bread 5"
```

Put quotes around every text in `response` and `commands`. Without quotes, YAML changes some values: `007` becomes `7`, `yes` becomes `true` and `12:30` becomes `750`. If a list contains an unquoted date such as `2026-12-25`, the whole list has no effect and the console logs a warning.

YAML reads a text without quotes that contains a colon followed by a space, such as `- say hi: there`, as a key and a value. That item is neither sent nor run; the others are. At startup and on every reload the console names the rule and the position of the item, and `/uchat reload` lists the place as "ignored". Put quotes around it: `- "say hi: there"`.

`response` and `commands` can also be a single value instead of a list: `commands: "say hello"` runs once. If a rule needs no command, leave `commands` out; `commands: none` runs `none` as a command.

`cooldown` starts when a rule matches. Each player has one cooldown shared by all rules. The player must wait for it to end before triggering another auto-reply. You cannot set a separate cooldown for a single rule.

UltiChat waits 2 ticks (usually about 0.1 seconds), sends the reply, then runs the rule's commands. This usually puts the reply below the question. Under heavy server load, the reply may still appear above it.

If the player disconnects immediately after asking, the commands still run. A command targeting that player may fail to find them and have no effect.

**Editing rules with commands**

A command-created rule can answer with a sentence. Use `setkeyword` to match a phrase. New rule names cannot contain dots. Successful commands write only the named rule (`setkeyword` changes only its keyword), keeping other rules and file content. Use a unique name. Add missing keyword lines by hand.

If the rules are written on one line, such as `rules: {one: {keyword: hi, ...}}`, the commands refuse to save: back up the file, put each rule name and each of its settings on its own indented line, then run `/uchat reload`. A failed write rolls back and explains why; if the panel replaces the rule at the same time, check the file and try again.

After deleting `autoreply.yml`, run `/uchat reload` before `add`, or only the new rule is recreated, not the shipped examples. Unrecognised colours, sounds and matching modes log their fallback; an invalid regex never triggers.

### channels.yml - Channel Configuration

::: details Show default settings
```yaml
# UltiChat - Channel Configuration

channels:
  enabled: true  # Enable channel system
  default-channel: global  # Default channel for new players
  channels:
    global:  # Channel name
      display-name: "&f[Global]"  # Channel display name, supports color codes
      permission: ""  # Join permission, empty means open to all
      range: -1  # Distance within the same channel, in blocks (-1 or 0 = unlimited)
      cross-world: true  # Allow cross-world messaging
    local:
      display-name: "&a[Local]"
      permission: ""
      range: 100  # Only players in the same channel and world within 100 blocks can see messages
      cross-world: false  # Same world only
    staff:
      display-name: "&c[Staff]"
      permission: "ultichat.channel.staff"  # Requires permission to join
      range: -1
      cross-world: true
```
:::

Only players **in the same channel** as the sender can see a message; `range` and `cross-world` limit it further. With a `range` above 0, only players in the same world receive it, even if `cross-world` is `true`.

The `permission` of a channel is also checked when messages are sent and received:

- A player who loses the permission of their channel can no longer send or receive there. When they send a message, or would receive one, they are moved to the default channel and told once. The message they were sending is not delivered.
- Getting the permission back does not move them back; they switch with `/ch <name>`.
- If the default channel needs a permission the player lacks, `global` is used if they may use it, otherwise the first channel in the file they may use. The same rule applies when a player joins.
- A player who may use no channel at all can neither send nor receive channel messages.

The `permission` also decides whether DiscordSRV forwards the chat of the channel: with a `permission` it is not forwarded, with an empty one it is forwarded as usual. For the rules and exceptions, see [Using DiscordSRV and other forwarders](#using-discordsrv-and-other-forwarders). If you remove the `permission` to keep forwarding a channel, every player can join it.

Shipped channels set no `format`; their chat lines are the channel display name followed by the global chat format. A channel's own `format` applies only when both `channels.enabled` and `chat.format-enabled` are true. The three channel formats shipped by old versions are not used even if they are still in the file. Custom formats should contain `{player}` or `{displayname}` and `{message}`; `{display}` is the channel display name.

An undefined default channel warns and falls back to an open global channel, then the first permission-free channel in file order. Without one, the undefined name remains and its chat has no world or range filtering. If a reload removes a player's channel, the player is moved to a channel they may use, by the rules in [Channel Configuration](#channels-yml-channel-configuration), and told about it.

### announcements.yml - Scheduled Broadcast Configuration

::: details Show default settings
```yaml
# UltiChat - Announcement Configuration

announcements:
  # Chat message broadcasts
  chat:
    enabled: true  # Enable chat broadcasts
    interval: 300  # Broadcast interval (seconds, range: 1-107374182)
    prefix: "&6[Announcement] &f"  # Broadcast prefix
    messages:  # Broadcast messages, rotated in order
      - "Welcome! Type /help for assistance."
      - "Please follow server rules!"

  # Boss bar broadcasts
  bossbar:
    enabled: false  # Enable boss bar broadcasts
    interval: 60  # Broadcast interval (seconds, range: 1-107374182)
    duration: 10  # Boss bar display duration (seconds, range: 1-60)
    color: BLUE  # Boss bar color: BLUE / GREEN / PINK / PURPLE / RED / WHITE / YELLOW
    messages:  # Broadcast messages
      - "&eWelcome to the server!"

  # Title broadcasts
  title:
    enabled: false  # Enable title broadcasts
    interval: 600  # Broadcast interval (seconds, range: 1-107374182)
    fade-in: 10  # Title fade-in time (ticks, 1 second = 20 ticks, range: 0-100)
    stay: 70  # Title stay time (ticks, range: 1-200)
    fade-out: 20  # Title fade-out time (ticks, range: 0-100)
    messages:  # Broadcast messages, use || to separate title and subtitle
      - "&6Welcome!||&7Enjoy your stay"
```
:::

All three announcement intervals follow the configured values, in seconds, 1-107374182. Reload keeps their cycle position. An invalid interval stops the module from loading at startup; a reload ignores it and keeps the running interval. Other settings with a range, such as the anti-spam numbers, are different: a single value out of range makes the whole reload fail, so correct it and reload again. `/uchat reload` reports partial completion or the failure cause.

### emojis.yml - Emoji Configuration

::: details Show default settings
```yaml
# UltiChat - Emoji Configuration

emojis:
  enabled: true  # Enable emoji shortcodes
  mappings:  # Shortcode to Unicode character mappings
    ":heart:": "\u2764"
    ":star:": "\u2605"
    ":smile:": "\u263A"
    ":sword:": "\u2694"
```
:::

You can add more custom mappings in the format `":shortcode:": "replacement text"`. The replacement text can contain `&` color codes, which color only the emoji; see [Add Custom Emojis](#scenario-5-add-custom-emojis).

### Built-in texts and languages

The announcements, the join, quit and welcome texts, the display names of the shipped channels and the two example replies are built-in texts. A built-in text you have not changed is shown in each player's language, and the text in the configuration file is not rewritten.

- To use your own text, edit the configuration files above. An edited text is the same for all players.
- Change the keyword and the response of an example rule together. Once either is changed, the whole rule follows the file: if you only edit `response`, the only keyword left is the `server IP` in the file, and `服务器IP` no longer triggers it.
- With `language: auto`, the English and the Chinese keyword both trigger an example rule. With a fixed language, only the keyword of that language does.
- Other messages, such as command replies and anti-spam notices, are not in these configuration files. To change them, create `en.yml` in `plugins/UltiTools/pluginConfig/UltiTools-Chat/messages/` as described in [Custom languages](/en/guide/essentials/language).

## Using DiscordSRV and other forwarders

With DiscordSRV:

1. Install 1.26.0 or a later 1.x version.
2. Set this option in its configuration file, so that it does not forward messages refused by anti-spam:

   ```yaml
   UseModernPaperChatEvent: true
   ```

3. Restart the server.

UltiChat only handles Paper's modern chat event. A forwarding plugin that only listens to the old chat event reads messages before UltiChat has checked them, so a message refused by anti-spam may still be forwarded. Forwarders without support for the modern event are not compatible with UltiChat.

### Which channels are forwarded

The channel settings in `config/channels.yml` control whether DiscordSRV forwards player chat; there is nothing else to configure in UltiChat. DiscordSRV's own `DiscordChatChannelMinecraftToDiscord` option and the player's `discordsrv.chat` permission also decide whether a message is forwarded. The rules below apply with `UseModernPaperChatEvent` set to either `true` or `false`.

| Case | Forwarded to Discord |
|------|------|
| The channel has no `permission` or an empty one, such as the shipped `global` and `local` | Yes, as usual |
| The channel has a `permission`, such as the shipped `staff` | No, whoever speaks |
| `channels.enabled: false` | Yes, everything as usual |
| `channels.enabled: true`, but the channel is not defined, or the channel of the message cannot be determined | No |

- To keep forwarding a channel that has a `permission`, remove the `permission`. Every player can then join the channel.
- For about one second after a player leaves a channel that is not forwarded, what they say in another channel is not forwarded either. Each message sent in that time starts the second again. Chat in the game is not affected.
- The channel is the one the player was in when they spoke. Known limitation: when a player switches channels in the same instant as they speak, the server may handle the switch first. The message then counts as spoken in the new channel, both in the game and for forwarding.

If the DiscordSRV version is not suitable, one warning is logged:

- Before 1.26.0: no player chat is forwarded while `channels.enabled` is `true`.
- Without the 1.x API, such as DiscordSRV 2: a channel's `permission` has no effect on it, and it may still forward the chat of every channel.

### Forwarding that channel settings do not control

A channel's `permission` only controls the player chat that DiscordSRV forwards. It does not control the following, so check their settings yourself:

- Other forwarding plugins.
- The console channel of DiscordSRV: it copies the server log, which holds the chat of every channel. Open it only to people who may read them all.
- Alerts in DiscordSRV's `alerts.yml` that a chat event triggers: they read the chat directly, whatever the channel. DiscordSRV enables no such alert by default.

## FAQ

### What if the plugin doesn't work after installation?

Follow these troubleshooting steps:
1. Confirm that UltiTools is 7.8.0 or later and the server runs Paper 26.3 build 258 with Java 25
2. Confirm the JAR file is in `plugins/UltiTools/plugins/` (not the root `plugins/` directory)
3. Restart the server completely (not `/ul reload` -- new module installations require a full restart)
4. Check the console log for any UltiChat-related error messages

### Config changes not taking effect?

Run `/uchat reload` to reload the configuration. If changes still don't apply, check your YAML formatting -- indentation must use spaces (not tabs), and there must be a space after colons. `channels.enabled` is the exception: it needs a server restart.

### How to set up permissions?

UltiChat permissions are managed through your permission plugin (e.g., LuckPerms, PermissionsEx, etc.). For example, with LuckPerms:

```
/lp group default permission set ultichat.channel true
/lp group admin permission set ultichat.admin true
/lp group admin permission set ultichat.channel.staff true
```

### PlaceholderAPI variables not resolving?

First check that the variable is in a place that supports it: scheduled broadcasts and auto-replies do not resolve PlaceholderAPI variables. See [Soft Dependencies](#soft-dependencies).

Then make sure PlaceholderAPI 2.12.3 or later is installed and the corresponding expansion is downloaded. For example, to use `%player_health%`, run `/papi ecloud download Player` to install the Player expansion, then `/papi reload` to enable it. To show the world name, use `{world}`; it needs no expansion.

### Messages still visible server-wide after switching channels?

Each message is only visible to players in the same channel. On a new server, players start in `global`. Once they switch channels, they stop receiving Plaza messages. If messages are still visible server-wide after switching to another channel, check:

- Whether `channels.enabled` is `true` in `config/channels.yml`. A change to this switch needs a server restart.
- Whether the other players are in this channel too. With a `range` of `-1` or `0`, distance is unlimited, but `cross-world: false` still restricts chat to one world. Set it to a specific number (e.g., `100`) to limit the range.

### Regex auto-reply not working?

First test with an account that is **not an operator**; operators do not trigger auto-replies by default.

Then ensure `mode` is set to `regex` and the regular expression syntax is correct. A common mistake is forgetting to escape special characters: to match a literal `.`, write `\\.` inside double quotes and `\.` inside single quotes. Try a phrase that should match and one that should not.

### Anti-spam falsely blocking normal players?

Adjust the anti-spam parameters in `config/chat.yml`:
- Lower the `cooldown` value (e.g., from 2 to 1)
- Increase the `max-duplicate` value (e.g., from 3 to 5)
- Grant trusted players the `ultichat.spam.bypass` permission

Test the result with an account that is **not an operator**; operators are not limited by anti-spam by default.

## Upgrading an older installation

1. Stop the server and back up the UltiChat JAR and the `plugins/UltiTools/pluginConfig/UltiTools-Chat/` directory.
2. **Check all applicable warnings below before starting the server**, especially console commands and chat forwarding. Update UltiTools first, then replace the UltiChat JAR.
3. If you edited texts in `lang/`, move them by hand to `plugins/UltiTools/pluginConfig/UltiTools-Chat/messages/<language>.yml`. UltiTools 7.x no longer reads `lang/`. The [migration notes](https://github.com/UltiKits/UltiChat/blob/v4.0.7/docs/migration-6x-to-7x.md) list the old texts and their new keys.
4. If you use DiscordSRV or another chat forwarder, check the settings in [Using DiscordSRV and other forwarders](#using-discordsrv-and-other-forwarders).
5. After the checks, start the server. Check `/ul list`, the auto-reply rules and console warnings.

::: warning Upgrading from 4.0.5 or earlier with your own auto-reply rules: check config/autoreply.yml first
**Console commands that never ran may start to run.** Before you upgrade, read through the `commands` of every rule and delete the ones you do not want:

- **`commands` with a single value instead of a list**, such as `commands: say hello`: it used to be ignored and now runs.
- **Placeholders such as `commands: none` or `commands: no`**: they now run as a command too. If a rule needs no command, delete its `commands` key.
- **An item without quotes that contains a colon and a space**, such as `- say hi: there`: it used to stop the items after it. Now only that item is skipped, and the commands after it run. If it is in `response`, the reply lines after it and all commands of that rule now work as well. To have the item itself sent or run, put quotes around it: `- "say hi: there"`.

After the upgrade and the first start, look for warnings about auto-reply rules in the console.
:::

::: warning Upgrading from 4.0.4 or earlier with DiscordSRV: check your channels and the DiscordSRV version first
- **Channels with a `permission`, including the shipped `staff`**: their chat is no longer forwarded to Discord. To keep forwarding a channel, remove its `permission`, but every player can then join it. Otherwise use something other than DiscordSRV's chat forwarding for it.
- **DiscordSRV before 1.26.0**: no player chat is forwarded any more while `channels.enabled` is `true`. Update DiscordSRV to 1.26.0 or a later 1.x version.
- **A DiscordSRV without the 1.x API, such as DiscordSRV 2**: a channel's `permission` has no effect on it, and it may still forward the chat of every channel. Only one warning is logged. Use 1.26.0 or a later 1.x version.
- **`channels.enabled` is `true`, but the channel players are in is not defined, for example because `channels.channels` is empty**: their chat is no longer forwarded. Define the channel, or set `channels.enabled` to `false`.
- **Messages that were already forwarded**: they stay in Discord. Delete the ones that should not be read there yourself.
:::

::: warning Upgrading from 4.0.3 or earlier: check two files first
**`config/emojis.yml`**

- If a mapping has no `&r`, its color no longer carries on into the text after the emoji. If you used that to color the rest of the message, it stops working.
- A plain `&` straight before `0`-`9`, `a`-`f`, `k`-`o` or `r` (upper or lower case) is read as a color code. In `R&D`, for example, the `&D` is no longer shown. There is no way to escape it; put a space after the `&`: `R & D`.

**`config/autoreply.yml`**

- An unquoted number or `yes`/`no` in a `response` or `commands` list used to stop the replies and commands after it. They are now sent and run. Read these rules one by one, above all the `commands`, which the console runs, and delete what you do not want to run.
- A rule whose keyword holds the color code of a mapping, such as `&c❤`, no longer triggers. Change the `&` to `§` and use lower-case letters: `§c❤`.
:::

When you upgrade from 4.0.2 or earlier, also look at `channels.default-channel` in `config/channels.yml`. If it names a channel that needs a permission, players without that permission are now placed in another channel they may use. To let them into the default channel, grant the permission or choose a default channel without one.

Also when you upgrade from 4.0.2 or earlier, check `config/autoreply.yml`: if a `response` or `commands` list has an empty item (only a `-`), the replies and commands after it did not run before. They are now sent and run. Delete the ones you do not want before you upgrade.

Do not overwrite your existing file with a complete example. The first start adds missing settings, such as `anti-spam.auto-mute` (off by default), and keeps your values. An existing `chat.format` is not changed either; edit it yourself to use `{world}`.

When you upgrade from 1.0.0, the old `duplicate-window: 60` in your file really applies and makes slow repeats easier to pass. Set it to `0` and run `/uchat reload` for counting without window expiry; history still clears after 24 hours idle. Reconnecting resets neither anti-spam history nor the auto-reply cooldown. The old `anti-spam.mute-duration` has no effect, and removing it silences its warning; automatic muting is controlled only by `anti-spam.auto-mute`.

## Changelog

See the [GitHub releases](https://github.com/UltiKits/UltiChat/releases) for the full notes.

### v4.0.7 (2027-01-02)

Auto-replies now appear below the player's question. Under heavy server load, the reply may still appear above it.

- When a rule matches, UltiChat waits 2 ticks (usually about 0.1 seconds), sends the reply, then runs the rule's commands. The cooldown starts when the rule matches.
- If the player disconnects immediately after asking, the commands still run. A command targeting that player may fail to find them and have no effect.

See the [4.0.7 release](https://github.com/UltiKits/UltiChat/releases/tag/v4.0.7) for the full notes.

### v4.0.6 (2026-12-25)

If you wrote auto-reply rules, go through the checks in [Upgrading an older installation](#upgrading-an-older-installation) before upgrading: console commands that never ran may start to run.

- `commands` of an auto-reply rule with a single value, such as `commands: say hello`, now runs once. It used to be ignored without a message. Placeholders such as `commands: none` run as a command too.
- An item in a `response` or `commands` list that YAML does not read as text, such as `- say hi: there` without quotes, is skipped on its own and no longer stops the items after it. In `response` it also used to stop the rule's commands and its cooldown.
- At startup and on every reload, the console names every skipped item, and `/uchat reload` lists the places.
- If the whole value of `response` is a key and a value, such as `response:` with `Note: hi` below it, players no longer receive `{Note=hi}`. Nothing is sent, and the console names the rule.

Full notes: [4.0.6 release](https://github.com/UltiKits/UltiChat/releases/tag/v4.0.6).

### v4.0.5 (2026-12-25)

If you use DiscordSRV, go through the checks in [Upgrading an older installation](#upgrading-an-older-installation) before upgrading.

- A channel's `permission` also applies to DiscordSRV: chat in a channel with a `permission` is no longer forwarded to Discord. Channels without one are forwarded as before, and so is all chat while `channels.enabled` is `false`.
- While `channels.enabled` is `true`, a message whose channel is not defined or cannot be determined is not forwarded.
- For about one second after a player leaves a channel that is not forwarded, what they say in another channel is not forwarded either.
- DiscordSRV has to be 1.26.0 or a later 1.x version. An older one forwards no player chat while `channels.enabled` is `true`.
- Other forwarding plugins, the console channel of DiscordSRV and chat alerts in its `alerts.yml` are not controlled by channel settings. See [Forwarding that channel settings do not control](#forwarding-that-channel-settings-do-not-control).

Full notes: [4.0.5 release](https://github.com/UltiKits/UltiChat/releases/tag/v4.0.5).

### v4.0.4 (2026-12-25)

Before upgrading, go through the checks in [Upgrading an older installation](#upgrading-an-older-installation).

- Color codes in an emoji mapping apply for every player who may use emojis; `ultichat.color` is no longer needed.
- The color of an emoji ends with the emoji, also when the mapping has no `&r`.
- In a mapping such as `R&D`, the `&D` is read as a color code. Write `R & D`.
- `&c❤` in an auto-reply keyword no longer matches. Write `§c❤`.
- An unquoted number or `yes`/`no` in the `response` and `commands` lists of an auto-reply is used as text and no longer stops the replies and commands after it.

Full notes: [4.0.4 release](https://github.com/UltiKits/UltiChat/releases/tag/v4.0.4).

### v4.0.3 (2026-12-25)

- A player who loses the permission of their channel can no longer send or receive there; they are moved to the default channel and told once.
- If the default channel needs a permission the player lacks, a channel they may use is chosen instead of the default channel.
- `/uchat autoreply list` marks a rule without content, such as `foo: ~`, as one that never replies, and lists the rules after it.
- An empty item in a `response` or `commands` list is skipped and no longer stops what follows.

Full notes: [4.0.3 release](https://github.com/UltiKits/UltiChat/releases/tag/v4.0.3).

### v4.0.2 (2026-12-24)

- A join or quit message that another plugin has cleared stays cleared; UltiChat no longer puts its own message back, and a player whose join message is cleared gets no first-join broadcast. If another plugin clears all join and quit messages, turn that off in the other plugin to see UltiChat's messages.
- The online count in the welcome message and the welcome title covers only the players the joining player can see, that player included.

### v4.0.1 (2026-12-24)

- Mentioning a player you cannot see, for example a vanished one, no longer highlights the name. It looks the same as the name of a player who is offline. The mentioned player still hears the sound.

### v4.0.0 (2026-12-23)

- Requires UltiTools 7.8.0 or later. Upgrade UltiTools before replacing the module JAR.
- Chat formats and channel formats accept `{world}`, which needs no PlaceholderAPI. New installations use it by default; existing configuration files are not changed.
- A mention has to be the complete name of an online player. With Bob online, `@Bobby` is no longer highlighted and plays no sound for Bob.
- Without PlaceholderAPI, `%player_world%` in a chat format shows the sender's world instead of the variable itself.
- PlaceholderAPI variables placed after `{player}` or `{message}` are now filled in.
- If the rules in `autoreply.yml` are written on one line, `/uchat autoreply add` and `setkeyword` refuse to save. See [Upgrading an older installation](#upgrading-an-older-installation) for what to do.

### v3.0.0 (2026-12-06)

- Requires Paper 26.3, Java 25 and UltiTools 7.1.0 or later. If you use PlaceholderAPI, it must be 2.12.3 or later.
- New: automatic muting (`anti-spam.auto-mute`), off by default.
- New: the variables `%ultichat_channel%` and `%ultichat_channel_display%`.
- Built-in announcements, join, quit and welcome texts, channel display names and example replies are shown in each player's language, and the configuration files are no longer rewritten. An example rule whose keyword or response was edited follows the configuration exactly.
- Only Paper's modern chat event is handled. DiscordSRV needs `UseModernPaperChatEvent: true`; forwarders without support for the modern event are not compatible.
- `lang/` is no longer read. Move edited texts by hand to `messages/<language>.yml`.
- The mention sound accepts names such as `minecraft:ui.button.click`; older names still work.
- Removed the Vault soft dependency, which had no use.
- The channel formats shipped by old versions stay in `channels.yml` instead of being deleted, and are not used.

### v2.0.0 (2026-10-21)

This entry describes the behavior of 2.0.0 when it was released. The parts about `lang/` and rewritten built-in texts apply to UltiTools 6.x only.

#### Changed

- Requires UltiTools-API 6.3.0 or later. The module's `api-version` rises from `620` in the
  released `v1.0.0` to `630`; an older framework refuses to load it.

- `plugin.yml` now declares `identify-string: ultichat`, the key of this module's entry in the
  UltiCloud catalogue. The framework's update check and `/upm update` skip a module that does not
  declare it, so this module now takes part in both: a later published version carrying the same key
  is reported at startup and can be installed with `/upm update` (UltiKits/UltiTools-Reborn#474).
  An older framework refuses the module with a warning that the UltiTools version is outdated (the
  refusal names the module by its `plugin.yml` `name:`, `UltiTools-Chat`).

- `/uchat autoreply add <name> <response...>` takes the rest of the line as the response, and
  `/uchat autoreply setkeyword <name> <keyword...>` the rest of the line as the keyword, so a rule
  created by command can answer with a sentence and match a phrase. Both took a single word, and a
  longer line was refused with the usage text (UltiKits/UltiChat#26).

- Message and title settings in `config/announcements.yml`, `config/chat.yml`,
  `config/channels.yml` and `config/autoreply.yml` -- the announcements, the join/quit messages,
  the shipped channels' display names and the two example auto-reply rules -- are written in the
  server's language when the module starts, and the file is what the module shows; previously they
  were fixed English text, so `language: zh` had no effect on them. A setting that is still
  built-in text -- in any language, or a default an earlier version shipped -- follows
  `language`: it is rewritten when the module starts or after `/ul reload`. A setting you edited is
  kept. To keep a built-in text but stop it following `language`, change at least one character. An
  example auto-reply rule counts as built-in only while its keyword and response together are one
  language's built-in pair; a rule where either was edited is yours. Edit these settings in the
  config files: an edit of the extracted language file does not change them, and released versions
  never read them from it. A changed `language` is picked up at a restart or a full `/ul reload`,
  not by a single-module reload such as `/uchat reload` or `/ul reload UltiChat`
  (UltiKits/UltiChat#18).

- The three channel formats earlier versions shipped (`{display}&f: {message}`,
  `{display}&7: {message}`, `&c[Staff] &f{player}&7: {message}`) are now removed from
  `config/channels.yml` when the module starts, so the file matches what the chat shows; the chat
  line is unchanged (UltiKits/UltiChat#16, #18).

- `anti-spam.duplicate-window` in `config/chat.yml` now takes effect. It was documented as the
  duplicate-detection time window but never read: a message counted as a duplicate when the
  player's last `anti-spam.max-duplicate` accepted messages were all the same text, however long
  ago they had been sent. It now means: `0` -- the new declared default -- is no window-based expiry,
  that old counting rule, but a player's duplicate history is cleared after 24 hours without
  messages (a memory bound; see the UltiKits/UltiChat#40 entry below); a positive value (up to
  600) is a window in seconds, and a retained copy older than it stops counting. The allowed range is now 0-600 (it was 10-600). **Upgrade consequence:** a
  server that ran an earlier version already has `duplicate-window: 60` in its own file (the
  framework wrote the old default there), and that 60 now applies, so duplicate detection on such a
  server is more permissive than before the upgrade: with the default `max-duplicate: 3`, the same
  message sent three times is refused on the fourth only if the first of those three is at most 60
  seconds old. At module start and on every reload, any window above 0 is announced with one
  warning naming the file, the key and the value; set it to `0` and run `/uchat reload` to restore
  the previous duplicate-counting rule (UltiKits/UltiChat#14).

- A channel format you edited before this version now takes effect. Channel formats were never
  applied before, so an edit -- for example recolouring the shipped `{display}&f: {message}` to
  `{display}&e: {message}` -- showed nothing; it is no longer one of the three formerly shipped
  strings, so it now applies as written, and a format without `{player}` or `{displayname}` shows
  no sender name, one without `{message}` no message text. At module start and on every reload,
  each channel whose format is in effect and lacks one of those gets one warning naming the file,
  the channel, and what to add (UltiKits/UltiChat#16).

#### Removed

- The language-file entries `spam_muted` and `no_permission` from `lang/en.json` and
  `lang/zh.json`: no code ever displayed them. Players are never muted automatically (automatic
  muting is requested as a feature in UltiKits/UltiChat#30), and a permission refusal comes from
  UltiTools' own translated message.

- Removed the automatic-mute setting `anti-spam.mute-duration` from `config/chat.yml`. Automatic
  muting was documented but never happened: the code that would have muted a player was never
  called, so no player was ever muted, whatever the setting said. Anti-spam behaves exactly as
  before -- a message that trips the cooldown, duplicate or capital-letter check is refused, and
  the player can send the next acceptable message as usual. An upgraded server that still has the
  key in its own file gets one warning at module start and on every reload, naming the file and the
  key; delete the key to silence it. Removing the setting is not a rejection of automatic muting:
  it is requested as a feature in UltiKits/UltiChat#30 (UltiKits/UltiChat#15).

#### Fixed

- `/uchat autoreply add`, `setkeyword` and `remove` now write exactly the rule they name into
  `config/autoreply.yml` - `remove` removes it - and nothing else: every other rule, one an operator added
  or edited by hand while the server ran included, and every other line of the file stay byte for byte. `add`
  refuses a name the file already holds (`Rule '<name>' already exists.`), one an operator added by hand since the
  last reload included; `setkeyword` writes only that rule's keyword, so a hand edit of its response stays, and
  writes nothing when the operator deleted the rule by hand (the replies are described under
  UltiKits/UltiChat#51 below). A rule name is read whole, dots included. Before, the
  commands saved the whole configuration: against the framework's 6.3.0 write rules a rule edited by hand was
  then not changed or removed while the command reported success, and a write the framework refused was
  reported as success. Now a refused write rolls the change back and is answered
  `Rule '<name>' was not saved: <reason>. The change was rolled back; fix config/autoreply.yml as the server
  log says, then run the command again.` The module's own line about an overwritten operator edit, and the
  framework's overwrite warning that replaced it earlier in this release (UltiTools-Reborn#527), are gone:
  nothing the operator wrote is overwritten any more (UltiKits/UltiChat#50).

- `/uchat autoreply add` and `setkeyword` now ask the framework whether `config/autoreply.yml` holds the
  rule, on the same read of the file as the write (the framework's `MUST_BE_ABSENT` and `MUST_BE_PRESENT`
  write conditions), instead of reading the file a second time inside the module. A valid file is no longer
  refused: `add` writes the rule when the file has no `autoreply` section, no `rules` key, `rules:` left empty,
  `rules: {}`, only comments, or the settings in the flat `"autoreply.rules":` form. Before, the command
  answered `config/autoreply.yml cannot be read as it is now. Run /uchat reload`, and the advice did not help,
  because the file was the same after a reload. A rule an operator wrote by hand since the last reload is still
  never replaced (`Rule '<name>' already exists.`; an entry holding only `~` counts as a rule of that name).
  `setkeyword` on a rule the operator deleted, or whose entry has no `keyword:` line, writes nothing and
  answers `Rule '<name>' has no keyword line in config/autoreply.yml (...), so nothing was saved`; give such a
  rule its first keyword by editing the file. A file the framework cannot read or parse is answered with the
  framework's reason (`Rule '<name>' was not saved: <reason>. The change was rolled back; ...`). A refused or
  failed write now rolls the in-memory rule set back whatever the failure was; before, only an `IOException`
  did. **Changed:** a file the operator deleted while the server runs holds no rule, so `add` now creates it
  holding only the new rule (nothing the operator wrote is overwritten); `setkeyword` still writes nothing.
  After deleting `config/autoreply.yml`, run `/uchat reload` before `/uchat autoreply add`: otherwise the file
  holds only the new rule and the shipped `server-ip` and `rules-info` example rules do not come back
  (UltiKits/UltiChat#51).

- `/uchat reload` now reports what the framework's reload reported. A reload the framework finished
  partially is answered with the parts that did not reload, and one that failed with its cause; the
  reply `UltiChat configuration reloaded.` is only sent when every part reloaded. Before, the reply was
  always success, and a failing reload surfaced as an unhandled error (UltiKits/UltiChat#48).

- After `/uchat reload` or `/ul reload`, a player who had switched into a channel that was removed
  from `channels.channels` is moved to the channel new players land in (see the
  `channels.default-channel` entry below: one that needs no permission) and told in one line. Before,
  the player kept the removed channel: their chat had no range or world limit among only the players
  holding that name, it no longer reached anyone else, and nothing was logged (UltiKits/UltiChat#45).

- A `channels.default-channel` that names no channel defined under `channels.channels` is now named in
  the console when the module starts and on every reload (while channels are enabled), together with
  the channel new players are placed in instead: `global` if it is defined and needs no permission,
  otherwise the first channel in the file that needs none (a channel `/ch` would refuse them is never
  chosen). Before, the setting was accepted without a word and new players were placed in a channel
  that does not exist. With no such channel, new players are all placed in the one undefined channel
  and the warning says so (UltiKits/UltiChat#44).

- With PlaceholderAPI installed, the join, quit and welcome texts now show the module's own
  `%online_players%` and `%max_players%` as numbers. The shipped welcome line showed them as the
  literal tokens, because the text went to PlaceholderAPI first and no expansion provides them. The
  module's own placeholders are now filled first, in one pass, and PlaceholderAPI runs on the result;
  a nickname that contains a `%token%` is still shown as written. The module's `{player}` and
  `{displayname}` are filled in these texts too; with PlaceholderAPI installed they stayed literal
  (UltiKits/UltiChat#42).

- At `anti-spam.duplicate-window: 600` a repeat sent exactly 600 seconds after the newest of a
  player's retained copies is now refused as a duplicate, as the window says; the history was dropped
  one millisecond too early, so that repeat was accepted. The cooldown comparison was checked in the
  same pass and already agrees with its own cleanup (UltiKits/UltiChat#41).

- A configuration value UltiChat cannot use is now named in the console when the module starts and
  on every reload, with what it does instead: an `announcements.bossbar.color` that is no boss-bar
  colour (blue is used), a `mentions.sound` that is no sound (the default sound now plays; it played
  nothing), an auto-reply rule `mode` other than `contains`, `exact` or `regex` (the rule matches as
  `contains`), and an auto-reply regular expression that does not compile (the rule never fires).
  Each of these used to happen silently.

- Anti-spam and auto-reply cooldown history now expires by elapsed time rather than by leaving
  the server. Reconnecting does not reset either history, so it cannot be used to bypass these
  checks. Cooldown checks discard history once it is 60 seconds old; duplicate history is cleared after
  more than 600 seconds without an accepted message while `anti-spam.duplicate-window` is positive,
  or after more than 24 hours while it is `0`. Auto-reply cooldown history expires after 300
  seconds. Expired records are also swept once a minute, so players who stop chatting do not
  leave records for the lifetime of the server. Concurrent chat processing no longer loses a
  freshly recorded duplicate-history entry during expiry, and each chat message or matching
  auto-reply no longer scans every tracked player (UltiKits/UltiChat#20, #34, #40).

- A chat format using `{displayname}` inserts the player's display name as written. The name was put
  into the format before `{message}` and PlaceholderAPI were filled, so a nickname containing
  `{message}` repeated the message, and one containing a PlaceholderAPI placeholder such as
  `%server_name%` was expanded as if the operator had written it. Colour codes in the name still show
  as colour. The shipped `chat.format` uses `{player}` and was not affected (UltiKits/UltiChat#32).

- Messages show an apostrophe once: `Auto-reply rule 'greet' added.`, `You don't have permission for
  channel staff.` Language entries wrote every apostrophe doubled, and players saw both. The jar's
  text is corrected, and a doubled apostrophe in a language file an earlier version extracted onto
  the server is shown as one too (UltiKits/UltiChat#37).

- The `/ch` channel list shows a channel's display name exactly as configured, and the join, quit and
  welcome lines (without PlaceholderAPI) insert a player's display name exactly as it is. A value
  containing a later placeholder, such as `{1}` or `%online_players%`, was rewritten by it.

- `/uchat autoreply list` and `/uchat autoreply setkeyword` show a rule name, keyword or response
  exactly as written. A value containing `{1}`, `{2}` or `{3}` was rewritten by the placeholders
  filled after it, so the line showed text the rule does not have (UltiKits/UltiChat#39).

- A `/uchat autoreply add`, `setkeyword` or `remove` whose save coincides with a panel update of the
  auto-reply rules now says the change did not take effect ("...the panel replaced the auto-reply rules
  while it was being saved. Run the command again."). The panel's update replaces the whole rule set,
  so the command's change was neither active nor saved, yet the command reported success. The panel's
  rules are kept as the panel wrote them (UltiKits/UltiChat#29).

- `/uchat autoreply add` refuses a rule name containing `.` and says why. The configuration file
  stores a rule under its name as a path, so `my.rule` was split into two keys when the file was
  written: the rule was renamed to `my` and never fired, while the command reported it added
  (UltiKits/UltiChat#25).

- The anti-spam refusals now follow the `language` setting. The cooldown, duplicate and
  too-many-capitals refusals were fixed Chinese text in every language although the language files
  already carried them; they now come from `spam_cooldown`, `spam_duplicate` and `spam_caps`
  (`Please wait before sending another message.`, `Stop sending duplicate messages!`,
  `Please reduce the amount of uppercase letters.` under `language: en`), shown in red. Under
  `language: zh` the wording is the language file's, which differs slightly from the old fixed text
  (UltiKits/UltiChat#18).

- `language: zh` now applies to what was fixed English text: the `/ch` and `/uchat` help, the
  players-only refusal of `/ch` from the console, the two commands' descriptions (shown by `/help`),
  and the console lines about a channel format missing a sender or message token, an applied
  `anti-spam.duplicate-window`, a key this version no longer reads and a failed `config/autoreply.yml`
  save. Their English wording is unchanged.

- The announcement interval settings `announcements.chat.interval`, `announcements.bossbar.interval`
  and `announcements.title.interval` in `config/announcements.yml` now take effect. They were
  documented but never read: the announcements always ran every 300, 60 and 600 seconds
  respectively, whatever the file said. The values are in seconds, with the same defaults (300 / 60
  / 600), so a server that never changed them sees no difference; a server that did now gets the
  interval it configured -- **including a value edited before this upgrade, which had no effect
  until now and starts applying the first time this version loads**. The old accepted range of 10 to
  3600 seconds is gone: the range is now the framework's, 1 second to about 3.4 years, so an
  interval of 1 to 9 seconds (which the old range rejected) and one above an hour are both
  accepted and take effect -- `interval: 1` on the chat announcement sends a line every second.
  A changed value takes effect at `/ul reload` (or `/uchat reload`) without
  a restart, keeping each announcement's place in its cycle -- the next one comes one new interval
  after the last, or on the next tick if that moment has already passed. A value below 1 second (or
  above about 3.4 years) stops the module from loading at startup with a message naming the key;
  on a reload it is ignored with a warning and the running interval is kept. This uses the
  framework's config-bound timers (UltiKits/UltiTools-Reborn#531), so this version needs UltiTools
  6.3.0 or later and declares `api-version: 630` (UltiKits/UltiChat#13).

- A channel's own `format:` in `config/channels.yml` now applies to its members' chat lines, while
  both `channels.enabled` and `chat.format-enabled` (in `config/chat.yml`) are true -- the defaults;
  with either off, no channel format is used, as before. It was
  documented but never used: every channel's line was the global `chat.format` with the channel's
  display name in front, and that is still what a channel without its own format gets. In a
  channel format, `{display}` is replaced by the channel's display name, alongside `{player}`,
  `{displayname}` and `{message}`. The channels shipped with this module no longer set a format.
  **Upgraded servers:** earlier versions wrote three formats into every server's `channels.yml`
  (`{display}&f: {message}` for global, `{display}&7: {message}` for local,
  `&c[Staff] &f{player}&7: {message}` for staff); two of them contain no player name. A format
  exactly equal to one of those three strings is removed from `channels.yml` when the module
  starts, so an upgraded server's chat looks exactly as before and its file says so. The cost: none
  of those three exact strings can be chosen on purpose -- change any single character (for
  example, add a space) and the format counts as your own and takes effect (UltiKits/UltiChat#16,
  #18).

- Auto-reply rules changed with `/uchat autoreply add`, `/uchat autoreply setkeyword` and
  `/uchat autoreply remove` are now written to `config/autoreply.yml` as the command runs, so they
  survive `/uchat reload` and `/ul reload`; previously only a clean server stop saved them, and
  either reload silently discarded every rule change made since that stop. If the file cannot be
  written, the rule set is left exactly as it was and the sender is told the rule could not be
  saved instead of being told it was added, changed or removed. Only the rule the command names is
  written; see UltiKits/UltiChat#50 above for what happens to the rest of the file
  (UltiKits/UltiChat#17).

- Uninstalling this module (`/upm uninstall UltiTools-Chat`) now really removes its commands
  (`/uchat`, and `/ch`/`/channel` when channels are enabled) and stops its chat, join/quit, channel and
  auto-reply listeners from firing. Previously this
  module's empty unload method replaced the framework's, so after `/upm uninstall` its commands and
  listeners stayed active until the server restarted (UltiKits/UltiChat#23).

### v1.0.0 (2026-02-18)

- Added: Auto-reply system with contains/exact/regex matching modes, multi-line responses, and console command triggers
- Added: Custom chat formatting with PlaceholderAPI variable support and color codes
- Added: Join/quit message customization including join messages, quit messages, welcome text, welcome titles, and first-join broadcasts
- Added: Scheduled broadcast system supporting chat messages, boss bar, and title display modes
- Added: @mention feature with highlight formatting and sound notifications
- Added: Chat channel system with global/local/custom channels, range limits, and cross-world control
- Added: Anti-spam with message cooldown, duplicate detection, and uppercase limits (this version also listed automatic muting, but it had no effect; it is available since 3.0.0)
- Added: Custom emoji shortcodes replaced with Unicode characters
