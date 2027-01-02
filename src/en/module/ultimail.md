# UltiMail - In-Game Mail System

UltiMail lets players leave messages and items for each other, even when the recipient is offline. Reading a message and collecting its items are separate actions.

<div class="module-gallery">

![Six messages with two unread and claim markers on some rows](/images/modules/gallery/ultimail-1-inbox-en.webp "The inbox marks unread messages and attachments waiting to be claimed.")

![Oak logs, lanterns and emeralds below Luna’s letter](/images/modules/gallery/ultimail-2-read-en.webp "The button below Luna’s letter claims all three stacks at once.")

![Three stacks in the attachment area and a paper icon in the bottom row](/images/modules/gallery/ultimail-3-attach-en.webp "Selecting multiple stacks with /sendmail requires ultimail.admin.multiattach, granted to operators by default.")

</div>

::: warning Upgrading from an older version?
Read [Upgrading](#upgrading) first. Stop the server and make a backup before you upgrade.
:::

## Feature Overview

Players can check their inbox and sent mail in game. By default, a clickable reminder appears after login if there is unread mail. Administrators can send a broadcast or invite offline players back with an in-game letter.

## Installation

Install [UltiTools](https://github.com/UltiKits/UltiTools-Reborn/releases/latest) 7.15.0 or later. Choose one method.

- **In game as an operator** run `/upm install ultimail`. UPM selects a compatible version. Check `/upm pending` and restart.
- **Manually** stop the server, put the JAR from the [UltiMail release page](https://github.com/UltiKits/UltiMail/releases/latest) in `plugins/UltiTools/plugins/`, then start the server.

Run `/ul list` and look for `UltiMail` and its version (5.1.1 here). Replacing the JAR always requires a restart.

## Quick Start

Use two regular players, Alex and Steve. Steve must have joined this server before. Grant [mail permissions](#permissions) first.

### Send and read a message

1. Alex types `/sendmail Steve Thanks`. Wait for the prompt before typing the body. If you see `Looking up player Steve...`, the lookup is still running. An unknown name stops the send.
2. Alex types `Meet at spawn` in chat, without a slash. This sends the message. Type `cancel` instead to stop. The default 10-second cooldown starts after a successful send.
3. Steve runs `/mail inbox`. Find **Thanks** from Alex and check its number. If it is 1, run `/mail read 1` and check for `Meet at spawn`. Alex can check `/mail sent`.

### Send and collect an attachment

1. Alex holds one apple in the main hand and types `/sendmail Steve Snack attach`. Do not swap items while the server looks up Steve. A change cancels the send.
2. When prompted, check the apple has left your hand. Type `Apple` in chat. A regular sender hands over **the entire stack**. Players with `ultimail.admin.multiattach` get the [item selector](#attachments-and-attached-commands) instead.
3. Steve runs `/mail inbox` again. Find **Snack**, check its number, read it and leave one slot empty. If it is 1, run `/mail claim 1`. Verify the apple in the inventory and the claimed status in the inbox. A second attempt gives no extra apple.

**Use the number from your latest `/mail inbox` list.** New mail can change the order when you refresh. List again after reconnecting. If the inventory is full, [make room and retry](#q-what-if-my-inventory-is-full-when-claiming-attachments). If delivery is uncertain, check the log before sending a replacement.

![Alex types Apple at the prompt and sees Mail sent to Steve!](/images/modules/ultimail-sent-en.webp "Apple is the message text. The attachment came from Alex’s main hand.")

![Steve sees Snack as message 1 with a prompt to run /mail claim 1 below the text.](/images/modules/ultimail-letter-en.webp "Reading leaves the apple attached. Use the number from the current inbox.")

### Read mail on screen

Run `/mail read` without a number.

Select a message to read it. Opening an inbox message marks it as read and triggers pending commands. Choose **Claim attachments** separately to collect items. Players who load the [server resource pack](/en/guide/essentials/module#dialog-panel) see the panel shown at the top of this page. Without it, a plain dialog offers the same actions.

The inbox and sent mail panels widen the name column for long names on each page. Hover over a row to see the full name.

In both the inbox and sent mail, the message panel currently shows attachments without custom names in English. Hover to see the item name in your client language.

If your client cannot display dialogs, use `/mail inbox` for message numbers, then `/mail read <index>` or `/mail claim <index>` to read or collect items. Reading a message marks it as read and runs pending commands without confirmation. `/mail sent` lists sent mail. Reading sent messages in full requires dialogs.

## Commands

### Player Commands

These commands can only be run by players in the game.

| Command | Description |
|---------|-------------|
| `/mail` | Show help information |
| `/mail inbox` | View inbox as text list |
| `/mail read` | Open inbox GUI |
| `/mail read <number>` | Read a specific mail by number (run `/mail inbox` first) |
| `/mail sent` | View sentbox as text list; there is no command to delete mail from the sentbox |
| `/mail sentgui` | Open sentbox GUI |
| `/mail claim <number>` | Claim item attachments from a mail (run `/mail inbox` first) |
| `/mail delete <number>` | Delete a mail (run `/mail inbox` first; must claim attachments first) |
| `/mail delall` | Delete all mail (skips mail with unclaimed attachments) |
| `/mail delread` | Delete all read mail (skips mail with unclaimed attachments) |
| `/sendmail <player> <subject>` | Send a text mail (enters content input mode) |
| `/sendmail <player> <subject> attach` | Send mail with item attachment |

For example: `/mail read 3`, `/mail claim 1`, `/sendmail Steve Hello`, `/sendmail Steve Gift attach`.

Command aliases: `/mail` and `/inbox` are equivalent; `/sendmail` and `/sm` are equivalent.

### Admin Commands

| Command | Description | Player Only |
|---------|-------------|-------------|
| `/mail sendall <content>` | Broadcast text mail to all other players who have joined the server | Yes |
| `/mail sendall <content> items` | Broadcast mail with attachments (opens item selection GUI) | Yes |
| `/mail recall` | Send an in-game recall mail to the players who are offline | No |
| `/mail recall <message>` | Send a recall mail with your own text | No |

For example: `/mail sendall Server maintenance tomorrow`, `/mail sendall Holiday gifts items`, `/mail recall New update is here, come and see`.

`/callback` and `/callback <message>` do the same as `/mail recall`. `/recall` is not part of UltiMail: it is an UltiEssentials command that brings one online player to you.

A broadcast is not sent to the player who runs the command, and neither `max-content-length` nor the send cooldown applies to it. Its subject is the message `mail.sendall.sent`, which you can [customize](#custom-messages); the notice you see when the broadcast is finished uses the same message.

A custom recall message can contain `{SERVER}` (server name), `{SENDER}` (sender) and `{PLAYER}` (receiving player). It replaces only the body; the subject still comes from `recall.subject` in the configuration.

### Permissions

Only operators have these permissions by default. With [LuckPerms](/en/guide/essentials/permission), run these in the console. For an inbox that players can only read and manage, grant just the first permission.

```text
lp group default permission set ultimail.use true
lp group default permission set ultimail.send true
```

| Permission | Description | Default |
|------------|-------------|---------|
| `ultimail.use` | Use the mail system (inbox, sentbox, read, delete, etc.) | OP (grant explicitly to players) |
| `ultimail.send` | Send mail | OP (grant explicitly to players) |
| `ultimail.admin.sendall` | Broadcast mail to all players; `ultimail.use` is needed as well | OP |
| `ultimail.admin.multiattach` | Use multi-item attachment GUI when sending mail (regular players can only attach the main hand item) | OP |
| `ultimail.recall` | Use the recall feature; `ultimail.recall.admin` or operator status is needed as well | OP |
| `ultimail.recall.admin` | Lets admins who are not operators send recall mail; grant it together with `ultimail.recall` | OP |

## Configuration

Configuration file path: `plugins/UltiTools/pluginConfig/UltiMail/config/mail.yml`

```yaml
# Maximum number of items per mail attachment (range: 1-54; the selection GUI holds 45)
max-items: 27

# Notify players about unread mail on join
notify-on-join: true

# Join notification delay (in seconds, range: 0-60)
notify-delay: 3

# Maximum mail subject length (range: 10-200)
max-subject-length: 50

# Maximum mail content length (range: 50-5000)
max-content-length: 500

# Send cooldown (in seconds, range: 0-300)
send-cooldown: 10

# Mail expiry
expiry:
  # Days to keep read mail, counted from sending (range: 0-365, 0 = off)
  retention-days: 0

# New-mail notice for an online receiver
messages:
  # New mail received notification ({SENDER}=sender name)
  mail-received: "&e[邮件] &f你收到了来自 &a{SENDER} &f的新邮件！"

# ========== Player Recall Configuration ==========

recall:
  # Server name, used in recall mail display
  server-name: "Minecraft服务器"
  # In-game recall mail subject ({SERVER}=server name)
  subject: "[{SERVER}] 回归召唤"
  # In-game recall mail content ({SERVER}=server name, {SENDER}=sender name)
  content: "亲爱的玩家，{SERVER}想念你了！\n\n快回来看看吧，我们期待与你重逢！\n\n发送者: {SENDER}"
```

In a new file, the four text settings (`messages.mail-received` and the three under `recall`) always hold the Chinese defaults, whatever the server language. As long as you leave them unchanged, they are translated when shown: the new-mail notice in the receiver's language, recall mail in the language set by `language` (or by `fallback-language` if that is `auto`). The file itself is not rewritten. Once you change a single character, your text is shown exactly as written.

#### Configuration reference

| Key | Type | Default | Description / range |
|---|---|---|---|
| `max-items` | number | `27` | Maximum number of items per mail attachment (range: 1-54; the selection GUI has 45 slots, so a higher value still means 45 stacks) |
| `notify-on-join` | boolean | `true` | Notify players about unread mail on join |
| `notify-delay` | number | `3` | Join notification delay (in seconds, range: 0-60) |
| `max-subject-length` | number | `50` | Maximum mail subject length (range: 10-200) |
| `max-content-length` | number | `500` | Maximum mail content length (range: 50-5000) |
| `send-cooldown` | number | `10` | Send cooldown (in seconds, range: 0-300) |
| `expiry.retention-days` | number | `0` | Days to keep read mail, counted from sending (range: 0-365, `0` = off), see [Cleaning up old mail](#cleaning-up-old-mail) |
| `messages.mail-received` | text | `"&e[邮件] &f你收到了来自 &a{SENDER} &f的新邮件！"` | New mail received notification ({SENDER}=sender name) |
| `recall.server-name` | text | `"Minecraft服务器"` | Server name, used in recall mail display |
| `recall.subject` | text | `"[{SERVER}] 回归召唤"` | In-game recall mail subject ({SERVER}=server name) |
| `recall.content` | text | `"亲爱的玩家，{SERVER}想念你了！\n\n快回来看看吧，我们期待与你重逢！\n\n发送者: {SENDER}"` | In-game recall mail content ({SERVER}=server name, {SENDER}=sender name) |

### Cleaning up old mail

By default, mail is kept until a player deletes it. To clean up automatically:

1. Back up the database or the UltiTools data files first; removed mail cannot be restored
2. Set `expiry.retention-days` to the number of days to keep, for example `90`
3. Run `/ul reload UltiMail`

The server checks about once a minute. Once the retention period has elapsed **since sending**, an eligible message disappears from both inbox and sent mail. Setting the value back to `0` stops future cleanup. It cannot restore deleted mail.

| Message at the cutoff | Result |
|---|---|
| Unread, unclaimed items or pending commands | Kept |
| Read, no items or commands outstanding | Permanently deleted |

For example, a two-day-old message with an unclaimed apple survives a one-day limit. If already read, it may disappear on the next check after collection. **Claiming does not restart the clock.**

### Custom messages

Texts such as the unread-mail notice at login and the confirmation after sending go into `plugins/UltiTools/pluginConfig/UltiMail/messages/en.yml` (`zh.yml` for Chinese). Write only the entries you want to change, in MiniMessage format, and keep the placeholders, for example:

```yaml
mail.notify.new_mail: "<yellow>You have <count> unread mail(s)!"
mail.sent.confirmation: "<green>Mail sent to <receiver>!"
```

Save the file and run `/ul reload UltiMail`. See [Custom Language](/en/guide/essentials/language).

## Usage Tutorials

### Scenario 1: Sending a Letter to a Friend

You want to tell your friend Alex about a mining trip tomorrow:

1. Type `/sendmail Alex Mining tomorrow`
2. The system prompts: *Please enter mail content (type 'cancel' to cancel):*
3. Type: `Let's meet at the usual spot at 3 PM tomorrow. Bring your diamond pickaxe!`
4. The mail is sent automatically and you see a confirmation message

If Alex is offline, the unread reminder appears on the next login as long as `notify-on-join` is enabled and the message is still unread.

### Scenario 2: Sending an Item to a Friend

You want to give a diamond sword to Alex:

1. Hold the diamond sword in your main hand
2. Type `/sendmail Alex A sword for you attach`
3. Once Alex is found, the system takes the sword from your hand and prompts you for the mail body
4. Type something like `Use this sword to slay the dragon!`
5. The mail along with the item is sent successfully

When Alex receives the mail, they run `/mail inbox` to see its number and then `/mail claim 1` (assuming it is number 1) to receive the sword. They can also run `/mail read` and open the message, then choose **Claim attachments**.

### Scenario 3: Admin Broadcasting a Maintenance Notice

As an admin, you want to notify everyone about tomorrow's maintenance:

```
/mail sendall Server maintenance tomorrow at 2 AM, expected to take two hours
```

If you also want to include compensation items for everyone, use:

```
/mail sendall Maintenance compensation items
```

A 45-slot chest for selecting attachments opens, accepting at most `min(max-items, 45)` stacks (default 27). Shift-click or drag into the attachment area, then confirm to broadcast; with no items in it, a text-only mail is sent. With items, the module stores the first mail before it takes the items, and stores the others in the background. Leaving after you confirm does not affect the broadcast, but you will not see the final notice. If it does not reach everyone, see [A broadcast that did not reach everyone](#broadcast-stopped).

### Scenario 4: Managing Mail via GUI

1. Open your inbox with `/mail read` or your read-only sent folder with `/mail sentgui`. Each page holds up to 8 messages.
2. Hover for the time and a preview. A bundle marks unclaimed attachments. The plain dialog uses ✉.
3. Open a message and page through long text and attachment lists. Make room in your inventory, then choose **Claim attachments** in the inbox message.
4. **Back to list** returns to the same page. To read in chat, get the number from `/mail inbox` and run `/mail read <number>`.

### Scenario 5: Recalling Inactive Players

Your server just had a major update and you want to bring back old players:

```
/mail recall Major server update with lots of new things to do, come back and see!
```

The players who are currently offline receive an in-game mail; online players are skipped. They get the unread-mail notice when they next log in. Without a message, the body is `recall.content` from the configuration.

## FAQ

### Q: What if the plugin doesn't work after installation?

A: Check the following:
- Check that UltiTools-API 7.15.0 or later is installed
- Confirm the JAR file is in `plugins/UltiTools/plugins/` (not the root `plugins/` directory)
- Check the server log for a `UltiMail enabled!` message
- If installed via `/upm install`, a server restart is required for it to take effect

### Q: Config changes not taking effect?

A: After modifying `plugins/UltiTools/pluginConfig/UltiMail/config/mail.yml`, use `/ul reload UltiMail` to reload the configuration. No server restart is needed. An out-of-range number refuses module loading at startup. During a reload, the entire change to this configuration file is refused and the old running values are kept, including other settings in the same file. The file is not automatically rewritten. Correct the invalid value, then reload again. A new JAR still requires a restart.

### Q: How to set up permissions?

A: UltiMail uses the standard Bukkit permission system. You can assign permissions with any permission plugin (such as LuckPerms). For example:
- Allow all players to use mail: `ultimail.use` and `ultimail.send` (grant explicitly to players)
- Prevent a player from sending mail: revoke the `ultimail.send` permission
- Allow admins to broadcast mail: grant `ultimail.use` and `ultimail.admin.sendall`

### Q: Can regular players attach multiple items?

A: No. Regular players using the `attach` parameter can only attach the stack in their main hand. The system automatically takes it from their hand. Admins with the `ultimail.admin.multiattach` permission get a multi-item selection GUI that accepts the smaller of `max-items` and 45 stacks (default 27).

### Q: What happens if I delete mail with unclaimed attachments?

A: It won't happen. If a mail has unclaimed item attachments, the delete operation is blocked and the system tells you to claim attachments first. Batch delete operations (`/mail delall` and `/mail delread`) automatically skip mail with unclaimed attachments.

### Q: What if my inventory is full when claiming attachments?

Leave one **empty storage slot per attached stack**, even if a stack could merge with items you already have. The warning gives the total number of slots needed. A failed space check leaves the items in the message. Free up space, run `/mail inbox` and claim the right number again. If another plugin claims for you, look for a message titled `Returned items` for anything that did not fit.

![Chat shows a full inventory, a successful claim and a rejected second claim.](/images/modules/ultimail-claim-en.webp "Steve made room for the apple and collected it once. Repeating the command gave no extra item.")

::: warning If the server crashed during collection
The server records the claim before delivering the items. Check the inventory, returned mail, message status and logs on **all servers sharing the database**. If a write is uncertain, wait for the database to recover. Do not replace items that can still be claimed. If delivery failed partway through, replace only what is missing, once per message.
:::

### Q: Does the recall feature require UltiLogin?

A: No. Recall mail goes to every player the server knows and to the receivers of existing mail, except those who are online.

### Attachments and Attached Commands

Cancel with the barrier at bottom left. The paper in the center shows the selected stack count and limit. Confirm with the emerald at bottom right. The selector has 45 attachment slots, but its limit is the smaller of `max-items` and 45 (default 27). Shift-click from your inventory and dragging into the attachment area are supported. An over-limit move is refused and the item stays in your inventory; the bottom button row accepts no items. On MySQL, one mail can hold up to 65,535 bytes of item data, which items such as full shulker boxes can exceed; the mail is then refused and the items come back.

Only plain left or right clicks confirm or cancel. You can still Shift-click to move items into the selector.

Attachments are returned in these cases:

- You close the selector without confirming, or the module is unloaded
- You cancel the content prompt (`cancel` in any case), take longer than 120 seconds, or quit the server
- The mail is refused, for example because its item data is too large
- Items above the limit at confirmation

Returned items go back into the inventory, and what does not fit drops at the player's feet. With UltiTools 7.10.1 or later, only that player can pick these items up, so we recommend updating UltiTools. If they cannot be dropped (for example because another plugin prevents it), or the player has left or the server is stopping, the items that do not fit are kept in the player's own mailbox, in a mail named `Returned items`. A player who is online is told; `/mail inbox` shows the number, and `/mail claim <number>` claims the items.

**In two cases attachments are not returned**:

- Storage cannot confirm whether the mail was stored. This also applies to the first mail of a broadcast
- A broadcast stops after at least one mail was stored, because the items are in the stored mail

Do not send again. Check the server log first. For a broadcast, follow the next section.

### A Broadcast That Did Not Reach Everyone {#broadcast-stopped}

`/mail sendall <content> items` can end early in three ways:

| Situation | Items | What to do |
|---|---|---|
| The items cannot be attached, or storage rejects the first mail | Returned to you at once | Fix the reported problem and broadcast again |
| The server stops or storage fails after at least one mail was stored | Not returned, because they are in the stored mail | The stored mail stays valid. Send only to the players listed in the log: look up the player name for each UUID, then use `/sendmail` one by one, with items you provide separately |
| Storage cannot confirm whether a mail was stored | Not returned; recorded in the server log | An admin has to check by hand, see below |

::: warning It does not continue after a restart
After a server stop or a storage failure during a broadcast, the remaining mail is not sent later. This also applies to text-only broadcasts. If some players were not reached, the server log has a warning that starts with `The broadcast of <player>` and says how many mails are confirmed as stored; if there is at least one, it also lists the UUIDs of the players without a mail. If the very first mail of a broadcast with items cannot be confirmed, there is no such warning and no list, see below.

Once any mail was stored, do not repeat the whole broadcast, or players who already have the mail get it again.
:::

**How to check when storage cannot confirm a mail**: the log has the ID, the receiver and the items of that mail. Wait until the database works again, then look for the mail, because MySQL can finish the write late. Then look at `confirmed deliveries` in the log, the number of mails confirmed before this one:

| Broadcast with items | The mail is there | The mail is really missing |
|---|---|---|
| The first mail cannot be confirmed (`0/…`). No other player got one, and the log has no list | This receiver has the mail; do not return the items. Send to every other player one by one. Do not repeat the broadcast, or this receiver gets a second copy | Nobody has it. Check that the sender does not have the items, return them to the sender, and then you can broadcast again |
| A later mail cannot be confirmed (`1/…` or more). The earlier players have theirs, and those not reached are in the list | This receiver has the mail and needs nothing. Send only to the players in the list | Give the items from the log to this receiver, not to the sender. Then send to the players in the list |

The receiver of the unconfirmed mail is never in the list and has to be handled separately as shown above. The log contains the items, so protect it like the mail data.

If the database does not answer, storing the first mail with items makes the server pause, as with `/sendmail`.

Until the mail is created, these items exist only in memory and cannot be recovered after a server crash.

Other plugins can attach commands to a mail, which run when it is read:

- Opening an inbox message triggers pending commands even if you leave the items unclaimed
- A command that fails or does not exist is logged, does not stop the later ones and is not retried
- The server records claims and commands before delivery or execution. A failed write stops the action. If the failure is confirmed, try again. If the result is uncertain, check the stored status and logs first.
- If the player leaves before the commands run, they run the next time the mail is read

A failed deletion says that the mail was not deleted. Batch deletion continues with the rest and reports the deleted and the not deleted mail separately.

### Known Limitations and Reload

On MySQL, when the database accepts connections but does not answer writes, stopping the server can take longer: for each unfinished broadcast, and for each mail whose attached commands were about to run, it waits for one write, about 30 seconds with the default settings and up to about 60 seconds on an encrypted connection. Do not kill the server earlier.

The final subject word `attach` and final broadcast-content word `items` are attachment switches. Reword text that needs to end with that word. A switch without content sends nothing and shows help. If `messages` is written as `{}`, `~` or `null`, the default text is used and one warning is logged. UltiTools then no longer writes to the file, so other missing settings, such as `expiry.retention-days`, are not added either. To fix this, leave nothing after the colon in `messages:` or write `mail-received` explicitly.

`/ul reload UltiMail` re-reads `config/mail.yml` and your custom messages; mail sent afterwards uses the new values. After changing `language` in UltiTools, run `/ul reload` without a name. A new JAR always needs a restart.

## Upgrading

Remove overrides for `mail.gui.close` and the three retired `mail.lore.*` keys. See the [translation changes](https://github.com/UltiKits/UltiMail/blob/v5.0.0/CHANGELOG.md#500---2026-12-31).

:::warning Back up `plugins/UltiTools/`, not `plugins/UltiMail/`
UltiMail's settings and custom messages are in `plugins/UltiTools/pluginConfig/UltiMail/`. With SQLite, the default storage, mail is in `plugins/UltiTools/sqliteDB/UltiMail.db`. UltiMail does not use `plugins/UltiMail/`. If you followed the migration guide of 3.0.0 or 4.0.0 and backed up only that folder, your backup does not contain these files, so make a new one.

Stop the server before you copy. While it runs, the newest mail may not be in `UltiMail.db` yet.
:::

1. Stop the server and back up the whole `plugins/UltiTools/` directory, together with the database if you use MySQL
2. Remove the old UltiTools and UltiMail JARs, then install the new ones
3. If several servers share one database, upgrade UltiMail on all of them together, because an older version can overwrite mail changes made by the new one
4. Start the server and remove the settings that the console reports as no longer used

Coming from 6.x, read [Upgrading to 7.x](/en/guide/upgrade) first. Then check the points for your current version:

- **From 3.0.0 or earlier**: change `/recall` to `/mail recall` or `/callback` in scripts, menus and command blocks. Recall no longer sends real e-mail; delete the whole `email:` section from `config/mail.yml`, including any password saved there
- **From 2.x or earlier**: custom texts in the old `lang/` files are no longer read; they now go into the `messages/` folder, see [Custom messages](#custom-messages). The old files are in `plugins/UltiTools/pluginConfig/UltiMail/lang/`, and the [key table](https://github.com/UltiKits/UltiMail/blob/master/docs/migration-6x-to-7x.md) lists the new keys. You cannot simply put the old version back afterwards; to go back, restore the backup
- **If the configuration still contains `mail-expire-days`, `messages.new-mail` or `messages.mail-sent`**: these three never had an effect and cause a warning at every start and reload. Just delete them. Mail expiry is now `expiry.retention-days`

With SQLite, the default storage, a power loss or a crash of the operating system can lose the last few records, such as a mail just sent or the note that an attachment was claimed. To write every record to disk at once, set `sqlite.synchronous: FULL` in `plugins/UltiTools/config.yml` and restart.

## Changelog

This list covers what server owners notice. The full notes are on the [UltiMail releases page](https://github.com/UltiKits/UltiMail/releases).

### v5.1.1 (2027-01-01)

If a second attachment window replaces the first and you disconnect immediately, both windows return unconfirmed items before the server saves your inventory. Only plain left or right clicks confirm or cancel. Inbox and sent mail panels align names on each page and widen the column for long names. Requires UltiTools-API 7.15.0 or later. [Full release notes](https://github.com/UltiKits/UltiMail/blob/v5.1.1/CHANGELOG.md#511---2027-01-01).

### v5.1.0 (2027-01-01)

In the attachment selector, cancel at bottom left to get your items back or confirm at bottom right. Repeated clicks confirm only once. The paper in the center shows the selected stack count, the limit and how many excess stacks must be returned. Requires UltiTools-API 7.15.0 or later. [Full release notes](https://github.com/UltiKits/UltiMail/blob/v5.1.0/CHANGELOG.md#510---2027-01-01).

### v5.0.0 (2026-12-31)

Requires UltiTools-API 7.15.0 or later. Opening an inbox message in the dialog marks it as read and runs pending commands. Claim items separately. [Full release notes](https://github.com/UltiKits/UltiMail/blob/v5.0.0/CHANGELOG.md#500---2026-12-31).

### v4.0.3 (2026-12-26)

Requires UltiTools 7.8.0 or later. When updating from 4.0.2, replace the JAR and restart; settings and stored mail need no change. From an earlier version, see [Upgrading](#upgrading). Full notes: [GitHub Release](https://github.com/UltiKits/UltiMail/releases/tag/v4.0.3).

- When another plugin claims an attachment for a player and the inventory has no room for all of it, the rest is now kept in the player's own mailbox, in a mail named `Returned items`, and the player is told. Only if storage rejects that mail do the items still drop at the player's feet, and only that player can pick them up. `/mail claim` and the inbox work as before: they check for empty slots first
- The texts `mail.returned.content` and `mail.returned.kept` no longer mention a drop. If you override them in `messages/<locale>.yml`, update your texts yourself
- For plugin developers: call `MailService.claimAttachment` and `claimItems` on the server thread. A claim that does not fit creates a new unclaimed mail, so process only the list of mails that you got before the first claim. The result now always names every item of the mail with its full amount

### v4.0.2 (2026-12-25)

Requires UltiTools 7.8.0 or later. When updating from 4.0.1, replace the JAR and restart; settings and stored mail need no change. From an earlier version, see [Upgrading](#upgrading). Full notes: [GitHub Release](https://github.com/UltiKits/UltiMail/releases/tag/v4.0.2).

- `/mail sendall <content> items` stores the first mail before it takes the items. If storage rejects the first mail, the items are returned at once instead of being lost
- If storage cannot confirm whether the first mail was stored, the items are still not returned; they are recorded in the server log and have to be checked by hand
- When the server stops or storage fails during a broadcast, the log says how many mails are stored and lists the UUIDs of the players without one. The rest is not sent after a restart, see [A broadcast that did not reach everyone](#broadcast-stopped)
- If the database does not answer, confirming a broadcast with items makes the server pause, as with `/sendmail`
- For plugin developers: `MailService.trySendToAll` now also returns `false` when the items cannot be attached or storage rejects the first mail; the items have then been returned. Call it on the server thread

### v4.0.1 (2026-12-25)

Settings and stored mail need no change. Full notes: [GitHub Release](https://github.com/UltiKits/UltiMail/releases/tag/v4.0.1).

- `/sendmail` looks up the receiver first and only then asks for the text and takes the attachment; an unknown player is refused at once
- The server no longer freezes while a player name that is not cached is looked up. If the item in the main hand changes meanwhile, the mail is not sent
- Returned items that neither fit in the inventory nor can be dropped are kept in the player's own mailbox instead of being lost
- When a receiver deletes a recall mail, its record is removed from storage, also for recall mail sent by older versions. Records deleted before the update stay in storage but are not shown

### v4.0.0 (2026-12-23)

- Requires UltiTools 7.8.0 or later. Servers sharing one database must upgrade UltiMail together
- The recall commands are now `/mail recall [message]` and `/callback`; `/recall` is left to UltiEssentials
- Recall sends in-game mail only, and the `email.*` settings are no longer read
- The numbers in `/mail read`, `/mail claim` and `/mail delete` refer to the list you last saw with `/mail inbox`; numbers of 1000 and above are shown as plain digits
- Clicking a mail in the inbox GUI shows its full text in chat
- Confirming an empty attachment selector goes on with a text-only mail; clicking outside the window no longer drops the item on the cursor
- On MySQL, a mail with more than 65,535 bytes of item data is refused before it is sent, and the items come back
- System mail without a sender can be deleted by its receiver
- When storage cannot confirm that a mail was stored, an attachment claimed or a command recorded, nothing more is handed out or returned, and the server log has the details
- If a player leaves right after clicking a mail with attached commands, the commands run the next time it is read
- SQLite, the default storage, no longer writes every change to disk at once; `sqlite.synchronous: FULL` restores that
- On MySQL, waiting for a reply from the database times out after 30 seconds by default, or up to about 60 seconds on an encrypted connection; the server may freeze meanwhile

### v3.0.0 (2026-12-06)

- Requires UltiTools 7.1.0 or later, Paper 26.3 and Java 25
- Custom texts in the old `lang/` files are no longer read; they now go into the `messages/` folder
- Text settings you never changed are translated when shown, and the configuration file is no longer rewritten
- A broadcast without any receiver returns the attachments
- The attachment limit of the selector can no longer be exceeded
- The console can no longer run `/mail` and `/sendmail`; it gets the unknown-command reply
- Back up before upgrading; you cannot simply put the old version back afterwards

### v2.1.0 (2026-11-09)

- New setting `expiry.retention-days` cleans up old read mail automatically; it is off by default
- On Minecraft below 1.21 with UltiTools older than 6.4.0, the module refuses to load and asks you to update UltiTools

### v2.0.0 (2026-10-21)

#### Changed

- This version requires UltiTools 6.3.0 or later and raises `api-version` in `plugin.yml` from `620`
  (the released 1.1.0 declaration) to `630`. Upgrade UltiTools before replacing the module JAR;
  older frameworks refuse this module at load with a warning that the UltiTools version is outdated,
  naming `UltiMail`. This module uses `DataOperator.updateCounted`, which frameworks 6.2.1 to 6.2.5
  do not provide (UltiKits/UltiMail#7, UltiKits/UltiTools-Reborn#544).

- `plugin.yml` now declares `identify-string: ultimail`, the key of this module's entry in the UltiCloud
  catalogue. The framework's update check and `/upm update` skip a module that does not declare it, so this
  module now takes part in both: a later published version carrying the same key is reported at startup and
  can be installed with `/upm update` (UltiKits/UltiTools-Reborn#474).

- Message and title settings in `config/mail.yml` — the new-mail notice (`messages.mail-received`), the
  server name recall mails carry (`recall.server-name`), and the recall mail and email texts
  (`recall.subject`, `recall.content`, `email.recall-subject`, `email.recall-content`) — are written in the
  server's language when the module starts, and the file is what the module shows (for example
  `recall.subject: '[{SERVER}] Come back to us'` and `recall.server-name: Minecraft Server` under
  `language: en`); previously they were fixed Chinese text, so `language: en` had no effect on the new-mail
  notice or on recall mails. A setting that is still built-in text — in any language, or a default an
  earlier version shipped — follows `language`: it is rewritten when the module starts or after
  `/ul reload`. A setting you edited is kept, so a `recall.server-name` you set to your server's name stays
  as it is. To keep a built-in text but stop it following `language`, change at least one character
  (UltiKits/UltiMail#22). The text written is this module's built-in text: edit these settings in
  `config/mail.yml`; an edit of the extracted language file does not change them (earlier versions never
  read them from the language file either). The new-mail notice names the sender `{SENDER}`, as before.

#### Fixed

- A mail change whose stored row has been removed in the meantime is now reported as not saved, on every storage
  type. If an administrator deleted a mail from storage, or another server on a shared database did, while a
  player had the mailbox open, clicking that mail still marked the claim as saved and handed over the attachment
  (and ran its attached commands) from a mail that no longer existed. Now the claim is refused with `Your claim
  could not be recorded, so nothing was given. Please try again.`, the attached commands do not run, and the
  failure is logged; marking a mail read and deleting a mail log it the same way. Before, only the JSON storage
  reported a missing row, with an error (UltiKits/UltiMail#44).

- A mail's attached commands now run on the server tick after you click the mail in the mailbox (`/mail read`)
  instead of inside the click. The framework now runs a command at the moment it is dispatched, so an attached
  command that opens or closes a GUI (`/kits`, another module's menu, `/mail sentgui`) would otherwise have run
  inside the click event, which Paper does not allow, and could fail or leave the mailbox in a broken state.
  The mail is still recorded as run before anything runs, a command that fails is still logged and does not
  stop the ones after it, and the commands still run in their written order and only once. The attachment
  claim in the same click now happens first, so an attached command that gives items can no longer take the
  inventory slots the claim needs. `/mail read <number>`
  typed as a command is unchanged (UltiKits/UltiMail#43).

- `config/mail.yml` now writes its comments in the server's language. Twenty comments (every setting in the
  file) used to be Chinese-only, so a fresh install under `language: en` got a file with Chinese comments.
  Each is now a language-file key that the framework resolves in the server's `language` every time it
  writes the file, with an English and a Chinese entry in `lang/en.yml` and `lang/zh.yml`. On an existing
  server the comments the framework wrote on these twenty settings, the Chinese ones earlier versions wrote
  included, switch to the server's language at the next start, and after you change `language` and run
  a bare `/ul reload`; values are untouched, and a comment you wrote yourself is kept as you wrote it
  (UltiKits/UltiTools-Reborn#611) (UltiKits/UltiMail#42).

- The attachment selector (`/sendmail <player> <subject> attach` for a sender with
  `ultimail.admin.multiattach`) now takes items by shift-click from your own inventory, into the first
  free attachment slot, and by dragging into the attachment area; before, both were refused and only a
  plain click placed an item. When the page already holds as many attachments as it accepts
  (`max-items`, at most 45), a shift-click or drag that would add one is refused with
  `Too many attachments! Maximum <n> items` and the stack stays in your inventory; for
  `/sendmail … attach` that limit is now `max-items` (default 27), the same limit the send is checked
  against, where the window used to allow 45. A drag into the bottom button row is still refused
  (UltiKits/UltiMail#32). This check replaces a shift-click guard that
  could never fire (UltiKits/UltiMail#26).

- `/mail delete`, `/mail delall` and `/mail delread` no longer stop part-way when the storage cannot
  record a deletion. `/mail delete` answers `The mail could not be deleted because the storage did not
  record it. Please try again.`; `delall` and `delread` carry on with the other mails, report how many
  they deleted, and add `<n> mail(s) could not be deleted because the storage did not record it; they
  are still in your inbox. Please try again.` Before, a database error escaped the command after some
  mails were already deleted and the player saw only a generic error (UltiKits/UltiMail#38).

- A value inserted into a console line or a recall mail is shown exactly as written: every
  placeholder of the line is filled in one pass. Before, a value containing a later placeholder was
  rewritten — a server installed under a directory whose name contains `{KEY}` or `{REASON}` got a
  removed-key warning naming a path that does not exist, a failed recall email whose error text
  contained `{EMAIL}` named the wrong address, and a `recall.server-name` containing `{SENDER}` or
  `{PLAYER}` had it replaced in recall mails and emails (UltiKits/UltiMail#37).

- A mail's attachment and its attached commands are now recorded as claimed before they are handed
  over, and a claim that cannot be recorded is refused instead of being repeatable. When the storage
  cannot record the claim, `/mail claim` and the mailbox window answer
  `Your claim could not be recorded, so nothing was given. Please try again.` and give nothing; when it
  cannot record that the attached commands ran, none of them runs and the reader is told to read the
  mail again. An attached command that fails, or that the server reports as not run (an unknown command), is
  logged with the mail and the command, is not run again, and no longer stops the commands after it.
  `/mail claim` on an attachment that cannot be read now answers `This mail has no attachments!` instead of reporting 0 items claimed, and a storage error
  while marking a mail read is logged instead of aborting the read. A mail whose attached commands an
  earlier version left unfinished (a command that failed part-way, or a failed record) runs them once
  more when it is next read, then never again. For plugins that call `MailService`, `claimItems` keeps
  its signature and returns no items for a refused claim; the new `claimAttachment` also tells a
  refused claim apart from one with nothing to claim (UltiKits/UltiMail#31).

- `/mail help` now lists `/mail sentgui`, and each help line shows its command once, as does the
  attach line of `/sendmail` help. Those lines used to print the command twice, because the language
  file's help text already starts with it (UltiKits/UltiMail#21).

- `language: en` now applies to the unread-mail notice another module can send through UltiMail's
  mail service, which was fixed Chinese text (UltiKits/UltiMail#21), and to everything `/recall`
  prints — the permission refusal, the progress and summary lines and its help — and to the recall
  mail and email text (UltiKits/UltiMail#22). The three commands' descriptions (shown by `/help`)
  follow `language` too.

- The join notification now shows the real unread count, one pair of brackets around
  `[Click to view]`, and colour where it used to show `&` codes: it read
  `&e[Mail] &fYou have &a{0} &funread mail(s)! [&e[Click to view]]`. Clicking it still opens the
  inbox (UltiKits/UltiMail#24).

- The enable line on the console now follows `language` (it looked up a Chinese sentence that no
  language file carried), and under `language: zh` the join notification's hover text comes from the
  Chinese language file (UltiKits/UltiMail#28). `language: zh` also applies to the console lines that
  were fixed English text: a failed mail read, claim, command run, update or item conversion, a
  failed recall email, the missing-UltiLogin line of `/recall`, a selector that cannot be closed when
  the module unloads (now logged through the module's own logger), and the warning about a key this
  version no longer reads. Their English wording is unchanged, except that the warning for a
  leftover `messages.new-mail` no longer says the notification leaves the count out.

- Reloading this module (`/ul reload UltiMail`, or `/ul reload` for every module) now re-reads
  `config/mail.yml` and refreshes the language files, so an edited value such as
  `max-subject-length` applies to the next mail without a restart. Previously this module's reload
  method replaced the framework's and only logged a line, so neither step ran. UltiTools 6.3.0 also
  reports `@ConditionalOnConfig` drift and logs its own per-module reload line at this point
  (UltiKits/UltiMail#20).

- Unloading this module (`/upm uninstall UltiMail`) now runs the framework's command
  unregistration and then its listener unregistration, so the module's commands are really removed
  and its listeners stop firing. Its unload hook returns items from open attachment selectors before
  the listeners are removed. Previously this module's
  unload method replaced the framework's and only logged a line, so after `/upm uninstall UltiMail`
  both its commands and its listeners stayed active until the server restarted (UltiKits/UltiMail#20).

- An item placed in the attachment selector is now given back when that GUI is closed without
  clicking Confirm — the selector reached by `/sendmail <player> <subject> attach` for a sender
  holding `ultimail.admin.multiattach`, and by `/mail sendall <content> items`. Previously the items
  put into it disappeared when the page was closed. The items come
  back exactly once, and any stack the sender's inventory no longer has room for is dropped at
  their feet instead of vanishing (UltiKits/UltiMail#27).

- The three other points where a mail attachment is handed back now also drop what no longer fits
  at the sender's feet instead of destroying it: the items above `max-items` when Confirm is
  clicked, a content prompt that ends without sending, and a send the server refuses (for
  example an unknown receiver). Each of these previously discarded whatever the sender's inventory
  could not hold (UltiKits/UltiMail#27).

- Unloading this module (`/upm uninstall UltiMail`) now hands back every item still sitting in an
  open attachment selector, and closes that selector, before the module stops listening. Previously
  those items were destroyed: the code that gives them back runs from an inventory-close event, and
  unloading the module unregisters its listeners, so no close event could reach it. An item placed
  in that GUI exists only in memory until the mail is created, which is why there was nothing to
  recover afterwards (UltiKits/UltiMail#27).

- An attachment waiting at the content prompt is now given back whenever that prompt ends without
  the mail being sent, however it ends: typing `cancel` in any capitalisation, the prompt's
  120-second timeout, the sender leaving the server, or another plugin ending the prompt.
  Previously only the exact lower-case word `cancel` gave it back. Typing `Cancel` or `CANCEL`
  ended the prompt by a different route, printed nothing at all, and destroyed the attachment —
  so a sender who held one copper ingot, ran `/sendmail <player> <subject> attach` and then typed
  `Cancel` was left with no ingot, nothing on the ground and no mail. The sender is now also told
  their send was cancelled on every one of those routes, instead of only some of them
  (UltiKits/UltiMail#27).

#### Removed

- 27 language-file entries that no code displayed, from `lang/en.yml` and `lang/zh.yml`: the
  `gui_*` page and button words (the pages use UltiTools' own), the `delete_confirm_*` lines (there is
  no delete confirmation page), the `send_*` lines that other entries replaced (`input_content_prompt`,
  `mail_sent_success`, `error_no_item_in_hand`), `attachment_gui_title`, `lore_subject`,
  `lore_items_count`, `error_no_permission`, `sendall_no_permission` (a permission refusal comes from
  UltiTools' own message), `arg_number`, `arg_content` and `notify_mail_received` (the new-mail notice
  is `messages.mail-received` in `config/mail.yml`, whose built-in text is `mail_received`); and
  `notify_hover_hint` from `lang/en.yml`, whose text the join notification now reads from `notify_hover_text`.

- The module's own console lines on unload and on reload (Chinese sentences meaning "UltiMail
  disabled!" and "UltiMail configuration reloaded!", printed in Chinese under either `language`
  setting), and the never-consulted `mail_disabled` and `mail_reloaded` language keys that
  described them. UltiTools 6.3.0 logs one reload line per module (`Module 'UltiMail' reloaded.`)
  (UltiKits/UltiMail#20).

- The `mail-expire-days` setting in `config/mail.yml` (default `30`). It never took effect in any
  version: nothing read it, this module has no mail expiry of any kind, and a mail was always kept
  until a player deleted it, whatever the value. Mail behaviour is unchanged. Removing the setting
  is not a rejection of mail expiry: a real implementation, which among other things has to decide
  what happens to a mail whose attachment was never claimed, is tracked as a feature request in
  UltiKits/UltiMail#34 (available since 2.1.0 as `expiry.retention-days`). A server upgraded from an earlier version keeps the key in its `mail.yml`,
  because the framework never deletes a key from an operator's file; while it is there, the module
  logs one warning at startup and on every reload of this module (`/ul reload` or
  `/ul reload UltiMail`), naming the file and the key, and the key can simply be deleted
  (UltiKits/UltiMail#23).

- (The `lang/` steps below apply to UltiTools 6.x only; for 7.x see [Custom Language](/en/guide/essentials/language).) The `messages.new-mail` and `messages.mail-sent` settings in `config/mail.yml`. Neither ever took
  effect: nothing read them, so editing them never changed what a player saw. The unread-mail
  notification on join and the confirmation a sender gets after sending already take their text
  from this module's language file, entries `notify_new_mail` and `mail_sent_success` in
  `lang/<language>.yml` beside the `config` folder, so they follow the server's `language` setting.
  To customise them, copy the official language file to one whose name starts with its language code and
  a hyphen (for example `lang/en-myserver.yml`), edit the entries there and set `language: en-myserver` in
  `plugins/UltiTools/config.yml`; an edit made in the official file itself is restored at the next start or module reload,
  the edited file kept as `.bak` (UltiKits/UltiTools-Reborn#616). Their placeholders differ from the removed keys': `notify_new_mail`
  carries `{0}` where the old key used `{COUNT}`, and `mail_sent_success` takes the receiver's
  name as `{RECEIVER}` (not `{PLAYER}`); text pasted across with the old placeholder is refused by
  the framework, which then uses the bundled text. The join notification now fills `{0}` with the
  unread count (UltiKits/UltiMail#24). Removing these unused settings does not change what players see.
  `messages.mail-received`, the setting
  for the message an online receiver gets when a mail arrives, is read and stays. A server upgraded
  from an earlier version keeps both removed keys in its `mail.yml`; while either is there, the
  module logs one warning for it at startup and on every reload of this module, naming the file,
  the key and the language entry that now holds the text, and the key can simply be deleted
  (UltiKits/UltiMail#23).

### v1.1.0 (2026-02-18)

Added:
- Paginated inbox/sentbox GUI
- Broadcast mail feature (`/mail sendall`)
- Batch delete commands (`/mail delall`, `/mail delread`)
- Clickable join notification (click to open inbox directly)
- Admin multi-item attachment GUI
- Command execution API (mail can carry commands that execute when read)
- Player recall feature (`/recall`) supporting in-game mail and SMTP email
- SMTP email sending configuration
- GameMailService interface implementation for cross-module mail via framework API
- Full i18n support (Chinese and English language packs)

The following core features also belong to the first release, v1.1.0; this repository never published a separate v1.0.0:
- Basic mail send/receive functionality (send, receive, read, delete)
- Item attachment support (Base64 serialized storage)
- Unread mail notification on join
- Sentbox viewing
- Send cooldown and length limits
