<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# UltiTrade - Player Trading System

UltiTrade lets two online players exchange items, money and experience. Try a small swap first. If a trade stopped unexpectedly, [check pending returns](#handling-pending-returns) before replacing anything.

<div class="module-gallery">

![Two sets of offered items separated by a black divider](/images/modules/gallery/ultitrade-1-window-en.webp "Compare the items each player has offered on opposite sides of the trade window.")

![Outgoing and incoming offers in separate sections above the confirmation buttons](/images/modules/gallery/ultitrade-2-review-en.webp "Before confirming a high-value trade, check both offers, the tax and the net amount each player receives.")

![Alex requests a trade in the village. Steve sees Accept and Deny in chat.](/images/modules/gallery/ultitrade-3-request-en.webp "The trade request in chat offers Accept and Deny until the timer runs out.")

</div>

::: warning Upgrading from an older version?
Read [Upgrading](#upgrading) first. Stop the server and make a backup before you upgrade.
:::

## Feature Overview

<ManualDiagram kind="steps" title="Alex trades with Steve" :items="[
  ['Alex asks', 'Steve accepts or declines'],
  ['Both make offers', 'Give on the left, receive on the right'],
  ['Both check', 'A change resets both confirmations'],
  ['Both confirm', 'Settlement starts. Check both inventories.']
]" />

**Accepting a request only opens the window.** Before both players confirm, the barrier or Esc in the main window cancels. Once both confirm, do not rely on closing the window or disconnecting to stop payment.

## Installation

You need UltiTools-API 7.15.0 or later.

**Method 1: Install via UPM**

Run this command, then restart the server:

```
/upm install UltiTrade
```

UPM selects a compatible version. Check `/upm pending` before restarting. In the console, omit the leading slash.

**Method 2: Manual installation**

1. Install prerequisites:
   - [Latest UltiTools release](https://github.com/UltiKits/UltiTools-Reborn/releases/latest) (required)
   - Vault and an economy plugin (optional, needed for money trading)
   - PlaceholderAPI 2.12.3 or later (optional, needed for trade statistics placeholders)
2. Download the latest JAR file from the [UltiTrade releases page](https://github.com/UltiKits/UltiTrade/releases/latest) and place it in the `plugins/UltiTools/plugins/` directory
3. Restart the server

Check `/ul list` for `UltiTrade` and the version (5.1.0 here). The settings are in `plugins/UltiTools/pluginConfig/UltiTrade/config/trade.yml`.

## Quick Start

Start with two regular players in the same world, within 50 blocks of each other. Give each a free inventory slot. Trading is for operators only by default. With [LuckPerms](/en/guide/essentials/permission), run this in the console to enable it for the default group.

```text
lp group default permission set ultitrade.use true
```

1. Alex runs `/trade Steve` or holds Shift and right-clicks Steve. Use the full player name.
2. Steve has 30 seconds by default. Watch the bar at the top of the screen and click **Accept** in chat or run `/trade accept`. To decline, use `/trade deny`.
3. Alex Shift-clicks two loaves of bread into the left side. Steve does the same with one apple. Each player sees their own items in the 16 slots on the left and the other offer on the right.
4. Hover over the paper in the bottom row to check both offers. Leave money and experience at zero. Wait three seconds after the last change. Both players click the emerald at the bottom right. A clock means waiting and a signed book means confirmed.
5. Check for completion and look in both inventories. Alex should have the apple and Steve both loaves.

To practice cancelling, repeat the trade in reverse. Let only one player confirm. The other clicks the barrier at the bottom left. Each should keep what they offered. See [where items go](#where-returned-items-go) if anything is missing.

![Alex sees that Steve confirmed, followed by Trade completed!](/images/modules/ultitrade-done-en.webp "Wait for the second line before checking your inventory. The first only confirms Steve’s decision.")

## Trading Rules

### Placing and Taking Items

- Place items in the left slots with normal clicks, Shift-click, number keys or by dragging.
- Clicking an item you placed takes it back onto your cursor; a right-click splits a stack.
- Shift-clicking an item you placed moves it into your inventory. Whatever does not fit stays in the slot.
- Double-click collecting, swapping an item into the offer with the off-hand key and dropping an offered item with the drop key have no effect.
- The other player's 16 slots can only be viewed.

### Entering Money and Experience

Players whose clients cannot display dialogs can still trade items but cannot enter money or experience amounts.

Click the gold nugget on your side for money or the bottle for XP. With the panel pack, you can check the other player, your offer and the available amount on screen. The plain dialog shows available XP but no cash balance. Check your cash before trading. Enter the amount and choose **Submit**. The server checks it again. Use whole numbers for XP.

Submit `0` to withdraw an amount. Press Esc or wait 10 seconds without submitting to return to the trade with your offer unchanged. Without the [server resource pack](/en/guide/essentials/module#dialog-panel), players get the same actions in a plain dialog.

![Steve has 1,095 available and has entered 100 in the trade panel.](/images/modules/ultitrade-amount-en.webp "Submit the amount, then check the offer in the trade window.")

### Confirming

- Whenever either player changes an item, the money or the experience, both confirmations are cleared, and the confirm button is locked for 3 seconds and shows the time left.
- If the combined money or the combined experience is **at or above** `confirm-threshold`, clicking confirm opens the large-trade confirmation screen. It confirms only what it shows; if the other player changes something meanwhile, you have to check again.
- Pressing Esc in the normal trade window cancels the trade. Pressing Esc on the large-trade confirmation screen returns to the trade window without cancelling the trade.

### Distance and Worlds

- `max-distance` limits the distance within the same world. `0` means no distance limit.
- `allow-cross-world: false` always refuses trades between worlds, whatever `max-distance` says. With `true`, trades between worlds do not compare distances.
- Both are checked when a request is sent and again when it is accepted. If the check fails on accepting, the request is discarded and no trade starts. Nothing is checked after the trade has started.

For example, no distance limit within a world, but no trades between worlds:

```yaml
allow-cross-world: false
max-distance: 0
```

### Trade Window Time Limit

By default an open trade window has no time limit. Use `window-timeout` to set one, for example `120` for two minutes. When the time is up, the trade is cancelled, both players get their own items back, and money and experience do not change.

The large-trade review has its own 10-minute response limit. Even with `window-timeout: 0`, leaving it unanswered for 10 minutes cancels the trade and returns the items. If the review cannot open, you return to the trade window without confirming.

- Both players see the duration when the trade opens and one reminder in the last 10 seconds. Changing the offer does not restart the clock.
- After changing the setting, run `/ul reload UltiTrade`. It applies only to trades opened afterwards.
- The old `trade-timeout` still has no effect, and its value is not copied to the new setting. The console warns about it; simply delete the line.
- `request-timeout` controls only requests that have not been accepted yet.

### Settlement

1. After the second confirmation the server records the offered items. A slow database can delay settlement. If the window expires or a player is offline or still dead when settlement starts, the trade is cancelled.
2. The server checks both balances and experience totals, debits both payers, then credits the recipients after tax.
3. A refused withdrawal or payout cancels the trade. Items go back, experience stays put and no tax is due. The module tries to reverse any credits and refund each debit.

::: warning Check failed payments before compensating anyone
A reversal or refund can fail. Check both players' IDs (UUIDs), the amount and the currency in the console against the economy records. If the outcome is unknown, the money may already have moved. Never repeat a refund on the strength of the error alone.
:::

Players with more than 2,147,483,647 experience points cannot offer experience.

### Where Returned Items Go

| Situation | What happens to the items |
|---|---|
| Trade cancelled or completed, player online | Placed in the inventory; what does not fit drops at the recipient's feet, and only the recipient can take it, see below the table |
| The module or the server stops during a trade | The same: returned to the inventory; what does not fit drops at the player's feet, and only that player can take it, see below the table |
| Trade ended, the inventory is full, and another plugin cancels the drop | Saved and returned at a later join, once there is room |
| Trade cancelled, player offline | Saved and returned at the next join. When a player leaves the server and that cancels the trade, items that do not fit in the inventory are saved too. What does not fit at the join stays saved until the player frees space and rejoins |
| Death before both have confirmed, `keepInventory` off | The dead player's offered items **drop** with their other items, and anybody can pick them up; the other player gets their own items back |
| Death before both have confirmed, `keepInventory` on | Both players get their own items back |
| Death after both have confirmed, not respawned when the settlement starts | The trade is cancelled. The living player gets their own items back at once; the dead player's offered items do **not** drop and are returned after the respawn. The same with `keepInventory` on or off |
| The player is dead when the items are handed over | Saved and returned after the respawn; what does not fit stays saved for a later join with free space |
| Server crash | Saved offers can return to their original owners after restart. Interrupted payments or deliveries may be held for [manual checks](#handling-pending-returns). See [backup requirements](#keeping-your-data-safe). |
| Saving an offline player's items fails | Dropped at that player's last location, where only that player can take them, see below the table; if the location is not known either, given to the player who started the trade |
| Database cannot be read at all | The module keeps the items and keeps trying while the player is online. They are handed over once the database is back, without rejoining |

**Who can take dropped items** (since 4.1.1): only the recipient. Other players, hoppers, hopper minecarts and mobs that pick up items leave them alone, also after a restart. There are three things to know:

- While the module is not loaded, hoppers and hopper minecarts can take these items. After a restart without the module, mobs can too.
- Dropped items can still despawn, normally after five minutes. Pick them up promptly.
- The death drops of a player who dies during a trade with `keepInventory` off are not covered. Anybody can pick them up.

### Reloading the Configuration

`/ul reload UltiTrade` reads the configuration again and applies it to open trades: both confirmations are cleared and must be given again. If money or experience trading is switched off by the reload, amounts already entered are withdrawn automatically and both players are told. If the reply says that the reload was only partial, fix the reasons it lists; a window may still show old content, so cancel the trade and open it again.

## Handling Pending Returns

Check the startup log and `/trade pending list` before issuing replacements. A held entry means you must check who has the items. A crash during payment or delivery, a failed player save, or a cancelled settlement that could not be saved before shutdown can all leave one. The console reports the count and instructions for interrupted payments. Affected players see a notice when joining.

**Keep the original server ID and back up the database and player data before making corrections.** A missing entry alone does not prove that delivery failed. Check the warnings below before restarting.

These commands need **both** `ultitrade.use` and `ultitrade.admin`, and work for players and in the console:

| Command | Meaning |
|---|---|
| `/trade pending list` | List held entries: ID, player, UUID, items, time and server. For an entry left by an interrupted settlement it also shows who offered the items, who is the recipient of the entry, the money and experience each side agreed to pay, before tax, and which command to use after checking the payment |
| `/trade pending redeliver <id>` | Release the entry and give the items to its recipient. For an interrupted settlement that is the other trader, not the player who offered the items. They arrive at once if the recipient is online on this server, otherwise at the next join |
| `/trade pending return <id>` | Give the items of an interrupted settlement back to the player who offered them (since 4.1.0): at once if that player is online on this server, after the respawn if they are dead, otherwise at the next join |
| `/trade pending void <id>` | Void and delete the entry without handing out the items |

What to do:

1. Run `/trade pending list` and note the ID of the entry and the server it names after "claimed … on". Entries shown as "Recovered trade" are returned automatically when the player joins. They need no action and cannot be redelivered, returned or voided.
2. Keep the players concerned off the server while you work on it; for an interrupted settlement, that is both traders. If several servers share the database, stop them all first and then start only the one the entry names, so that nothing is handed over at the same time.
3. On the server the entry names, check the player's inventory and ender chest to find out who has the items now. If the entry was not left by an interrupted settlement, use `redeliver` if the items did not arrive and `void` if they did (`return` refuses such an entry and does not change it), then go to step 6.
4. For an interrupted settlement, also find out **whether the trade was paid**:
   - Compare the agreed amounts in the list with the records of your economy plugin and the experience of both players. Entries left by 4.0.0 do not have the amounts; use the console log for them.
   - As soon as one player has received items, money or experience from the other, the trade counts as paid. This also decides a trade of items for items.
   - If a payment was taken but did not arrive, or only part of it did, first make it up by hand (the trade then counts as paid) or give all of it back (it then counts as not paid).
5. Follow this table. If both offered items, the trade left two entries: whether it was paid is the same for both, but check for each entry who has the items.

   | Who has the items now | Paid | Not paid, or the trade was cancelled |
   |---|---|---|
   | Neither player | `redeliver` gives them to the recipient | `return` gives them back to the player who offered them |
   | The recipient | `void` | Counts as paid, see the column on the left |
   | The player who offered them | Take them from that player first, then `redeliver` | `void` |
   | Both players | Take them from the player who offered them first, then `void` | Counts as paid, see the column on the left |

6. If the reply says that the result is unknown, run `/trade pending list` again before you decide whether to retry.

::: warning Do not use return on an entry you have used redeliver for
An entry that 4.0.3 or earlier released with `redeliver`, and that was interrupted again on its way to the other trader, looks like one that 4.0.0 left, and `return` cannot recognize it. If you have used `redeliver` for an entry before, do not use `return` for it.
:::

Do not edit the database tables while the server is running. If the console prints `Stake cleanup incomplete at shutdown.` with entry IDs while stopping, make sure the players have their items back (also look on the ground at their feet), then delete those entries from the `trade_pending_returns` table before the next start. Otherwise these entries are processed again.

Other console messages that need your attention:

- **`Clean-up of trade stakes failed`** with entry IDs: the players already have these items, but the database refuses to delete the saved copies. Repair the database. If the server crashes before `Clean-up of trade stakes succeeded` appears, check the named entries in the `trade_pending_returns` table before the next start and delete those whose items the players have. Also look on the ground at their feet. Otherwise the players receive these items a second time.
- **`Stake inventory movement not verified`** or **`Stake drop not verified`**: an error in another plugin interrupted the hand-over. The message names the recipient and the items. The module does not try again, so check what the player has, also look on the ground at their feet, and give them what is missing.
- **`Pending return write failed`** with MySQL: if the connection broke while a return was being saved and MySQL does not show the entry afterwards, the module holds the items until the server stops and then prints `return outcome unknown`. Do not replace the items by hand before that restart. After it, have the player join once, then run `/trade pending list`. If it shows a held entry for these items, follow the steps above. If there is no entry and the player did not receive the items either, give them the items named in the `return outcome unknown` line.

## Custom Text

You can edit the trade window title and seven common messages directly in `trade.yml`, with `&` color codes. As long as you have not changed them, each player sees the built-in text in their own language. Once changed, all players see the same text.

Other texts, such as the replies for toggling trades or blocking a player, are overridden in `plugins/UltiTools/pluginConfig/UltiTrade/messages/en.yml`. Write only the keys you want to change:

```yaml
trade.trade.toggle_on: "<green>You are open for trades!"
```

Save the file, then run `/ul reload UltiTrade`. See [Custom language](/en/guide/essentials/language) for the format.

If you are upgrading from 6.x, the old `lang/` files are no longer read. Use the [migration table](https://github.com/UltiKits/UltiTrade/blob/master/docs/migration-6x-to-7x.md#moving-customized-messages) to move your changed texts to the new keys.

::: tip Changing the message for incoming requests
`messages.request-received` in `trade.yml` is used only with `enable-clickable-buttons: false`. With buttons on, which is the default, change `trade.request.received_clickable` in the `messages/en.yml` file above.
:::

## Commands

Aliases: `/trade` and `/t`. The commands below need `ultitrade.use` and are player-only. For the admin commands, see [Handling Pending Returns](#handling-pending-returns).

| Command | Description |
|---------|-------------|
| `/trade` | Show the help and whether your own trading is on |
| `/trade <player>` | Send a trade request to the specified player. If that player has already sent you a request, it auto-matches and starts the trade |
| `/trade accept` | Accept an incoming trade request |
| `/trade deny` | Deny an incoming trade request |
| `/trade cancel` | Cancel the current trade in progress; items are returned |
| `/trade toggle` | Toggle your own trading on/off. When it is off, other players cannot send you requests, and you cannot send any either |
| `/trade block <player>` | Add a player to your trade blacklist (player must be online). Neither of you can then send the other a trade request |
| `/trade unblock <player>` | Remove a player from your trade blacklist (player must be online) |

For example: `/trade Steve`, `/trade block Griefer123`.

When you turn trading on or off or change your blacklist, the reply comes only after the database has confirmed the change. Do not switch servers before you get it.

- "Your trade settings are being saved" with a request to try again: 5 of your changes are still being saved. Wait until they are done.
- "Trade settings are still being loaded. Please try again in a moment.": you or the other player just joined, and the settings have not been read yet. Wait a moment before you send the request. If this does not stop, check the database connection.

When the server stops, the module waits up to 5 seconds for these changes. The console names every player whose change is still not confirmed; that change may not have been saved.

## Permissions

| Permission | Description | Default |
|------|------|------|
| `ultitrade.use` | Use trading, including Shift+right-click | OP |
| `ultitrade.admin` | Handle pending returns; `ultitrade.use` is needed as well | OP |

## Configuration

Config file path: `plugins/UltiTools/pluginConfig/UltiTrade/config/trade.yml`

```yaml
# ==================== Basic Settings ====================
request-timeout: 30                          # Trade request timeout (seconds, range: 5-600)
window-timeout: 0                            # Trade window time limit (seconds, range: 0-600, 0 leaves the trade window untimed, review still limited to 10 minutes)
max-distance: 50                             # Maximum trade distance (blocks, range: 0-1000, 0 removes only the same-world distance limit)
allow-cross-world: false                     # Allow cross-world trading

# ==================== Trade Features ====================
enable-money-trade: true                     # Enable money trading (requires Vault and an economy plugin)
enable-exp-trade: true                       # Enable experience trading
enable-shift-click: true                     # Enable Shift+right-click on players to initiate trades

# ==================== Tax Settings ====================
trade-tax: 0.0                               # Money trade tax rate (range: 0-1, 0 means no tax, 0.05 means 5%)
exp-tax-rate: 0.0                            # Experience trade tax rate (range: 0-1, 0 means no tax)

# ==================== Confirmation Settings ====================
confirm-threshold: 10000                     # Large trade confirmation threshold (combined money or combined exp at or above this needs a second confirmation, 0 means every trade)

# ==================== Log Settings ====================
enable-trade-log: true                       # Write trades to the trade log; statistics are counted even when this is off
log-retention-days: 30                       # Log retention period (days, range: 1-365)
cleanup-interval-hours: 24                   # Log cleanup interval (hours, range: 1-168)

# ==================== Multi-Server Settings ====================
server-name: ''                              # Name of this server in /trade pending list (empty uses the server folder name, at most 64 characters)

# ==================== Effect Settings ====================
enable-sounds: true                          # Enable trade sound effects (request, accept, complete, cancel, etc.)
enable-particles: true                       # Enable trade particle effects (visual feedback on complete/cancel)
enable-bossbar: true                         # Enable BossBar request countdown (progress bar at top of screen)
enable-clickable-buttons: true               # Enable clickable chat buttons ([Accept]/[Deny] on request)

# ==================== GUI Settings ====================
gui-title: "&6与 {PLAYER} 交易"              # Trade window title ({PLAYER} is replaced with the other player's name)

# ==================== Messages ====================
messages:
  request-sent: "&a已向 &f{PLAYER} &a发送交易请求！"
  request-received: "&e{PLAYER} &f请求与你交易！输入 /trade accept 接受"
  request-timeout: "&c交易请求已超时！"
  trade-complete: "&a交易完成！"
  trade-cancelled: "&c交易已取消！"
  trade-disabled: "&c对方已关闭交易功能！"
  player-blocked: "&c对方已将你加入黑名单！"
```

A new file contains the Chinese title and messages on every server, whatever its language. You can leave them as they are: players with an English client still see the built-in English text. Change a line only if you want your own wording.

::: warning
With `enable-trade-log: false`, old log entries are no longer cleaned up either. Statistics such as the number of trades and the amounts are not affected and are still updated. Trades made while the log is off are not added to it when you turn it on again.
:::

### Configuration reference

| Key | Type | Default | Constraint |
|---|---|---|---|
| `request-timeout` | number | `30` | 5–600 s |
| `window-timeout` | number | `0` | 0–600 s; 0 = no trade window limit, review still limited to 10 minutes |
| `max-distance` | number | `50` | 0–1000 blocks; 0 = no distance limit within the same world |
| `allow-cross-world` | bool | `false` | on / off |
| `enable-money-trade` | bool | `true` | on / off |
| `enable-exp-trade` | bool | `true` | on / off |
| `enable-shift-click` | bool | `true` | on / off |
| `trade-tax` | number | `0.0` | 0–1 |
| `exp-tax-rate` | number | `0.0` | 0–1 |
| `confirm-threshold` | number | `10000` | 0–1000000000; applies at or above the value, 0 = every trade |
| `enable-trade-log` | bool | `true` | on / off; affects only the trade log, not the statistics |
| `log-retention-days` | number | `30` | 1–365 days |
| `cleanup-interval-hours` | number | `24` | 1–168 hours |
| `server-name` | text | `''` | at most 64 characters, may be empty |
| `enable-sounds` | bool | `true` | on / off |
| `enable-particles` | bool | `true` | on / off |
| `enable-bossbar` | bool | `true` | on / off |
| `enable-clickable-buttons` | bool | `true` | on / off |
| `gui-title` | text | `"&6与 {PLAYER} 交易"` | nonempty |
| `messages.request-sent` | text | `"&a已向 &f{PLAYER} &a发送交易请求！"` | nonempty |
| `messages.request-received` | text | `"&e{PLAYER} &f请求与你交易！输入 /trade accept 接受"` | nonempty; used only with clickable buttons off |
| `messages.request-timeout` | text | `"&c交易请求已超时！"` | nonempty |
| `messages.trade-complete` | text | `"&a交易完成！"` | nonempty |
| `messages.trade-cancelled` | text | `"&c交易已取消！"` | nonempty |
| `messages.trade-disabled` | text | `"&c对方已关闭交易功能！"` | nonempty |
| `messages.player-blocked` | text | `"&c对方已将你加入黑名单！"` | nonempty |

If several servers share a database and their server folders have the same name, give each one a different `server-name`, so that you can tell them apart in `/trade pending list`.

### Message Placeholders

| Placeholder | Description |
|-------------|-------------|
| `{PLAYER}` | The other player's name |

### Keeping Your Data Safe

- `plugins/UltiTools/UltiTrade/server-id` holds an ID for this server. Back it up with the server and **never copy it to another server**. Without it, items from a trade cut short by a crash are not returned automatically.
- When the server stops, the module returns the items of open trades and waits for the database to finish writing. Set the stop timeout of your panel, container or service to **at least two minutes**, and do not kill the server earlier.
- With SQLite, a power loss or system crash can undo the last few writes. To avoid this, set `sqlite.synchronous` to `FULL` in `plugins/UltiTools/config.yml` and restart.
- With JSON storage, changes are saved only at the next flush (`datasource.flushRate`). A crash before that loses the latest changes.

## Usage Tutorials

### Scenario 1: Basic Item Trading

Follow [Quick Start](#quick-start) with 10 diamonds and an enchanted sword. Hover over the sword on the right and read its enchantments before confirming. If the sword changes, check it again. The three-second wait restarts.

### Scenario 2: Money Trading

With Vault and [UltiEconomy](/en/module/ultieconomy) active, check both cash balances using `/money`. Steve needs at least 100 cash.

1. Steve clicks the gold nugget on the left, enters `100` and submits. Check the amount and any tax in the window.
2. Both players confirm. With the default `trade-tax: 0.0`, Steve loses 100 and Alex receives 100. Verify both balances. The tax on `/pay` does not apply here.

<div class="module-gallery">

![Alex offers two loaves on the left. Steve offers an apple and 100. Neither player has confirmed.](/images/modules/gallery/ultitrade-offer-en.webp "Here Steve adds 100 to the food swap. Alex can hover over the gold nugget on the right to check the amount.")

![Steve sees the apple on the left and bread on the right. The signed book shows Alex has confirmed. The clock shows Steve has not.](/images/modules/gallery/ultitrade-confirm-en.webp "The sides switch in Steve’s view. Steve can still cancel.")

</div>

### Scenario 3: Experience Trading

Steve clicks the experience bottle on the left. Check the available points and submit `10`. These are **points**, not levels. With the default zero tax, Alex gains 10 points after both players confirm. You can offer experience and money in the same trade.

![The dialog shows 260 available experience points and an offer of 10.](/images/modules/ultitrade-xpinput-en.webp "Steve enters the 10 points to give Alex.")

### Scenario 4: Large Trade Confirmation

When the combined money or combined experience meets the `confirm-threshold` (default 10000):

1. Click the emerald to open a read-only review dialog. It shows item icons with the resource pack and a list without it.
2. Hover for item details and check both offers, including money, experience, taxes and net amounts.
3. To proceed, choose **Confirm trade**. Both players must confirm the same offer. A change means checking again.

To review further, choose **Back to trade** or press Esc. This leaves the trade open.

For tipped arrows and lingering potions, return to the trade window to check the original tooltip. The review shows the base potion duration, which may exceed the actual effect.

### Scenario 5: Managing Your Blacklist

If a certain player keeps spamming you with trade requests:

```
/trade block Griefer123    # Add to your blacklist
/trade unblock Griefer123  # Remove later if needed
```

Blocked players see the message "That player has blocked you!" when trying to trade with you.

To temporarily stop all trade requests:

```
/trade toggle    # Disable trading
/trade toggle    # Run again to re-enable
```

![Chat shows Trade disabled! followed by Trade enabled!](/images/modules/ultitrade-toggle-en.webp "Run /trade toggle again to start receiving requests.")

### Scenario 6: Setting Up Trade Tax

If you want to charge a 5% money tax and 3% experience tax on all trades:

```yaml
trade-tax: 0.05        # 5% money tax
exp-tax-rate: 0.03     # 3% experience tax
```

Tax is automatically deducted when the trade completes. For example, if Player A offers 1000 coins, the tax is 50, and Player B receives 950. The tax simply disappears; it is not paid into any account.

### Scenario 7: Restricting Trade Distance

To prevent cross-world trading and limit trade distance:

```yaml
allow-cross-world: false    # Disable cross-world trading
max-distance: 50            # Maximum 50 blocks distance
```

## PlaceholderAPI Variables

With PlaceholderAPI 2.12.3 or later installed, the following placeholders are available (identifier prefix: `ultitrade`):

| Placeholder | Description | Example Output |
|-------------|-------------|----------------|
| `%ultitrade_total_trades%` | Total number of completed trades | `42` |
| `%ultitrade_total_money%`<br>`%ultitrade_total_money_traded%` | Total money traded (given to others) | `15000.00` |
| `%ultitrade_total_exp%`<br>`%ultitrade_total_exp_traded%` | Total experience traded (given to others) | `8500` |
| `%ultitrade_trade_enabled%`<br>`%ultitrade_enabled%` | Whether trading is enabled for the player | `true` / `false` |
| `%ultitrade_enabled_display%`<br>`%ultitrade_trade_enabled_display%` | Trade status, shown in the player's language | `Enabled` / `Disabled` |
| `%ultitrade_is_trading%`<br>`%ultitrade_in_trade%` | Whether the player is currently in a trade | `true` / `false` |
| `%ultitrade_last_trade_time%` | Time of the last trade | `2026-02-13 14:30`, or `Never traded` |
| `%ultitrade_last_trade_ago%` | Time since last trade (relative) | `3 days ago` / `2 hours ago` / `just now`, or `Never` |
| `%ultitrade_blocked_count%` | Number of players in the blacklist | `2` |

Two placeholders in one cell do the same. The number of trades, the money, the experience and the times are always updated, whatever `enable-trade-log` says.

A placeholder can be empty for a while:

- Right after a player joins, until the settings have been read, all placeholders except `%ultitrade_is_trading%` and `%ultitrade_in_trade%` are empty.
- For a player who is not on this server, the first query is empty. Once the values have been read they are shown, and they are updated at most every 30 seconds.

## FAQ

### 1. What if the plugin doesn't work after installation?

Check these points:
- Make sure the JAR file is in `plugins/UltiTools/plugins/` (not the `plugins/` root directory)
- Confirm that UltiTools-API is version 7.15.0 or later
- Restart the server fully (not just `/ul reload` -- new modules require a full restart)
- Check the console for the "UltiTrade enabled!" log message. If the console language is Chinese, it reads `UltiTrade 已启用！`
- If money trading doesn't work, verify that Vault and an economy plugin (e.g. EssentialsX) are installed

### 2. Config changes not taking effect?

After saving the config file, use `/ul reload UltiTrade` to reload the configuration. Make sure your YAML formatting is correct (indentation must use spaces, not tabs), and check the reply. If a single value is out of range, or the title or a message is empty, the whole reload fails: the other settings you changed do not apply either, and the module keeps all its previous settings. Correct it and reload again. If the reply says that the reload was only partial, deal with the steps it lists. Requests already sent keep their old timeout, and trades already open keep their old time limit.

### 3. How to set up permissions?

See [Quick Start](#quick-start) for the LuckPerms command. Reserve `ultitrade.admin` for staff handling pending items. They also need `ultitrade.use`.

### 4. Money trading shows "not enabled"?

Money trading requires two prerequisites:
- Vault plugin installed
- An actual economy plugin installed (e.g. EssentialsX, CMI, etc.)

Vault alone cannot move money. Check that `enable-money-trade: true` is set in `trade.yml`. Run `/ul reload UltiTrade` after editing the file. Restart after adding plugins.

### 5. What happens when I close the trade window?

Pressing Esc in the trade window cancels the trade. Items you placed are returned to your inventory, and what does not fit drops at your feet, where only you can take it. Pressing Esc in the amount form or on the large-trade confirmation screen only returns you to the trade window; it does not cancel the trade.

### 6. What if a player dies during a trade?

It depends on whether both players had confirmed when the player died:

- **Not both confirmed yet**: the trade is cancelled at once. With `keepInventory` off, the dead player's offered items drop together with the rest of their inventory, anybody can pick them up, and they are not returned. With `keepInventory` on, they are returned to that player.
- **Both confirmed, not respawned when the settlement starts**: the trade is cancelled. The dead player's offered items do not drop and are returned after the respawn, whatever `keepInventory` is set to.
- **Both confirmed, respawned before the settlement starts**: the trade completes as usual.
- **Death after the settlement**: the trade is already complete and does not change.

When the trade is cancelled, both players see `Trade cancelled!` and who died, the other player gets their own items back at once, and no money or experience moves.

### 7. What if one player goes offline during a trade?

If someone leaves before settlement, the trade is cancelled. Each player gets their own items back. The offline player should free up space and rejoin. After payment, leaving does not undo the trade. If the result is unclear, check both inventories, balances and [pending returns](#handling-pending-returns).

### 8. Where are trade logs stored?

Trade logs are stored in the database chosen in the UltiTools settings. The default SQLite file is `plugins/UltiTools/sqliteDB/UltiTrade.db`. Entries older than `log-retention-days` are cleaned up shortly after startup and then every `cleanup-interval-hours`.

### 9. How do I uninstall it?

Run `/upm uninstall UltiTrade`. It takes effect at the next restart, and trading keeps working until then. Deal with all pending returns before you uninstall.

## Upgrading

::: warning Servers that share a database must be upgraded together
**Stop every server** that shares the database, back up settings and data, replace UltiTools and UltiTrade on each of them, and start them only **after all of them have been replaced**. Do not run old and new versions at the same time.
:::

1. Ask players to finish all trades, then stop every server that shares the database.
2. Make a complete backup with [the steps in the upgrade guide](/en/guide/upgrade#backup). This module needs three things from it: the database, the player data, and the `plugins/UltiTools/UltiTrade/server-id` file (it does not exist yet if you are upgrading from 3.0.0 or earlier).
3. If you come from 3.0.0 or earlier and already use MySQL, run [mysql-trade-log.sql](https://github.com/UltiKits/UltiTrade/blob/master/docs/mysql-trade-log.sql) once while the servers are stopped. Running it again is harmless. Without it, trades still complete, but a trade with a very long item list can be missing from the trade log. New MySQL installations, SQLite and JSON do not need this step.
4. On every server, remove the old UltiTools and UltiTrade JARs, then install the new ones.
5. Start the servers.

When you update from 4.0.0 or later, settings and saved data do not change, and you can skip step 3.

If you are upgrading from 6.x, let players collect their pending item returns on the original server **before** the upgrade, see [Before upgrading](https://github.com/UltiKits/UltiTrade/blob/master/docs/migration-6x-to-7x.md#before-upgrading). Texts you changed have to be moved to a new place, see [Custom Text](#custom-text).

**Going back to 3.0.0**: finish all trades and stop the servers normally first. If there was a crash, start the newer version you are using once more so that it can recover the items before you change the JAR. If several servers share a database, stop all of them and go back on all of them together, not on just one. To take the whole server back to the time before the upgrade, see [Going back to an older version](/en/guide/upgrade#rollback) in the upgrade guide.

## Changelog

For the full notes, see the [UltiTrade releases page](https://github.com/UltiKits/UltiTrade/releases).

### v5.1.0 (2027-01-01)

The large-trade review shows both offers, tax and net amounts together. Review again if either offer changes. Leaving the review unanswered for 10 minutes cancels the trade and returns the items even with `window-timeout: 0`. The trade window now has a summary in the bottom center and a confirmation emerald at bottom right. Requires UltiTools-API 7.15.0 or later. [Full release notes](https://github.com/UltiKits/UltiTrade/blob/v5.1.0/CHANGELOG.md#510---2027-01-01).

### v5.0.0 (2026-12-31)

Requires UltiTools-API 7.15.0 or later. Entering money or experience requires dialog support. Press Esc to return to the trade with your offer unchanged. [Full release notes](https://github.com/UltiKits/UltiTrade/blob/v5.0.0/CHANGELOG.md#500---2026-12-31).

### v4.1.1 (2026-12-26)

Requires UltiTools 7.8.0 or later. Settings and saved data do not change. See [Upgrading](#upgrading) for the steps and the [release page](https://github.com/UltiKits/UltiTrade/releases/tag/v4.1.1) for the full notes.

#### Changed

- Items of a trade that do not fit in the recipient's inventory and lie on the ground can now be taken by the recipient only, also after a restart. Before, other players could not take them, but hoppers, hopper minecarts and mobs that pick up items could. Items that 4.1.0 dropped before the update stay as they were. See [Where Returned Items Go](#where-returned-items-go) for the exceptions.

#### Fixed

- When the database fails at startup and again shortly afterwards, a player no longer receives the items of a cancelled trade twice.

### v4.1.0 (2026-12-25)

Requires UltiTools 7.8.0 or later. See [Upgrading](#upgrading) for the steps and the [release page](https://github.com/UltiKits/UltiTrade/releases/tag/v4.1.0) for the full notes.

#### Added

- `/trade pending return <id>` gives the items of an interrupted settlement back to the player who offered them. Before, they could only be given to the other trader or voided. Entries left by 4.0.0 to 4.0.3 can be returned too. See [Handling Pending Returns](#handling-pending-returns).
- `/trade` lists the `/trade pending` commands in the help for administrators.

#### Changed

- Items of a cancelled or completed trade that do not fit in the inventory still drop at the recipient's feet, but now no other player can pick them up. The same applies when the module or the server stops during a trade, and to items dropped at an offline owner's last location. With `keepInventory` off, the items offered by a player who dies during a trade remain ordinary death drops, which anybody can pick up. See [Where Returned Items Go](#where-returned-items-go).
- For an entry left by an interrupted settlement, `/trade pending list` and the warning at startup say who offered the items, who is the recipient, and which command to use after checking the payment. Entries left by 4.0.0 do not have the agreed amounts but show the rest.

#### Fixed

- `/trade pending list` no longer shows an entry whose items this server has already handed over while the database still refuses to remove the entry, and `return`, `redeliver` and `void` leave it alone.

### v4.0.3 (2026-12-25)

Requires UltiTools 7.8.0 or later. Settings and saved data do not change. See [Upgrading](#upgrading) for the steps and the [release page](https://github.com/UltiKits/UltiTrade/releases/tag/v4.0.3) for the full notes.

#### Fixed

- When a player dies after both confirmed and has not respawned by the settlement, the trade is now cancelled, both players are told who died, and no money, experience or items move. Before, the trade completed, and the experience the dead player received was gone after the respawn. This applies with `keepInventory` on or off.
- The living player then gets their own items back at once, and the dead player after the respawn. If the player has already respawned by the settlement, the trade completes as usual.

### v4.0.2 (2026-12-25)

Requires UltiTools 7.8.0 or later. See [Upgrading](#upgrading) for the steps and the [release page](https://github.com/UltiKits/UltiTrade/releases/tag/v4.0.2) for the full notes.

#### Fixed

- With `enable-trade-log: false`, completed trades now count in the players' statistics: the number of trades, the money, the experience and the last trade time. The setting only decides whether trades are written to the log. Statistics missed up to 4.0.1 are not added later.
- A trade whose log entry cannot be written is no longer left out of the statistics.
- Items kept for a player who was dead when a trade ended now always arrive after the respawn. Before, if the database saved them very quickly, they came only at the next join; none were missing.
- In an existing `config/trade.yml`, the comments of `enable-trade-log` and `confirm-threshold` are updated at the first start. Your values and the comments you changed yourself are kept.

### v4.0.1 (2026-12-25)

Requires UltiTools 7.8.0 or later. See [Upgrading](#upgrading) for the steps and the [release page](https://github.com/UltiKits/UltiTrade/releases/tag/v4.0.1) for the full notes.

#### Changed

- Trade settings are now read and saved in the background. Right after a player joins, until the settings have been read, a trade request to or from that player is answered with a request to try again, and the player's statistics placeholders are empty.
- For a player who is not on this server, the first query of a placeholder returns empty text. Later queries return the values, which are read again at most every 30 seconds.

#### Fixed

- While the database does not answer, a player joining, `/trade toggle`, `/trade block`, `/trade unblock`, trade requests, `/trade help` and the placeholders no longer freeze the server.
- If the items waiting for a player cannot be read at the join, the module tries again while the player is online and hands them over once the database is back, without rejoining.
- Items are no longer lost when a trade ends, the inventory is full and another plugin cancels the drop. They are returned at a later join, once there is room.
- A player who dies between the confirmation and the end of the settlement no longer loses the items they received; they arrive after the respawn.
- For an entry left by a crash during the payment, `/trade pending list` now also shows the other trader and the money and experience both sides agreed to pay, before tax.
- The large-trade texts now say that the second confirmation is needed at or above the threshold.
- The Chinese amount form no longer tells players to type in chat.

### v4.0.0 (2026-12-23)

See [Upgrading](#upgrading) for the steps.

#### Changed

- Requires UltiTools 7.8.0 or later.
- Items in an open trade are now saved as they change. After a server crash, players get them back at their next join. The module creates `plugins/UltiTools/UltiTrade/server-id`; back it up with the server and never copy it to another one.
- A player who dies during a trade with `keepInventory` off now drops the items they offered; before, the items were returned to them.
- The trade window now shows the tax and the amount actually received.
- When a death ends a trade, both players and the trade log are told who died.
- A player without `ultitrade.admin` who runs `/trade pending list` is now told which permission is missing.

#### Fixed

- A slow or locked database no longer freezes the server when a player with pending returns joins, or when a trade is cancelled after a player who offered items went offline. The items are handed over once the database is back, without rejoining.
- When storage fails while you handle a pending return or change trade settings, the messages no longer say that nothing was changed.
- With a 100% trade tax, trades no longer fail because the economy plugin refuses a payment of zero.
- The confirm button no longer turns green before it can be used, and players are told when the amount form cannot be shown or times out.
- On MySQL, trades with emoji in item names or descriptions are now logged and counted.
- Expired trade logs are also cleaned up shortly after startup, so servers that restart often no longer keep them forever.

### v3.0.0 (2026-12-06)

#### Changed

- Requires UltiTools 7.1.0 or later, Paper 26.3 and Java 25.
- Custom texts now go into the `messages/` directory; old `lang/` files are no longer read. Startup and reload no longer rewrite the title and messages in `trade.yml`; unchanged ones are shown in each player's language.
- The trade window now has 16 slots per side and supports Shift-placing, number keys, right-click splitting and dragging. Items you take back go to the cursor first.
- Money and experience are entered in a form instead of chat.
- After either player changes the offer, the confirm button is locked for 3 seconds.
- The optional PlaceholderAPI integration requires 2.12.3 or later.

#### Fixed

- Fixed incorrect item returns when a trade is cancelled or a payment fails.

### v2.1.0 (2026-11-09)

#### Added

- `window-timeout`: an optional time limit for the trade window, `0` (no limit) by default.
- `server-name`: the name of this server in `/trade pending list`.

#### Changed

- If saving an offline player's items fails and their last location is not known, the items go to the player who started the trade instead of dropping at the world spawn.
- Items that do not fit when a player joins stay saved instead of dropping.

#### Fixed

- Experience amounts with decimals (such as `1.5`) are now refused.

### v2.0.0 (2026-10-21)

#### Added

- A console warning for each removed setting still in `config/trade.yml`. The seven settings this
  version removes (`trade-timeout`, and `messages.toggle-on`, `messages.toggle-off`,
  `messages.block-success`, `messages.unblock-success`, `messages.already-blocked`,
  `messages.not-blocked`; see "Removed") stay in the file of a server upgraded from an earlier
  version, because the framework never deletes a key from an operator's file. While any of them is
  there with a value, the module logs one warning per key when it is enabled and on every reload of it
  (`/ul reload` or `/ul reload UltiTrade`), naming the file and the key and saying where the setting
  went; the key can simply be deleted. A key left with no value (`trade-timeout:` or `~`) is not
  reported: Bukkit drops it when reading the file, so it reads back as absent
  (UltiKits/UltiTrade#17, UltiKits/UltiTrade#18).

#### Changed

- This version requires UltiTools 6.3.0 or later and declares `api-version: 630` in `plugin.yml`,
  up from `620` in the last released version, 1.0.0. Earlier frameworks cannot load this version;
  update the framework before installing it. Restart the server to load the module
  (`/ul reload` does not load a new module JAR) (UltiKits/UltiTools-Reborn#544).

- `plugin.yml` now declares `identify-string: ultitrade`, the key of this module's entry in the
  UltiCloud catalogue. The framework's update check and `/upm update` skip a module that does not
  declare it, so this module now takes part in both: a later published version carrying the same key
  is reported at startup and can be installed with `/upm update` (UltiKits/UltiTools-Reborn#474).

- Message and title settings in `config/trade.yml` — the trade-window title (`gui-title`) and the seven
  messages (`messages.request-sent`, `request-received`, `request-timeout`, `trade-complete`,
  `trade-cancelled`, `trade-disabled`, `player-blocked`) — are written in the server's language when the
  module starts, and the file is what the module shows (for example `messages.trade-complete: '&aTrade
  completed!'` under `language: en`); previously they were fixed Chinese text, so `language: en` had no
  effect on them. A setting that is still built-in text — in any language, or a default an earlier
  version shipped — follows `language`: it is rewritten when the module starts or after `/ul reload`. A
  setting you edited is kept. To keep a built-in text but stop it following `language`, change at least
  one character. Under `language: zh` every one of them keeps exactly the Chinese text earlier versions
  shipped. The language entries `request_sent`, `request_received`, `trade_disabled_target` and
  `player_blocked`, which no code reads any more, are removed; the texts written into `trade.yml` come
  from `message_request_sent`, `message_request_received`, `message_trade_disabled` and
  `message_player_blocked` (UltiKits/UltiTrade#16). The text written is this module's built-in text: edit these settings in `config/trade.yml`; an edit of the extracted
  language file does not change them (earlier versions never read them from the language file either).

- The replies to `/trade toggle`, `/trade block` and `/trade unblock` — trading turned on or off, a
  player added to or removed from your trade blacklist, and the refusals for a player who already is
  or is not on it — now come from this module's language file, `lang/<language>.yml` beside the
  `config` folder (entries `trade_toggle_on`, `trade_toggle_off`, `block_success`, `unblock_success`,
  `already_blocked`, `not_blocked`), so they follow the server's `language` setting: English under
  `language: en`, Chinese under `language: zh`. Previously each was a fixed Chinese sentence under
  either setting. The wording is now the language file's, which changes five of the six Chinese
  replies as well: the two toggle replies no longer add a second sentence about whether other players
  can send you trade requests; the already-blocked and not-blocked refusals now say "already in the
  blacklist" and "not in the blacklist" instead of "in your trade blacklist"; and the unblock reply is
  reworded slightly ("removed from the trade blacklist"). Only the block-success reply reads exactly as
  before. In English the already-blocked and not-blocked refusals say "your blacklist". The rest of the
  command's text follows `language` as well; see "Fixed" (UltiKits/UltiTrade#17).

#### Fixed

- Re-check the shared cross-world and distance policy at acceptance using current player locations
  and configuration, including clickable acceptance and reverse-request auto-accept. Refusal consumes
  the request and its BossBar and starts no trade; a policy reload applies at acceptance without
  invalidating requests during reload (UltiKits/UltiTrade#79).

- `allow-cross-world: false` now refuses trade requests between worlds even with `max-distance: 0`.
  The world policy is checked independently of the distance limit; zero removes only the same-world
  distance limit. Explicitly allowed cross-world requests remain allowed at both zero and positive
  limits (UltiKits/UltiTrade#78).

- A trade's money now moves only when the economy confirms it. The trade checked each payer's balance, then withdrew and
  paid without reading whether the withdrawal succeeded, so a withdrawal refused after the check (the balance changed,
  for example on another server sharing the economy's database) still paid the other player, and the items still moved.
  Now both payers are withdrawn first; if either withdrawal is refused or fails, whatever was withdrawn is refunded and
  the whole trade is cancelled: no money, experience or item moves, no tax is taken, and both players are told the
  balance changed and nothing was transferred. A payment that is refused or fails cancels the trade the same way, and a
  refund that fails is logged at SEVERE naming both players, their UUIDs, the amount and the currency, and the players are
  then told a balance could not be restored and an operator was notified. Every balance and
  experience check now also runs before anything moves: too little experience used to cancel the trade after the money
  had already moved (UltiKits/UltiTrade#58).

- On servers sharing one database, a stake waiting to be returned to a player is handed over once, not again at every
  server hop. A join used to decide whether an earlier hand-over had reached the player by looking in the player's
  data on its own server, which another server cannot see, so a player who moved between servers was given the same
  items on each. The table now records each hand-over's state: a join first marks the entry CLAIMED with one
  conditional write (only one server can), and the entry is removed once the player's data save returns; the part
  that did not fit becomes a new, unclaimed entry in the same transaction. An entry left CLAIMED by a crash or a failed
  save is never handed over again automatically: the console warns at start-up and on every reload with the number of
  such entries, and the new `/trade pending list`, `/trade pending redeliver <id>` and `/trade pending void <id>`
  commands (permission `ultitrade.admin`, console-usable) list each one (player name and UUID, items, claim time,
  server) and let the operator, after checking the player, hand it over again or discard it; meanwhile the player is
  told at each join that a return is waiting for an administrator's check. All servers sharing the
  database must be upgraded together (see the README's known limitations). An entry that an earlier build had marked
  for hand-over when the server was upgraded is settled from the player's data first, so a single server neither hands
  it over again nor loses it (UltiKits/UltiTrade#55).

- A stake waiting to be returned to a player is no longer handed over when its stored entry was deleted after the
  player's join read it (by an administrator, or by another server sharing the database). The write for the entry
  matched no row and wrote nothing, but the items were given anyway and the entry was treated as updated. The join's
  claim of the entry now does not apply to a deleted row: the hand-over is undone and a line names the player and the
  entry (UltiKits/UltiTrade#53).

- A save of a player's trade settings whose stored row no longer exists is now reported as failed on every storage
  type. The module keeps each player's settings in memory for the server's lifetime, so if their
  `trade_player_settings` row was deleted while the server ran, the next toggle, block, unblock, post-trade
  statistics update or the save at shutdown wrote nothing and passed as saved on SQLite and MySQL (only the JSON
  backend reported it). A change that reaches no row is now logged as `Failed to save player settings: <player>`,
  the same line a failed write logs; there is no save at shutdown any more
  (UltiKits/UltiTrade#52, UltiKits/UltiTrade#54).

- A change to a player's trade settings is no longer lost at the next restart when their stored row was deleted
  while the server ran. Such a save matched no row and wrote nothing (since UltiKits/UltiTrade#52 it was at least
  logged as failed), while the player's chat confirmed the change. The next change now re-creates the row with the
  current settings (those this server last held for the player while they are online here) and logs a WARNING naming
  the player. If another server sharing the database has already created a row
  for that player, the settings are written onto it instead; a player's settings row now takes the player's UUID as
  its id, so two servers creating or re-creating it at once leave one row, not two (UltiKits/UltiTrade#57).

- On servers sharing one database, a player's trade settings and trade statistics changed on another server are no
  longer reverted or lost. The module kept each player's settings in memory for the server's lifetime and wrote that
  whole copy back on every change and again at shutdown, so a setting another server had changed in between went back
  to the old value, and a trade completed on another server was lost from `total_trades` and the money and experience
  totals. Now a player's settings are cached only while the player is online on this server (loaded on join, dropped on
  quit) and never written back: nothing is written at quit or at shutdown. Every change — `/trade toggle`,
  `/trade block`, `/trade unblock`, a new player name at join, and the statistics of a completed trade — reads the
  stored settings again, applies only that change and writes it only if the stored settings still hold what was read;
  otherwise it reads them again and re-applies the change, up to three times. A toggle flips the stored state, so two
  toggles on two servers both count. If another server keeps changing the settings, the module logs
  `Failed to save player settings: <player>: the stored row kept changing …` and tells the player to try again
  (`settings_busy`: "Your trade settings are being saved right now; please try again in a moment."); a change the storage refused is no longer confirmed — the player gets `settings_not_saved` and the
  console line names the player and the error. Three costs come with this: `/trade toggle`, `/trade block` and
  `/trade unblock` now write on the main thread before replying (they wrote in the background), so with MySQL each
  waits for two to eight database round trips; each join does one database read on the main thread; and a placeholder
  for an offline player queries the database on every evaluation (an offline player used to be cached for the
  server's lifetime). A server makes one player's settings writes one at a time; no player waits for another player's
  write. On the main thread a command, a join or a settings read waits at most about 50 ms (one tick) for that player's
  write in progress (the post-trade statistics): a command that would wait longer answers `settings_busy` and changes
  nothing; a join then reads nothing and caches nothing — a new player name is then written by the player's next
  settings write, which always carries the live name — and an uncached read reads the stored settings without caching
  them (UltiKits/UltiTrade#54).

- A trade withdrawal or deposit whose economy call threw now logs a SEVERE line an operator can act on:
  `Outcome unknown: taking <amount> from <player> for a trade failed with an error, so the trade treats it as not
  taken, but the economy may have taken it. Check <player>'s balance for <amount>` (and the same for paying), with
  the amount in full (`12345678.9`, not `1.23456789E7`). It was a WARNING that said only "it counts as refused". The
  trade still counts such a call as refused; a call that committed and then threw is documented as a known
  limitation. A refund or take-back that throws now logs only this line, not also the certain "give it back by hand" /
  "take it back by hand" line, which would have had an operator correct a call that went through a second time; a
  refused refund or take-back keeps that line (UltiKits/UltiTrade#60).

- A player at a very high level no longer reads a negative experience total. From 15,466 levels (for example after
  `/xp set <player> 16000 levels`) the total overflowed, so the experience prompt and the trade window showed a negative
  number and every experience offer was refused as insufficient. The total is now exact up to 21,863 levels. Above
  that it exceeds 2,147,483,647 points and cannot be counted exactly, so such a player cannot offer experience: the
  experience slot and the amount prompt answer `exp_total_unreadable` ("Your experience is too high to be counted
  exactly …"), the trade window shows that line instead of a total, and a trade whose offer was set before the player
  reached such a level is cancelled before anything moves (`cancel_reason_exp_unreadable`). Taking an offer off the
  capped total would have rebuilt the player hundreds of millions of points below their real total. Sums of
  experience past the int range are counted in full: two large offers still require the large-trade confirmation,
  and the logged experience tax and `total_exp_traded` no longer wrap to negative numbers. Paper's own
  experience arithmetic drifting above about 411,616 points is documented as a known limitation (UltiKits/UltiTrade#65).

- `exp-tax-rate: .nan` no longer breaks experience trades: a rate that is not greater than zero, NaN included, takes no
  experience tax. NaN used to throw while the tax was computed — in a completing trade after the money had already
  moved, and in both trade windows (UltiKits/UltiTrade#65).

- `/ul reload UltiTrade` (and a bare `/ul reload`) no longer reports a plain success when part of this module's
  reload failed. If rescheduling the trade-log cleanup task, applying `enable-money-trade`, or voiding open trades'
  confirmations and redrawing their windows fails, or one player's open trade window cannot be redrawn, the module
  still logs that error and runs the rest, and the reply and the framework's reload log line now say the reload was
  partial and name each step that did not reload, with its cause, or the players whose window still shows the
  previous terms (UltiKits/UltiTrade#50).

- `config/trade.yml` now writes its comments in the server's language. All twenty-four comments (every setting
  in the file) used to be Chinese-only, so a fresh install under `language: en` got a file with Chinese comments.
  Each is now a language-file key that the framework resolves in the server's `language` every time it writes
  the file, with an English and a Chinese entry in `lang/en.yml` and `lang/zh.yml`. On an existing server the
  comments the framework wrote on these settings, the Chinese ones earlier versions wrote included, switch to
  the server's language at the next start, and after you change `language` and run a bare `/ul reload`; values are
  untouched, and a comment you wrote yourself is kept as you wrote it (UltiKits/UltiTools-Reborn#611)
  (UltiKits/UltiTrade#51).

- An unrelated plugin refusing the large-trade confirmation page's own `InventoryOpenEvent` no longer
  leaves the player with no trade UI at all while the trade keeps running with both stakes locked. The
  trade window this page was meant to replace is already closed by the time it tries to open, and
  `HumanEntity#openInventory` returns `null` for a refused open rather than throwing, so the failure
  went unnoticed before. The player is now sent back to the trade window instead, exactly as clicking
  the page's own Cancel would -- the trade is not cancelled outright, since nothing about the player's
  offer changed (UltiKits/UltiTrade#47 review).

- A reload that fails to build or open the replacement trade window for an open large-trade
  confirmation page now cancels that trade and returns both stakes, instead of leaving the page
  dismissed and inert (its buttons and Esc now do nothing) while the trade keeps running with both
  stakes locked, recoverable only by someone noticing and cancelling it by hand. The reload's own
  per-player error log for the failed redraw is unchanged (UltiKits/UltiTrade#47 review).

- An unrelated plugin closing a player's large-trade confirmation page, or opening its own window over
  it, no longer leaves the trade running with both stakes locked and no window until someone cancels
  it by hand. Paper reports the identical `PLUGIN`/`OPEN_NEW` reason whether this module's own close
  (a button click, completing or cancelling the trade, a reload redraw) caused it or an unrelated
  plugin did, so those two could not be told apart by the reason alone; every one of this module's own
  closes now marks the page first, and a `PLUGIN`/`OPEN_NEW` close that arrives unmarked is treated as
  terminal, the same as death or disconnect already were (UltiKits/UltiTrade#47 review).

- A money or experience amount a player just typed can no longer be discarded by cancelling their
  trade a tick later. Typing an answer claims it instantly (removed from the pending-prompt map) but
  applies it only afterward, on the server thread; the close-guard's own deferred check -- scheduled
  the instant the prompt itself closed the trade window, before the prompt was even registered -- could
  run in that gap and, seeing no pending prompt, cancel the trade as though the player had never
  answered. The claimed-but-not-yet-applied answer is now tracked separately so the close guard still
  recognises it (UltiKits/UltiTrade#47 review).

- Two console lines name a file path or a world exactly as they are: the warning about a setting this
  version no longer reads, and the error for staked items that could not be saved and were dropped. A path
  or world name containing `{KEY}`, `{REASON}` or `{ITEMS}` used to be rewritten, because it was inserted
  before those placeholders were filled. Every placeholder of the line is now filled in one pass (the same
  fix as UltiKits/UltiMail#37).

- When `/ul reload UltiTrade` makes money trading unavailable (money trading turned off, or no economy
  provider found), the money offered in every open trade is withdrawn and both players are told, so the
  rest of the trade can still complete; experience offers are withdrawn the same way when experience trading
  is turned off. While either is unavailable, its chat prompt accepts `0` to withdraw an offer. Before, such
  an offer could not be withdrawn and the trade could only be cancelled (UltiKits/UltiTrade#28).

- A money or experience prompt left over from a cancelled trade no longer affects a trade the player opens
  afterwards: its 10-second timeout no longer reopens the old trade's window (which cancelled the new trade
  and told both players so), no longer closes a prompt opened in the new trade, no longer stops closing the
  new trade's window from cancelling it, and an amount typed for it is answered with `The trade has ended!`
  instead of being applied to the new trade (UltiKits/UltiTrade#40).

- A trade whose money or experience meets `confirm-threshold` completes once both players have confirmed
  through the confirmation page, exactly as a smaller trade does. Before, the page only recorded the
  confirmation, so such a trade could never complete (UltiKits/UltiTrade#21).

- Clicking Confirm on a trade whose money or experience meets `confirm-threshold` now opens the
  confirmation page and leaves the trade running. Before, closing the trade window to open the page
  cancelled the trade first, returning every item, and the page then opened on a trade that no longer
  existed (UltiKits/UltiTrade#23). The page's Cancel button, or closing the page with Esc, returns to the
  trade window; a page closed for the player (the trade cancelled or completed, a reload, another window
  opened over it) is not treated as Cancel, and only the player the page was shown to can answer it. Its
  Confirm button confirms only the offer the page showed — if either player changed an
  offer while it was open, nothing is confirmed and the player is told to check the trade again. An amount
  typed at the money or experience prompt is applied on the server thread, so it cannot land between
  that check and the confirmation.

- In the trade window, clicking one of your own empty slots with nothing in hand, or opening the money or
  experience prompt, no longer clears both players' confirmations. Confirmations are cleared only when an
  offer actually changes, and both windows are then redrawn; re-entering the amount already offered at
  a prompt is not a change. Before, such a click cleared them without redrawing, so a player still looked
  confirmed while the trade could not complete (UltiKits/UltiTrade#36).

- The money and experience chat prompts refuse `NaN` and `Infinity` with `Invalid amount!`. Before,
  `NaN` was accepted as the money offer; the money transfer was then skipped while the items still moved,
  and the other player saw `NaN` (UltiKits/UltiTrade#29).

- On the large-trade confirmation page, a side offering four or more items shows three item previews
  and the "N more items" count in a slot of its own; the count used to cover the third preview, so only
  two items were visible (UltiKits/UltiTrade#22).

- The large-trade confirmation page's item previews now carry the `---Trade item---` marker line in
  their lore; it was built and then discarded (UltiKits/UltiTrade#43).

- A trade window always shows what both players have staked. Five of the seven ways a trade window
  opens — after the money or experience prompt times out, after a `cancel` reply to the prompt, and on
  the two large-trade confirmation paths — showed an empty trade while both stakes were still in it,
  so a player could confirm a trade whose contents they could not see (UltiKits/UltiTrade#35).

- If a trade is cancelled while one participant cannot be found on the server, that participant's
  staked items are kept and handed back when they next join, instead of being destroyed. They are
  saved in a new table, `trade_pending_returns`; if they cannot be saved they are dropped at the
  player's last known location, and the console names the player and the items in both cases.
  At the join only what fits in the inventory is handed over; the rest stays saved, the player is
  told how many items are still kept and to free some space and rejoin, and nothing is dropped. With
  SQLite or MySQL storage a server crash during the hand-over never duplicates an item; the hand-over is
  held for the operator (see the UltiKits/UltiTrade#55 entry above); with JSON storage the list
  reaches the disk only at the next flush (`datasource.flushRate`), so a crash within that window can
  hand a stake over a second time (UltiKits/UltiTrade#32).

- `language: en` now applies to everything this module shows or logs: every `/trade` reply and its
  help, the trade request (clickable buttons, their hover text and the countdown BossBar), the
  request, accept, deny and cancel replies and every cancellation reason, the trade window and the
  large-trade confirmation page (titles, item names, lore, buttons, tax lines), the money and
  experience input prompts and replies, the PlaceholderAPI display values (`enabled_display`,
  `last_trade_time`, `last_trade_ago`), the command description, and the console lines. Most of this
  was fixed Chinese text in every language, although the language files already held English text for
  much of it that no code read; the console lines were fixed English text and now follow
  `language: zh` too (UltiKits/UltiTrade#16). Language keys were renamed: the few lines that used a
  Chinese sentence as their language key now use ASCII keys. The rest of this entry applies to UltiTools 6.x only; for the current way see [Custom text](#custom-text). If you customised this module's messages in your own language file -- a copy of an official file
  whose name starts with that file's language code and a hyphen (for example `lang/en-myserver.yml`),
  selected with `language: en-myserver` in `plugins/UltiTools/config.yml` -- re-apply those edits to the new
  keys; until then each renamed line shows the text of the official language the name starts with. A copy
  whose name does not start with an official language code and a hyphen is still read, but every message
  it lacks then shows in English, with one warning. An edit made directly in an official language file (`lang/en.yml`, `lang/zh.yml`) is not
  kept: the framework restores the official files at every start and on every module reload and keeps the edited file as `.bak`
  (UltiKits/UltiTools-Reborn#616).

- Reloading this module (`/ul reload UltiTrade`) now re-reads `config/trade.yml` and refreshes the
  language files, so an edited value such as `max-distance` applies without a restart. Previously
  this module's reload method replaced the framework's and only logged a line, so neither step ran.
  UltiTools 6.3.0 also reports `@ConditionalOnConfig` drift and logs its own per-module reload line
  at this point (UltiKits/UltiTrade#15).

- `/ul reload UltiTrade` now also applies `enable-money-trade`, `enable-trade-log` and
  `cleanup-interval-hours`. The module's new reload hook re-runs the Vault economy lookup, so turning
  money trading on or off takes effect without a restart, and reschedules the old-log cleanup task, so
  turning `enable-trade-log` off stops that task, turning it on starts one, and a changed interval
  replaces it. Previously the economy lookup and the cleanup task were set up only when the module
  started, so turning money trading on, and any change to the cleanup task, took effect only after a
  restart. A trade request that is already pending keeps the timeout it was sent with; a changed
  `request-timeout` applies to requests sent after the reload (UltiKits/UltiTrade#26).

- A trade in which either player still has money offered is now cancelled if money trading is not
  available at the moment the trade completes. This completion guard applies only if an unavailable
  money offer is still present; a reload withdraws such offers instead (see below). No money moves, each
  player gets back the items they offered, and both players are told that money trading is currently
  unavailable, instead of the items and experience being exchanged without the offered money. While
  money trading is unavailable, the chat amount prompt also refuses a money amount instead of accepting
  it (UltiKits/UltiTrade#26).

- `/ul reload UltiTrade` now voids the confirmations of every open trade that had one and tells both
  players to confirm again, so a trade no longer completes on terms such as `trade-tax`, `exp-tax-rate`
  or `confirm-threshold` that the reload changed after a player confirmed. A trade in which either
  player still has experience offered is likewise cancelled if `enable-exp-trade` is off when it completes,
  instead of the items being exchanged without the experience, and the chat amount prompt refuses an
  experience amount while `enable-exp-trade` is off (UltiKits/UltiTrade#26).

- `/ul reload UltiTrade` now redraws every open trade window from the reloaded configuration, so its
  title, money and experience availability and taxes match what the trade will charge. Money and
  experience offers made unavailable by the reload are withdrawn and both confirmations are cleared;
  all other offers are kept, and the trade continues for both players to confirm again. An open
  large-trade confirmation page is replaced with a trade window and the trade
  keeps running; the player confirms again from that window (UltiKits/UltiTrade#27).

- Players can no longer take the display item out of the money slot of the trade window while money
  trading is off, out of the experience slot while experience trading is off, or the glass pane out of
  an empty item slot, by clicking it. Every click in the trade window is now cancelled before its action
  runs (UltiKits/UltiTrade#25).

- `/upm uninstall UltiTrade` now runs this module's own cleanup (trade service shutdown,
  PlaceholderAPI expansion unregistration) first, then the framework's command unregistration, then
  its listener unregistration, so after the uninstall the module's commands are really removed and
  its listeners stop firing. Previously this module's unload method replaced the framework's, so both
  its commands and its listeners stayed active until the server restarted (UltiKits/UltiTrade#15).

- Taking a placed item back out of the trade window no longer destroys it when the acting player's
  inventory is completely full: whatever does not fit is now dropped at that player's feet, the same
  overflow handling a cancelled or completed trade already uses when it returns items. Previously the
  item was silently destroyed while the slot reverted to its glass-pane placeholder in both trade
  windows as if the removal had succeeded (UltiKits/UltiTrade#20).

- A stained glass pane that a player placed into one of their own trade slots is no longer destroyed
  when another item is placed over it, and can now be taken back out at all. Which action a click on
  an own item slot performs is now read from the offer the trade session holds, not from the material
  of the item drawn in that slot, so a pane the player offered is no longer mistaken for the
  empty-slot placeholder. Clicking an own slot that already holds an offer while holding an item now
  swaps them: the held item takes the slot and the stored offer returns to the player, dropping at
  their feet if it does not fit. Previously that click destroyed a stored pane outright, and for any
  other stored item it took the item back while leaving the held item on the cursor
  (UltiKits/UltiTrade#31).

- Stopping the server, or uninstalling this module, no longer destroys the items staked in trades that
  are still open. Every stake is now returned — to the player's inventory, or at their feet if it does
  not fit — before anything else happens, and each open trade is closed independently of the others.
  Previously the first thing a cancellation did was schedule the trade-log write, which a stopping
  server refuses; that refusal ended the cancellation before a single item had been returned and
  skipped every remaining trade, and it was reported on the console as this module failing to
  unregister rather than as items being lost. The cancellation is still recorded: when no background
  task can be scheduled, the log entry is written directly instead of being dropped
  (UltiKits/UltiTrade#34).

- The trade log now records the amounts that were actually staked. A stack delivered into an inventory
  that already held a partial stack of the same material was rewritten by that merge, so a trade of 64
  diamonds into an inventory holding 60 was logged as 60 (UltiKits/UltiTrade#37).

- A click in a trade window from anyone other than the two traders is refused. It was handled as though
  it came from the second trader, so a third player who had been shown the window by another plugin
  received that trader's staked item (UltiKits/UltiTrade#38).

- An item can be staked in a trade at all. Every click whose slot belonged to the acting player's own
  inventory was refused, and a click there is the only way a player can lift an item onto the cursor
  while the trade window is open — which is what the slot the item goes into reads. No item could ever
  be offered, by any player, since this module's first release. A drag confined to the player's own
  inventory was refused for the same reason one layer over, taking their own inventory away from them
  while a trade was open. The trade window and the confirmation preview now govern their own slots only.
  Three actions stay refused from an own inventory slot, because they are not confined to the slot
  clicked and would reach into the window: a shift-click, a double-click collect, and an action the
  server reports as unknown (UltiKits/UltiTrade#39).

- This module now loads on a server without PlaceholderAPI installed. The module main class carried
  a field typed directly as `TradePlaceholderExpansion` (a PlaceholderAPI type), so the framework's
  container threw `NoClassDefFoundError` while autowiring the module and the whole module failed to
  load — trading, not just placeholders, was unavailable, present since the module's initial commit
  (UltiKits/UltiTrade#48).

- This module now loads on a server without Vault installed. `TradeService`'s economy field and
  `getEconomy()`'s return type were typed directly as `net.milkbowl.vault.economy.Economy`, and this
  module never declared Vault as a dependency (not even a soft one) in `plugin.yml`, so nothing
  guaranteed Vault's absence was handled. This is the same problem as the entry above, with Vault instead
  (UltiKits/UltiTrade#49).

- Dying while viewing the large-trade confirmation page now cancels the trade, as do other terminal
  closes described below. Pressing Esc or clicking the page's Cancel (back) button only returns to the
  trade window, keeping the trade and staked items. Paper closes the page on death with
  `InventoryCloseEvent.Reason.DEATH`, which used to be
  treated the same as the module's own close (reload, completion, cancellation) and silently left
  the trade running with no window for either player, holding both stakes until someone ran the
  cancel command by hand.

- Every other reason the server, not this module, can close the large-trade confirmation page for now
  cancels the trade the same way `DEATH` already did: disconnecting, a teleport (on a server old enough
  to still send it — deprecated since Paper 1.21.10, which no longer fires it for a normal teleport),
  the chunk unloading, the server
  otherwise revoking access, or an unrecognised reason. Before this, only `DEATH` cancelled the trade;
  every one of these left it running with both stakes locked and no window for either participant, until
  someone ran the cancel command by hand. A close this module or a reload causes itself (`PLUGIN`,
  `OPEN_NEW`) is unchanged — it never cancels the trade, since the code that caused it already owns the
  session's next state (an unmarked close from another plugin cancels the trade, as described above).

- Every other place this module opens a trade window now recovers the same way the large-trade
  confirmation page already did: a refused `InventoryOpenEvent` returns `null` from
  `HumanEntity#openInventory` rather than throwing, and none of the six other call sites checked for
  it, so an unrelated plugin could leave a player with no window at all while their session kept
  running and, in three of the six, before either side had staked anything, with no way back short
  of a manual cancel. Starting a trade whose first player's own window is refused now cancels that
  still-empty session immediately, without ever showing the second player a window for a trade the
  first never really joined; a refused reopen after a timeout, after answering an amount prompt, or
  after a session-move both-windows redraw all now fall back to cancelling that trade the same way
  (UltiKits/UltiTrade#47 review).

- `plugin.yml` now declares `softdepend: [ PlaceholderAPI, Vault ]`. Both integrations remain optional;
  the module loads without either installed (`UltiKits/UltiTrade#48`, `#49`).

#### Removed

- Seven language entries no code ever read: `confirm_required`, `confirmed`, `confirmation_cancelled`,
  `request_expired`, `trade_started`, `gui_status_confirmed`, `gui_status_pending`. Removing them changes
  nothing players see.

- The module's own reload console line on `/ul reload UltiTrade` (a Chinese sentence meaning
  "UltiTrade config reloaded!", printed in Chinese under either `language` setting), and the
  never-consulted `trade_reloaded` language key that described it. UltiTools 6.3.0 logs one reload line per module
  (`Module 'UltiTrade' reloaded.`) (UltiKits/UltiTrade#15).

- The `trade-timeout` setting in `config/trade.yml`. It never took effect in any version: nothing
  read it, and an open trade window has no time limit at all — it ends only when a player cancels,
  both players confirm, a player quits or a player closes the window. A pending trade *request*
  still expires after `request-timeout` seconds; that setting is unchanged. Removing the setting
  does not reject the feature it described: a time limit for an open trade window is kept on
  record as a feature request, UltiKits/UltiTrade#41 (UltiKits/UltiTrade#18).

- The six settings `messages.toggle-on`, `messages.toggle-off`, `messages.block-success`,
  `messages.unblock-success`, `messages.already-blocked` and `messages.not-blocked` in
  `config/trade.yml`. None of them ever took effect in any version: the commands they describe sent
  fixed text of their own, so editing them never changed what a player saw. Those replies now come
  from the language file (see "Changed"). For UltiTools 6.x only (for the current way see [Custom text](#custom-text)): to customise them, copy the official language file to one
  whose name starts with its language code and a hyphen (for example `lang/en-myserver.yml`), edit the
  replies there and set `language: en-myserver` in `plugins/UltiTools/config.yml`; an edit made in the
  official file itself is restored at the next start or module reload (UltiKits/UltiTools-Reborn#616). The seven other `messages.*` settings are read and are unchanged
  (UltiKits/UltiTrade#17).

### v1.0.0 (2026-02-18)

Initial release.

- Secure dual-confirmation trading mechanism
- GUI trade interface (54-slot chest layout, left side for placing items / right side for preview)
- Money trading support (requires Vault) with configurable tax rate
- Experience trading support with configurable tax rate
- BossBar countdown showing trade request remaining time
- Clickable [Accept]/[Deny] buttons in chat messages
- Shift+right-click on players to quickly initiate trades
- Large trade confirmation screen (when money or experience exceeds threshold)
- Per-player trade toggle (/trade toggle)
- Player blacklist system (/trade block, /trade unblock)
- Trade logging (completed and cancelled trades) with automatic expired log cleanup
- Trade statistics (total trades, total money, total experience, last trade time)
- PlaceholderAPI integration (9 placeholders)
- Sound effects for trade actions (request sent, accepted, item placed, completed, cancelled)
- Particle effects (green particles on completion, smoke on cancellation)
- Item detail hover preview (enchantments, durability, item flags shown on other player's items)
- Trade distance limit and cross-world trading control
- Auto-match when both players send requests to each other
- Fully customizable messages with color code support
