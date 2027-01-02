<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# UltiRemoteBag - Remote Bag

Players can open personal storage anywhere with `/bag`. Each page starts with 45 slots. Server owners can change the size, charge for extra pages or share bags across servers.

<div class="module-gallery">

![Three capacity bars above an offer to buy bag four](/images/modules/gallery/ultiremotebag-1-list-en.webp "The bag list shows how much space each page uses and the price of the next page.")

![Tools, minerals and blocks arranged in rows in bag one](/images/modules/gallery/ultiremotebag-2-open-en.webp "Gear, minerals and building supplies occupy separate rows.")

![Balances before and after payment for bag four](/images/modules/gallery/ultiremotebag-3-buy-en.webp "The purchase dialog shows the extra slots, price and remaining balance.")

</div>

::: warning Upgrading from an older version?
Read [Upgrading](#upgrading) first. Stop the server and make a backup before you upgrade.
:::

## Installation

Requires UltiTools-API 7.15.0 or later.

**Option 1: Via UltiTools Plugin Manager**

Run this as an administrator in game. Omit the leading `/` in the console.

```
/upm install UltiRemoteBag
```

Check the request with `/upm pending`. Installation takes effect on the next full restart.

**Option 2: Manual Installation**

1. Install the [latest UltiTools release](https://github.com/UltiKits/UltiTools-Reborn/releases/latest)
2. Stop the server. Download [UltiRemoteBag-5.1.2.jar](https://github.com/UltiKits/UltiRemoteBag/releases/tag/v5.1.2) and put it in `plugins/UltiTools/plugins/`.
3. Restart the server

::: warning Check your economy before selling pages
Install [Vault](https://github.com/MilkBowl/Vault/releases/tag/1.7.3) and a compatible economy provider such as [UltiEconomy](/en/module/ultieconomy). **With `economy.enabled` off or the economy service unavailable, players can create pages for free up to their limit.** If you intend to charge, verify the price and debit with a test account before raising the limit for everyone.
:::

After restarting, check the module and version with `/ul list`. This guide covers UltiRemoteBag 5.1.2. The first start creates `plugins/UltiTools/pluginConfig/UltiRemoteBag/config/remotebag.yml`.

## Quick Start

Only operators have access by default. With LuckPerms, run this in the console to give the default group access.

```
lp group default permission set ultibag.use true
```

By default, normal players can only use page 1. To let them buy more pages, also grant a page permission. See [Scenario 5](#scenario-5-controlling-bag-pages-with-permissions).

1. Have a non-operator run `/bag`. Players who load the [server resource pack](/en/guide/essentials/module#dialog-panel) see the panel shown above. The plain dialog offers the same actions.
2. Select page 1. A feather in the bottom row means you can edit. Put one inexpensive item in the top left slot. Wait for the write to finish and close the window.
3. Run `/bag save` to check the result. Reopen with `/bag 1`. Look for the item in the top left slot and make sure you have no extra copy in your inventory. If the page is read-only or unsaved, check [Saving](#saving) before replacing anything.

If your client cannot display dialogs, use `/bag <page>` to open an existing page within the current limit. Browsing and buying pages require dialogs.

See [Purchasing More Bags](#scenario-2-purchasing-more-bags) for extra pages. Before sharing storage across servers, read [Locking Mechanism](#locking-mechanism).

## How Bags Work

### Saving

- Each deposit, withdrawal or move starts a database write. Close the window, click **Save** or run `/bag save` to wait for the result.
- If you see "This page is being written and is read-only for a moment; you can edit again once the write lands.", wait a moment and click again. This can happen when you move items quickly one after another.
- "Nothing to save" as a reply to `/bag save` is normal. It means no change is waiting to be written.
- If a message says that your last change to a page was refused, open that page again to see what it holds now.

If another plugin intercepts chest interactions, a temporary copy may appear on screen. Refresh or reopen the bag to check what was actually saved.

### When the Database Does Not Answer

::: danger Check both inventories before replacing items after a crash
The server saves the player’s inventory and the remote bag separately. A crash, power loss or forced stop during a move or return can save only one side. An item can disappear or end up in both places. Always stop the server cleanly. After a crash, check both inventories and pending returns. Replace only confirmed losses that will not be returned automatically.

If one server loses its database connection for a full `lock.timeout_seconds` (300 seconds by default), another connected server can take over the page. Items withdrawn on the first server after its last save but before the page became read-only may still be in the bag.
:::

- If reading a bag takes too long, the module refuses to open it and says "The bag could not be loaded. Please try again later." This does not mean the bag is empty, so do not delete any data because of it.
- If a refresh times out, the old contents stay on screen in read-only mode. Reopen after storage recovers to check the latest contents.
- If a save gets no answer, the message says that the page is not saved yet. The server keeps the changes in memory and retries in the background. The page stays read-only while the save is pending.
- If the database refuses the save, the items put in go back to the player. Items that do not fit drop at their feet. Only that player can pick them up, but a hopper can still collect them.

For what server owners should do about items that were not stored, see [Item Returns and Recovery](#item-returns-and-recovery).

### Slots per Page

- `content_rows` sets how many storage rows a page has, from 1 to 6. The default is 5 rows, which is 45 slots. The bottom row of the window holds buttons and cannot store items.
- Close is third from the left in the bottom row. Save is at the far right. A feather in the center means you can edit the bag. A book means it is read-only. Screen arrows appear on either side of the mode icon when needed.
- Six rows give 54 slots on two screens. Switch between them with "Previous content screen" and "Next content screen" in the bottom row.
- Lowering the value loses no items: rows that hold items are kept, and the player gets a message. The page shrinks after the extra rows are emptied and the page is opened again.
- After a change and a reload, only windows opened from then on use the new value.
- Slots 45 to 53, which older versions could store but not show, are now shown and saved normally.

### Limits on Moving Items

- Double-click collecting and the off-hand swap do not move items, even on a page you can edit.
- If the page opened in edit mode, clicking outside will not drop the item on your cursor, even if the page later becomes read-only. Put the item in your inventory or close the page first. This protection does not apply to pages that opened read-only.
- On a read-only page you cannot put in or take out items, but you can still sort your own inventory.

### Page Numbers and Purchases

- Your own main page always shows page 1. A new page is always your highest page number plus one, and gaps are not filled: with pages 1 and 3, the next one is page 4, and the price and the limit are those of page 4.
- The list shows up to 8 entries per screen, including the purchase or creation option on the last screen. Stored pages remain accessible from the list after a limit reduction.
- Confirmation checks the page number and price again. If either changes, the old offer expires without a charge. Check the refreshed offer.
- If another server creates the same page at the same moment, the purchase is cancelled and refunded. **If the refund fails**, the console names the player, the page and the amount, and the server owner has to repay it through the economy plugin. If the write outcome is unknown, check the transaction log and the stored pages before issuing a refund.

**If you were charged but page creation is uncertain, stop before buying again.** Ask the owner to compare payment records with stored pages to avoid a second charge or refund.

## Usage Tutorials

### Scenario 1: Using Remote Bags for the First Time

Use the [Quick Start](#quick-start) steps on any page. Here is what a player saw after buying page 2, storing an egg and reopening it with `/bag 2`.

![An egg, apples, carrots and other items fill the top row of page 2. The feather indicates edit mode.](/images/modules/ultiremotebag-stored-en.webp "The five rows above the buttons hold items.")

### Scenario 2: Purchasing More Bags

Use a test player named Steve who already has `ultibag.use`. Run `lp user Steve permission set ultibag.pages.3 true` in the console to raise the limit to page 3. Give the test account 30,000 through your economy plugin.

1. Run `/bag` and go to the last screen. The resource pack panel shows the purchase button and page number. It locks the button if funds are low. After topping up, reopen the list or turn the page.
2. In the plain dialog, the button shows an integer price. A low balance warning replaces it, or appears as `!` with the price if space permits. Hover for the full description, formatted price and warning with colors and line breaks. Long usage labels also have hover text.

![Page 1 uses nine slots. The button offers page 2 for $11,000.00.](/images/modules/ultiremotebag-bag-en.webp "Check which page the list offers next.")

3. Check the number and price. The plain dialog shows your **current balance**. Choose **Purchase New Bag** to pay and check funds, or **Back** to leave. The resource pack panel also shows the balance after payment. Choose **Pay** or **Cancel** there.

![Page 2 costs 11000 and the current balance is 30000](/images/modules/ultiremotebag-price-en.webp "Buying this page will leave 19000.")

4. Back in the list, open the new page and check your balance again. At default prices, 30,000 becomes 19,000 after buying page 2, then 6,900 after page 3. The offer disappears at the limit.

![Page 2 was purchased and page 3 is now available to buy](/images/modules/ultiremotebag-paid-en.webp "The new page is ready to open.")

If you do not see this button, read the [FAQ](#faq).

The price rises with the page number and is rounded up. With the default settings (base price 10000, increase 10%):
- Page 2: 11000
- Page 3: 12100
- Page 4: 13310
- Page 5: 14641

The price per page is capped at 2,147,483,647.

### Scenario 3: Admin Viewing a Player's Bag

**`ultibag.admin.see` also allows edits to an idle bag.** For counts alone, prefer `/bag list Alex`.

1. Ask Alex to put a stick on page 1, wait for it to save and leave the window open. As an admin, run `/bag see Alex 1`. If page 1 has never been saved, the command may say it does not exist even though Alex can open it.
2. Look for the book and the read-only indicator. You can inspect the contents but cannot deposit or withdraw.
3. Once Alex closes the page, click **Refresh** in the bottom row to edit if nobody else has claimed it.

![The book tooltip says Alex is using page 1 and the admin can only view it.](/images/modules/ultiremotebag-lock-en.webp "A book means read-only. A feather means editing is available.")

### Scenario 4: Admin Managing Bags

Run `/bag list Steve` to check saved pages, item counts and occupied slots. Page 1 is absent if never saved.

As of 5.1.2, the item and slot counts on each line use the language of the administrator who runs the command. With `language: auto` in UltiTools, an English client shows “items” and “slots”.

![Pages 1 and 2 each use nine slots, with 201 and 107 items respectively.](/images/modules/ultiremotebag-admin-en.webp "Compare the total item count with the number of occupied slots.")

Use `/bag create Steve` to create the next page for free.

::: danger Both clear and delete destroy items
Stop the server and back up first. After restarting, verify the player, page and contents. `/bag clear Steve 2` empties page 2 but keeps the page. `/bag delete Steve 3` removes page 3 and [all duplicate rows](#duplicate-rows). Both actions are refused while the page is in use. Never use them to unlock a bag.
:::

### Scenario 5: Controlling Bag Pages with Permissions

You can use a permissions plugin like LuckPerms to control the highest page each group can reach:

```
/lp group default permission set ultibag.use true
/lp group default permission set ultibag.pages.1 true
/lp group vip permission set ultibag.pages.3 true
/lp group svip permission set ultibag.pages.5 true
/lp group admin permission set ultibag.pages.10 true
```

Make sure `permission_based_pages` is set to `true` in the configuration file. VIP players still start with page 1. They buy pages 2 and 3 themselves, or an admin creates them with `/bag create`.

## Locking Mechanism

Only one person can edit a bag page at a time.

**Owner accessing their own bag:**
- No one is using the bag -> Enter edit mode directly
- An admin is editing it -> Blocked, told to try again later

**Admin accessing someone else's bag:**
- No one is using the bag -> Enter edit mode
- The owner is using it -> Automatically enter read-only mode
- Another admin is editing it -> Blocked, told to try again later

<ManualDiagram kind="shared" title="Two servers sharing one bag" :items='[["Survival", "Editing page 2"], ["Resources", "Page 2 is read-only"]]' target="One MySQL database" />

**For shared bags**, point all servers at the same MySQL database and run matching versions. Keep SQLite files and JSON directories local to one server. [Stop and back up all servers](#upgrading) before upgrading.

While one server edits a page, even the owner can only view it on another server. `/bag clear` and `/bag delete` are refused. Close the original window before reopening elsewhere. After a crash, the second server must observe the claim without renewal for a full `lock.timeout_seconds` (300 seconds by default), starting **when it first sees the claim**. Restarting does not unlock it immediately. Never empty `remote_bag_claims` or delete save receipts.

**Lock timeout:** As long as the server can renew the claim, leaving the page open and idle will not cause it to time out. After a crash or a lost connection, check both inventories before taking over. See [When the Database Does Not Answer](#when-the-database-does-not-answer).

**Cleanup on quit:** When a player leaves the server, the bag pages they were using are released automatically.

## Commands

All commands are player-only and cannot be used from the console.

Command aliases: `/bag`, `/remotebag`, `/rb`, `/yunbag`

### Player Commands

These commands all need `ultibag.use`.

| Command | Description |
|---------|-------------|
| `/bag` | Open the bag main page GUI |
| `/bag <page>` | Directly open a specific bag page |
| `/bag save` | Wait for pending writes and report the result |
| `/bag help` | Show headings, argument labels and descriptions in your language. The commands stay the same. |

For example: `/bag 2`.

### Admin Commands

These commands need **both** `ultibag.use` and the permission in the table.

| Command | Description | Permission |
|---------|-------------|------------|
| `/bag see <player>` | View the player's stored page with the lowest number | `ultibag.admin.see` |
| `/bag see <player> <page>` | View a player's specific bag page | `ultibag.admin.see` |
| `/bag create <player>` | Create the player's next bag page for free, regardless of the page limit | `ultibag.admin.create` |
| `/bag delete <player> <page>` | Delete a player's bag page, including any [duplicate rows](#duplicate-rows) | `ultibag.admin.delete` |
| `/bag clear <player> <page>` | Clear a player's bag page contents | `ultibag.admin.clear` |
| `/bag list <player>` | List stored pages and usage | `ultibag.admin.list` |

For example: `/bag see Steve`, `/bag see Steve 3`, `/bag create Steve`.

- Write the full player name. You can manage players who are online and players who have joined before.
- If a page made with `/bag create` is above the player's page limit, the player can open it only from the `/bag` main page, not with `/bag <page>`.

## Permissions

### Player Permissions

| Permission | Description | Default |
|------------|-------------|---------|
| `ultibag.use` | Basic remote bag functionality | OP |
| `ultibag.pages.1` | Page limit of 1 | OP |
| `ultibag.pages.2` | Page limit of 2 | OP |
| `ultibag.pages.3` | Page limit of 3 | OP |
| `ultibag.pages.N` | Page limit of N (a positive integer, up to `max_pages`) | OP |

- A page permission sets the **highest page a player may reach**. It does not hand out pages. Every player starts with page 1, and the others have to be bought or created.
- If a player has several page permissions, the highest number counts. Without any, `default_pages` applies.
- Operators have all page permissions by default, so their limit is `max_pages`.
- A player with a page permission but without `ultibag.use` cannot use `/bag`.

### Admin Permissions

| Permission | Description | Default |
|------------|-------------|---------|
| `ultibag.admin.see` | View other players’ bags and edit available pages | OP |
| `ultibag.admin.create` | Create bags for other players | OP |
| `ultibag.admin.delete` | Delete other players' bags | OP |
| `ultibag.admin.clear` | Clear other players' bags | OP |
| `ultibag.admin.list` | List other players' bags | OP |

## Configuration

Configuration file path: `plugins/UltiTools/pluginConfig/UltiRemoteBag/config/remotebag.yml`

```yaml
# Page limit for players without a page permission (range: 1-100)
default_pages: 1

# Highest page limit for any player (range: 1-100)
max_pages: 10

# Storage rows per page, nine slots each (range: 1-6)
content_rows: 5

# Enable permission-based page limits
# When enabled, a player's page limit is determined by the ultibag.pages.N permission
# When disabled, the page limit of all players is max_pages
permission_based_pages: true

# Permission prefix (used to calculate page limits)
# For example, with prefix ultibag.pages., a player with ultibag.pages.5 can reach page 5
permission_prefix: "ultibag.pages."

# Economy settings (requires Vault plugin)
economy:
  enabled: true              # Set to false to allow free pages up to the limit
  base_price: 10000          # Base price for purchasing a bag (range: 0-1000000000)
  price_increase_enabled: true  # Enable price increase per page
  price_increase_rate: 0.1   # Price increase rate (range: 0.0-10.0)
                             # Formula: base_price * (1 + rate)^(page-1), rounded up
                             # 0.1 means each further page costs 10% more

# Sound settings
sound:
  enabled: true                     # Enable sound effects
  open: "BLOCK_CHEST_OPEN"          # Sound when opening a bag
  close: "BLOCK_CHEST_CLOSE"        # Sound when a player closes a bag page
  purchase: "ENTITY_PLAYER_LEVELUP" # Sound on successful purchase
  error: "ENTITY_VILLAGER_NO"       # Sound on error
  volume: 1.0                       # Volume (range: 0.0-1.0)
  pitch: 1.0                        # Pitch (range: 0.5-2.0)

# Lock settings
lock:
  timeout_seconds: 300       # Lock timeout (unit: seconds, range: 10-3600)
                             # Only frees locks left behind by a session that ended abnormally; open pages are never taken away
  notify_readonly_viewers: true  # Notify read-only admins when the owner starts using the bag
```

| Key | Default | Constraint / behavior |
|---|---|---|
| `default_pages` | `1` | 1–100; page limit without a page permission |
| `max_pages` | `10` | 1–100; page permissions count up to this number; with page permissions off, it is the limit for everyone |
| `content_rows` | `5` | 1–6; storage rows per page, nine slots each |
| `permission_based_pages` | `true` | Use page permissions |
| `permission_prefix` | `ultibag.pages.` | Prefix of the page permissions; must not be empty |
| `economy.enabled` | `true` | Paid when an economy is available, otherwise free creation |
| `economy.base_price` | `10000` | 0–1000000000; base price |
| `economy.price_increase_enabled` | `true` | Increase the price with the page number |
| `economy.price_increase_rate` | `0.1` | 0–10; the final price is rounded up |
| `sound.enabled` | `true` | Play sounds; `false` turns off all sounds of this module |
| `sound.open` | `BLOCK_CHEST_OPEN` | Sound when a bag opens; must not be empty |
| `sound.close` | `BLOCK_CHEST_CLOSE` | Played once when a player closes a bag page with Esc or the Close button, also a read-only page; must not be empty. Not played for "Save", switching screens, going back to the bag list or closing the list |
| `sound.purchase` | `ENTITY_PLAYER_LEVELUP` | Sound on a successful purchase; must not be empty |
| `sound.error` | `ENTITY_VILLAGER_NO` | Sound on an error; must not be empty |
| `sound.volume` | `1.0` | 0–1; volume |
| `sound.pitch` | `1.0` | 0.5–2; pitch |
| `lock.timeout_seconds` | `300` | 10–3600 seconds; how long until a lock left behind by an abnormal end can be freed |
| `lock.notify_readonly_viewers` | `true` | Notify admins with a read-only view when the owner starts using the bag |

- Run `/ul reload UltiRemoteBag` after a change.
- With a value out of range, the module refuses to load at startup. A reload fails as a whole: the other settings you changed do not apply either, and the module keeps all its previous settings. Check the message, correct the value and reload again.
- For sounds, you can use full keys such as `minecraft:block.note_block.pling` or old names such as `BLOCK_NOTE_BLOCK_PLING`. An unknown name plays nothing, and the console warns about it once. `/bag list`, `create`, `delete`, `clear` and `/bag save` have no sound.
- Some of the comments that the module writes into the file follow the server language. They are updated at startup or after `/ul reload` without arguments. Your values and your own comments stay as they are.
- `rows_per_page`, `auto_save_interval`, `save_on_close`, `require_manual_save`, `gui_title`, and `no_permission`, `page_locked` and `bag_saved` under `messages` no longer do anything in an old file. The module warns about each of them at startup. You can simply delete them.

## Custom Text

Override the text you want to change in `plugins/UltiTools/pluginConfig/UltiRemoteBag/messages/en.yml`. Write only the keys you change:

```yaml
remotebag.bag_name: "<gold>My Storage #<page>"
```

Save the file and run `/ul reload UltiRemoteBag`. See [Custom Language](/en/guide/essentials/language) for the format.

After an upgrade from 6.x, the old `lang/` files are no longer read. Use the [migration table](https://github.com/UltiKits/UltiRemoteBag/blob/master/docs/migration-6x-to-7x.md) to move your changes to the new keys.

## Item Returns and Recovery

First check for pending automatic returns. An empty inventory alone is insufficient evidence of a loss.

- **The player is online**: they are returned at once. Items that do not fit drop at the player's feet. Only that player can pick them up, but a hopper can still collect them. After a server restart, a mob can pick up items that are still on the ground.
- **The player is offline**: they are kept in the table `remote_bag_refunds`, also across restarts. The player gets them on joining any server that shares the database.
- **The server stops before the result is known**: they are recorded on that server in `plugins/UltiTools/pluginConfig/UltiRemoteBag/pending-deposits/`. After the next start the module checks first and returns only what was not stored.

**While the console says "Automatic recovery pending", do not give the items back by hand.** Keep the `pending-deposits/` folder and restart the **original server** with its **original database**.

Investigate these cases by hand.

1. The log says "Could not save the recovery file for …".
2. The log says "At shutdown, storage of this refund for … could not be confirmed".
3. The server crashed while it was returning items. For the steps, see [The Server Crashed During a Return](#unfinished-returns).

In the first two cases, wait until automatic recovery has finished. Then look at the bag page, the entries in `remote_bag_refunds`, the return messages in the log and the player's inventory, in that order. Only replace items that are confirmed missing and have no automatic return waiting.

The `delivery` column of `remote_bag_refunds` shows the state of each row:

- Starts with `due`: still waiting for the automatic return. Do not give the items back by hand.
- `paid`: already returned.
- Starts with `closed:`: the return was started, but there is no record that it finished. It is not returned automatically again. Follow [The Server Crashed During a Return](#unfinished-returns).

Do not delete `paid` and `closed:` rows. They prevent the same items from being returned again.

### The Server Crashed During a Return {#unfinished-returns}

Once a return has started, the module does not try it again by itself, so that the player does not get the items twice. A return that did not finish leaves a record with the complete items, which you have to check and settle. There are two kinds:

- **A file** in `plugins/UltiTools/pluginConfig/UltiRemoteBag/pending-deposits/` whose name ends in `.yml.delivering`. Until you settle it, every start lists it in the log: "Giving items back to … did not finish".
- **A row** in the table `remote_bag_refunds` whose `delivery` starts with `closed:` and whose `contents` is not empty.

First look in the log for "Gave back to …" or `Delivered bag refund … once. Receipt cleanup failed` for this return. If one of them is there and the server did not crash right after it, the items were already handed over: follow case 1 below, even if the player no longer has them.

::: danger Rule out an earlier delivery before retrying
Check inventories, storage, the drop location, hoppers and logs. Allow for items already moved or used. If in doubt, keep the record and do not retry or compensate. Before editing files or data, stop every server sharing the database and back up the database and each server’s `pending-deposits/`.
:::

Use just one of these procedures.

1. **The player has the items**: delete the file. Leave a row as it is.
2. **No items were delivered and the record still contains all of them.** Let the module retry once. Do not also give items by hand.
   1. Stop every server that shares the database, and back up the `pending-deposits/` folder and the database.
   2. For a file, remove `.delivering` from the end of its name, so that it ends in `.yml`. For a row, replace `<id>` with the `id` of the row and run:

      ```sql
      UPDATE remote_bag_refunds SET delivery='due'
      WHERE id='<id>' AND delivery LIKE 'closed:%';
      ```

   3. Start the server. The module returns the items when the player is online.
3. **The player has some of them**: give the missing ones by hand, then delete the file. Leave a row as it is.

With JSON storage, start the server once after the crash and stop it normally before you edit anything. Then, instead of running the SQL, change the value of `"delivery"` from `"closed:…"` to `"due"` in `plugins/UltiTools/data/UltiRemoteBag/remote_bag_refunds/<id>.json`.

The module clears the recorded items after delivery. If the server crashes before saving the inventory, an empty record cannot restore the items. **Do not reset an empty record to `due`.** Use the types and quantities in the log to replace only confirmed losses by hand.

If the log says that items "were given back to … but their record could not be deleted", they were already handed over. Do not replace them. Just delete the file named in the log by hand.

### Damaged Slots on a Page

If a page has a slot that cannot be read, the whole page opens read-only with the message "This page has a damaged slot: it can be viewed but not edited; ask an administrator to check the server log." What to do:

1. Look in the console log for "Skipping unreadable slot in bag page …". Note the slot, and the owner's UUID and page number in brackets at the end of the line.
2. Stop every server that shares the database and back up the database.
3. Repair that row in the database, then start the servers.

Do not use `/bag clear` for this. It also empties the good slots of the page.

### Two Rows for the Same Page {#duplicate-rows}

In 3.0.0 and earlier, two servers sharing a database could each store a row for the same bag page. The module now uses only the row with the smallest `id`. The other row is kept, but its items cannot be seen in game.

::: danger Do not use `/bag delete` on such a page
`/bag delete` deletes **every row** of the page, including the one that cannot be seen in game.
:::

How to check:

1. Stop every server that shares the database and back up the database.
2. Look for pages with more than one row in the database. If nothing is returned, there are no duplicates and you can stop here:

   ```sql
   SELECT player_uuid, page_number, COUNT(*) AS row_count
   FROM remote_bags
   GROUP BY player_uuid, page_number
   HAVING COUNT(*) > 1;
   ```

3. For each page found, list all its rows, using the UUID and page number from the previous step. The first row is the one the module uses; the others are the ones that cannot be seen:

   ```sql
   SELECT id, last_updated, contents
   FROM remote_bags
   WHERE player_uuid = 'player-uuid' AND page_number = page-number
   ORDER BY id;
   ```

4. Compare the `contents` of the rows, which hold the item data. Both rows may hold the same items, so do not simply hand them out as lost items.

An extra row does no harm in the database, so **you do not need to delete it**. Deleting a row loses no items only if its `contents` are empty and it is not the first row. In that case, delete that one row by its `id`, never by player and page number.

### Database Advice

- **MySQL**: keep the database close to every server, with low latency. `mysql.socketTimeout` in `plugins/UltiTools/config.yml` is already 30000 milliseconds by default. You do not need to add it, and do not set it to `0`. Over TLS, a read without an answer ends after about 60 seconds.
- **MySQL connection failures**: after two failed connection attempts in a row, new ones are refused for 5 seconds by default. `mysql.failFastMillis` (default 5000) controls this.
- **`wait_timeout` in MySQL**: use a moderate value. After a lost connection, a bag page may stay unavailable for editing until MySQL ends the old session.
- **Page size on MySQL**: a bag page may have at most 65,535 bytes. That is what the `contents` column of the table `remote_bags` holds. Books with a lot of writing take the most room.
  - A change that does not fit is refused and the items stay where they were. The player sees "There is too much data on this page to store that item, so it stays where it was. Put it on another page, or take out items such as books with a lot of writing first."
  - If a player takes only part of a stack and the rest cannot be stored, the message is "There is too much data on this page to store what would be left of that stack, so nothing was moved. Take the whole stack, or take out items such as books with a lot of writing first."
  - If you made the `contents` column larger yourself, the module notices after a restart and sets no limit of its own. For that it writes one test row at start and removes it again.
  - With SQLite and JSON the module sets no limit on the size of a page.
- **SQLite** (default): a power loss or system crash can undo the last few saves. To reduce the risk of a rollback after power loss, set `sqlite.synchronous` to `FULL` in `plugins/UltiTools/config.yml` and restart.
- **JSON**: for a single server only.
- If the database does not answer, stopping the server can take about 13 seconds. Let it finish and do not kill the process.
- Do not edit the bag tables by hand while a server is running, and do not let other plugins write to them.

## FAQ

**Q: What if the plugin doesn't work after installation?**

A: Check the following:
1. Check that UltiTools-API 7.15.0 or later is installed
2. Confirm the JAR file is placed in `plugins/UltiTools/plugins/`, not the `plugins/` root directory
3. A server restart is required after installation; `/ul reload` only reloads configuration, it cannot load new module JARs
4. Check the server console for error messages, for example about a value out of range

**Q: Config changes not taking effect?**

A: After modifying `plugins/UltiTools/pluginConfig/UltiRemoteBag/config/remotebag.yml`, run `/ul reload UltiRemoteBag` to reload the configuration. YAML indentation must use spaces. Also check whether the reload failed: if a single value is out of range, none of the changes apply.

**Q: How to set up permissions?**

A: Only operators have `ultibag.use` by default. Grant it to normal players with a permissions plugin like LuckPerms:

```
/lp group default permission set ultibag.use true
```

To raise the page limit, enable `permission_based_pages` and assign `ultibag.pages.N` to different groups:

```
/lp group vip permission set ultibag.pages.5 true
```

Admin permissions can be assigned as needed. Admins also need `ultibag.use`:
```
/lp group admin permission set ultibag.admin.see true
/lp group admin permission set ultibag.admin.create true
```

**Q: Why can't I see the purchase button?**

A: There are several possible reasons:
1. You have reached your page limit. **With the default settings the limit for normal players is 1 page, so they do not see the button.** It appears after you grant a permission such as `ultibag.pages.3` or raise `default_pages`
2. With `economy.enabled: false`, the free **Create bag** is shown instead
3. Without Vault or an economy plugin, **Create bag** is shown as well

**Q: Why is the admin view read-only?**

A: When the bag owner is currently using that bag, the admin automatically enters read-only mode, so that two people do not edit it at the same time. After the owner closes the bag, the admin can click the "Refresh" button in the bottom row to switch to edit mode.

**Q: Why can't I put an item into my bag?**

A: Look at the message you get. If there is none, look at the window title:
1. "There is too much data on this page to store that item": on MySQL, a page can hold only so much data, even if it has empty slots. Put the item on another page, or take out books with a lot of writing first. Server owners can read [Database Advice](#database-advice)
2. No message, and the window title starts with "[Read only]": the page can only be viewed right now, for example because its owner is using it or it is being edited on another server. The message "Read-only mode, cannot move items" means that a window open for editing has lost its claim on the page, or cannot confirm it for now
3. "This page is being written and is read-only for a moment": wait a moment and click again. If there is no message and no "[Read only]" in the title, the page is most likely being written too, so also wait and click again

**Q: Will bag data be lost when a player logs out?**

A: Logging out normally does not cancel a save. Each change starts a save, but the write may still be in progress when you log out. The server keeps retrying if the database does not answer. It returns deposits only after confirming that the write was refused. See [When the Database Does Not Answer](#when-the-database-does-not-answer) and [Item Returns and Recovery](#item-returns-and-recovery).

**Q: Where is the data stored?**

A: It depends on the storage settings in `plugins/UltiTools/config.yml`:
- **SQLite** (default): `plugins/UltiTools/sqliteDB/UltiRemoteBag.db`
- **MySQL**: a remote MySQL database
- **JSON**: the folder `plugins/UltiTools/data/UltiRemoteBag/`

**Q: What is the difference between delete and clear?**

A: `/bag clear` empties the contents of a bag page (all items are removed) but keeps the page itself. `/bag delete` completely removes the bag page, including the database record.

**Q: How do I uninstall it?**

A: Run `/upm uninstall UltiRemoteBag`. It takes effect at the next restart, and bags keep working until then. If you also want to work on its tables, stop the server and make a backup first.

## Upgrading

Remove overrides for the five retired `remotebag.gui.lore.*` chest list hints. See the [translation changes](https://github.com/UltiKits/UltiRemoteBag/blob/v5.0.0/CHANGELOG.md#500---2026-12-31).

::: warning Servers that share a database must be upgraded together
**Stop every server** that shares the database, back up settings and data, replace UltiTools and UltiRemoteBag on each of them, and start them only **after all of them have been replaced**. Do not run old and new versions at the same time.
:::

For the update from 5.1.1 to 5.1.2, follow the steps below to back up, replace the JAR and restart. Keep your existing settings and bag data.

Upgrades from 4.0.0 through 4.0.3 keep existing bags and settings. Follow these steps for all versions.

1. Stop every server that shares the database.
2. Make a complete backup with [the steps in the upgrade guide](/en/guide/upgrade#backup), and make sure that it contains:
   - Three database tables: `remote_bags` (the contents of the bags), `remote_bag_refunds` and `remote_bag_claims`
   - The directory `plugins/UltiTools/pluginConfig/UltiRemoteBag/` of **every** server. Its `pending-deposits/` folder can hold players' items, which are not in the shared database

   If you upgrade from 3.0.0 or earlier, the refund table and `pending-deposits/` may not exist yet.
3. On each server, remove the old UltiTools and UltiRemoteBag JARs, then install the new ones.
4. When all servers are done, start them. New tables are created automatically, and existing bags need no manual migration.

::: warning Check your earlier MySQL backups before updating
If you backed up only the MySQL table `ulti_remote_bag`, which an earlier README of the module named, that table does not exist, and your backup may hold no bags. The contents of the bags are in the table `remote_bags`. Make a new backup before you update.
:::

After an update from 4.0.1 or earlier, players hear the sound set in `sound.close` when they close a bag page. If you do not want it, `sound.enabled: false` turns off all sounds of this module.

If you upgrade from 6.x, text you changed has to move to a new place. See [Custom Text](#custom-text).

**Going back to 3.0.0**: first let players collect what is owed to them. Make sure that `remote_bag_refunds` holds no items still to be returned and that `pending-deposits/` is empty on every server. 3.0.0 reads neither, so items left there are not handed out. If several servers share a database, stop all of them and go back on all of them together, not on just one. To take the whole server back to the time before the upgrade, see [Going back to an older version](/en/guide/upgrade#rollback) in the upgrade guide.

A row in `remote_bag_refunds` does not mean that items are still owed. Check its `delivery` column, see [Item Returns and Recovery](#item-returns-and-recovery).

**Do not go back to 2.0.0**: it shows and saves only the first 45 slots of a page. If a page has items in the sixth row, they are lost at the next save on 2.0.0.

## Changelog

For the full list of changes, see the [UltiRemoteBag releases page](https://github.com/UltiKits/UltiRemoteBag/releases).

### v5.1.2 (2027-01-02)

Item and slot counts in `/bag list <player>` and the headings, argument labels and descriptions in `/bag help` now use the reader’s language. Requires UltiTools-API 7.15.0 or later. [Release notes for 5.1.2](https://github.com/UltiKits/UltiRemoteBag/releases/tag/v5.1.2).

### v5.1.1 (2027-01-01)

Without the resource pack, the bag number now appears beside an integer price or a low funds warning. Long warnings appear as `!`. Hover for the full offer, warning or usage count. Existing message keys still work. The resource pack panel and purchase confirmation page are unchanged. Requires UltiTools-API 7.15.0 or later. [Full release notes](https://github.com/UltiKits/UltiRemoteBag/blob/v5.1.1/CHANGELOG.md#511---2027-01-01).

### v5.1.0 (2027-01-01)

Close is third from the left in the bottom row. Save is at the far right. Screen arrows flank the feather or book. Default bag titles are darker, and plain dialogs use white text for the bag list and purchase details. Requires UltiTools-API 7.15.0 or later. [Full release notes](https://github.com/UltiKits/UltiRemoteBag/blob/v5.1.0/CHANGELOG.md#510---2027-01-01).

### v5.0.0 (2026-12-31)

Requires UltiTools-API 7.15.0 or later. The bag list now opens in a dialog. Check the quoted price before buying a page. [Full release notes](https://github.com/UltiKits/UltiRemoteBag/blob/v5.0.0/CHANGELOG.md#500---2026-12-31).

### v4.0.3 (2026-12-26)

Requires UltiTools 7.8.0 or later. For the upgrade steps, see [Upgrading](#upgrading); for the full notes, see the [release page](https://github.com/UltiKits/UltiRemoteBag/releases/tag/v4.0.3).

#### Changed

- A change that would make a bag page longer than the database can store is refused, and the items stay where they were. The player is told to use another page or to take out items such as books with a lot of writing first. This covers putting in, taking out part of a stack, swapping and moving items within a page. A shift-click or a drag still fills the slots that fit and leaves the rest with the player. A page on MySQL may have 65,535 bytes, see [Database Advice](#database-advice).
- Items given back that do not fit in the inventory drop at the player's feet, and only that player can pick them up. Other players and mobs cannot. A hopper still can.

#### Fixed

- A very long bag page can be opened again, and everything stored in it is still there. A page of more than 3,145,728 characters, for example about 31 written books with 100 full pages each, was stored but could not be opened afterwards. This was possible with SQLite, with JSON and with a `contents` column on MySQL that you made larger.

### v4.0.2 (2026-12-25)

Requires UltiTools 7.8.0 or later. For the upgrade steps, see [Upgrading](#upgrading); for the full notes, see the [release page](https://github.com/UltiKits/UltiRemoteBag/releases/tag/v4.0.2).

#### Fixed

- The sound set in `sound.close` plays again when a player closes a bag page, with Esc or the Close button, once per close, also for a read-only page. Since 3.0.0 it played only after a click on "Save".
- Clicking "Save" no longer plays the close sound, because the page stays open.

### v4.0.1 (2026-12-25)

Requires UltiTools 7.8.0 or later. For the upgrade steps, see [Upgrading](#upgrading); for the full notes, see the [release page](https://github.com/UltiKits/UltiRemoteBag/releases/tag/v4.0.1).

#### Changed

- Items owed to a player stay on record until they are handed over. If the server crashes during a return, the recovery file stays in `pending-deposits/` with a name ending in `.yml.delivering`. Every start lists it in the log, and it is not handed out again automatically. For the steps, see [The Server Crashed During a Return](#unfinished-returns).
- The log now lists the items before they are handed over.

#### Fixed

- Page prices that are whole numbers are no longer one too high. With the default settings, pages 3, 4 and 5 now cost 12100, 13310 and 14641 instead of 12101, 13311 and 14642.
- Old sound names such as `BLOCK_NOTE_BLOCK_PLING` work again. The console warns once about a name that matches no sound.
- The comment above `default_pages` now says what the setting does: it is the highest page a player without a page permission may reach, not a number of pages given. The old comment in an existing file is replaced, and values do not change.
- The backup advice in the README is corrected: it now says to stop the server first and lists the tables and folders the module really uses.

### v4.0.0 (2026-12-23)

For the upgrade steps, see [Upgrading](#upgrading).

#### Changed

- Requires UltiTools 7.8.0 or later.
- Buying a bag page, or creating one for free, checks the page number and the price again. If they changed while the menu was open, nothing is charged and the menu shows the new offer.
- Clicking outside a bag page opened for editing no longer drops the item on the cursor.
- A MySQL read without an answer ends after 30 seconds by default, so you no longer need to add a `socketTimeout` yourself. After two failed connection attempts in a row, new ones are refused for 5 seconds by default.
- With SQLite, a power loss can undo the last few saves unless `sqlite.synchronous` is set to `FULL`.

#### Fixed

- Items owed to an offline player now survive a restart. The player gets them on joining any server that shares the database.
- If the server stops normally during a deposit and the result is unknown, the items are recorded and settled at the next start. Items that were already stored are no longer returned as well.
- Two servers no longer create the same bag page twice, and the one that loses refunds the payment. Duplicates that already exist are kept, and the same one is always used.
- With exactly 45 or 90 pages, the button to buy or create the next page is visible again.
- `/bag save` names the page whose last change was refused instead of saying that it was saved.

### v3.0.0 (2026-12-06)

#### Changed

- Requires UltiTools 7.1.0 or later, Paper 26.3 and Java 25.
- Every item move is saved at once, and closing the window or `/bag save` only reports the result. `require_manual_save` is therefore removed and can be deleted from the configuration file.
- Custom text now goes into the `messages/` directory. The old `lang/` files are no longer read.

### v2.1.0 (2026-11-09)

After the sixth storage row has been used, do not go back to 2.0.0. It does not show the sixth row and drops the items in it at the next save.

#### Added

- `content_rows`: sets the storage rows per page, 1 to 6, default 5.
- `require_manual_save`: optional manual saving, off by default (removed in 3.0.0).

#### Fixed

- A bag page whose contents cannot be read is no longer opened. The player is told to try again later.
- If another server creates the same page first during a purchase, the payment is refunded and the player is told. If the refund fails, the console names the player, the page and the amount.

### v2.0.0 (2026-10-21)

#### Added

- **One bag page is edited on one server at a time** when several servers share one database. Opening a page
  for editing claims it in a new database table, `remote_bag_claims`; while another server holds the page it opens
  read-only on this server, for the owner and for administrators alike, with the line "This bag page is being
  edited on another server; it is open in read-only mode", and an administrator's `/bag clear` and `/bag delete`
  of that page are refused as for a page in use. The claim is released when the window closes, when its player
  quits and when the module stops. While the window is open, the server renews the claim on a background task, so a
  stalled main thread does not lose it; another server may take a claim over only after seeing it unrenewed for a
  full `lock.timeout_seconds` on its own clock, so a crashed server's claim lets go by itself and disagreeing clocks
  change nothing. If a claim is ever lost, the window turns read-only at once and gives back the items put in
  since its last save. On one server nothing changes: the owner still outranks an administrator. The table is
  created on the first start; no existing table changes and nothing is migrated. Known limitation: a writer that
  does not use the claim -- an older version of this module during a rolling upgrade, another plugin, a hand edit of
  the table -- can still change a page under an open window; an item taken out during that session can then exist
  twice (README, "Known limitations") (UltiKits/UltiRemoteBag#54).

- **A bag page survives a database that does not answer.** Every database call of the edit claim and of a page
  save is given up on after a sixth of `lock.timeout_seconds` (at most two seconds while the main thread waits),
  and one call that hangs no longer holds up the claims of other pages. If the claim's renewal fails or does not
  answer, the window turns read-only at once and what it shows is saved as soon as the database answers. If a save
  fails or does not answer -- at close, on the Save button, at quit or by `/bag save` -- the claim is kept, the
  changes stay in memory and the same save is retried in the background until it lands; meanwhile the page is
  read-only everywhere and a reopen on this server shows the kept changes. Nothing is given back while such a save
  can still land. Only a save the database refuses gives back the items put in (at the next join if the player has
  left). Module stop now saves the pages still open for editing, keeps trying kept saves for five seconds and logs,
  with their items, those it could not write. Every page save is fenced on the claim: one database transaction
  checks that the claim is still this server's and writes the page, so a save held up past another server's
  takeover writes nothing, and a save that reported an error is given back only when its receipt shows it was not
  written; at module stop that receipt is read behind any save still running on the database, and a save that
  cannot be decided in time is logged, not given back. `/bag clear` and `/bag delete` claim the page for their own action.
  Known limitation: a kept save is held in memory and a server crash loses it, as it loses an unsaved window
  (README, "Known limitations") (UltiKits/UltiRemoteBag#54).

#### Fixed

- **Bag pages on servers that share one database.** A bag page changed on another server sharing the database is
  no longer overwritten by an old copy held on this server, so an item taken out there no longer comes back here
  (duplicated), and an item put in there is no longer lost. Each server kept every page of a player's bag in memory
  from the first read -- also after an administrator only looked at another player's bag with `/bag see` or
  `/bag list` -- and wrote the whole copy back: every cached page of that player on any save, and every cached page
  of every player when the module stopped. Now nothing is written from that copy. A page is saved only from its own
  window, only that page, and only if the stored page is still what the window read when it opened (or last saved);
  otherwise nothing is written, the console logs `Failed to update bag data`, the player sees the existing
  "The save did not reach the database" line, and the items put into the window since it read the page are given
  back to the player (what does not fit drops at their feet; one console line lists them). Creating, clearing and deleting a page are decided on what is stored
  at that moment, and write only that page. Stopping or unloading the module, quitting, and `/bag save` with no page
  open write nothing (every change is written when it is made; `/bag save` still answers `Bag saved manually!` when
  this server holds any of your pages). A copy of another player's bag is dropped when the administrator's window
  closes or the command is done, unless that player is on this server (UltiKits/UltiRemoteBag#54).

- A bag save whose stored row has been deleted in the meantime is now reported as not saved. On a MySQL
  database shared by several servers, an administrator on another server who deletes a bag page at the moment
  this server saves it made that save write nothing while `/bag save` still answered that the bag was saved;
  now the save logs `Failed to update bag data` and the save is reported as failed (UltiKits/UltiRemoteBag#50;
  since UltiKits/UltiRemoteBag#54 a save writes only its own page).

- `config/remotebag.yml` now writes its comments in the server's language. Thirteen comments (the `economy.*`,
  `sound.*` and `lock.*` settings) used to be Chinese-only, so a fresh install under `language: en` got a file
  with Chinese comments. Each is now a language-file key that the framework resolves in the server's `language`
  every time it writes the file, with an English and a Chinese entry in `lang/en.yml` and `lang/zh.yml`. On an
  existing server the comments the framework wrote on these thirteen settings, the ones earlier versions wrote
  included (also the two older comments above `lock.timeout_seconds`, release v1.0.0's and the later bilingual
  one, UltiKits/UltiRemoteBag#52), switch to the server's language at the next start, and after you change
  `language` and run a bare `/ul reload`; values are
  untouched, and a comment you wrote yourself is kept as you wrote it (UltiKits/UltiTools-Reborn#611)
  (UltiKits/UltiRemoteBag#48).

- When an administrator has deleted one of a player's middle bag pages (for example the player keeps pages 1
  and 3), the next-page icon, its price, the page limit and the page that is created now all use the same page
  number, the one after the highest page the player has (page 4 in the example). Before, the icon and the price
  counted pages instead and said "page 3" while page 4 was created, and at a limit of 3 the purchase took the
  money and then refused to create page 4. Now the icon is not offered when the next page number is above the
  limit, so nothing is charged for a page that cannot be created (UltiKits/UltiRemoteBag#46).

- The module loads on UltiTools-API 6.3.0 again. Its start-up warning about settings removed in 6.3.0 that
  are still in `config/remotebag.yml` used to read the configuration object that 6.3.0 removes, so on 6.3.0
  the module was refused at load with a `NoSuchMethodError`. It now asks the framework whether each removed
  key is present in the file (`isPresentInFile`), with the same warnings in the same order and language as
  before: one per removed key still in the file, none for a file without them, and none for a file the
  framework could not parse (UltiKits/UltiRemoteBag#49).

- With `economy.enabled: false`, or no economy plugin installed, the bag list window (`/bag`) now shows
  a green `Create New Bag` icon while the player is under their page limit; clicking it adds the next page
  for free and answers `Created bag #<n>!`. Before, only the paid purchase icon existed, and it was hidden
  whenever the economy was off, so such a server had no way to add a bag page (UltiKits/UltiRemoteBag#25).
  If the economy comes on or goes off while the window is open, a click on either icon does nothing,
  answers `The price of a new bag has changed. Check the menu again.` and redraws the window, so a free
  icon never charges and a priced one never acts for free.

- The administrator commands `/bag see`, `/bag create`, `/bag delete`, `/bag clear` and `/bag list`
  now accept a player who is online in their very first session: the target is found by exact name
  among online players first, and anyone else is found, as before, when the name has joined this server
  before. Before, all of them answered `Player not found` for an online first-time player, because they
  relied only on Bukkit's "played before" record, which is not written until the first session ends. A
  name that has never joined is still not found, and a partial name never matches an online player
  (UltiKits/UltiRemoteBag#30).

- `/bag list <player>` and `/bag see <player>` now report a player with no stored bag page as having
  none (`No bags` / `Player <player> has no bags`), including after an administrator deletes every
  page; before, page 1 was always listed. A player's own `/bag` always offers page 1, stored or not, so
  a player who adds page 2 before ever using page 1 keeps page 1; `/bag create <player>` for a player
  with no stored page now creates page 1 (UltiKits/UltiRemoteBag#26).

- In a read-only bag page, pressing a number key or the off-hand swap key over an empty slot now
  answers `Read-only mode, cannot move items` and plays the error sound like every other refused move;
  before, it was refused silently. Nothing could move either way (UltiKits/UltiRemoteBag#35).

- `lock.timeout_seconds` in `config/remotebag.yml` now follows `/ul reload UltiRemoteBag`: the lock
  service reads it each time it decides whether a lock can be reclaimed. Before, the value was copied
  once when the module loaded, so a changed timeout took effect only after a server restart
  (UltiKits/UltiRemoteBag#39).

- Re-running `/bag <page>` or `/bag see <player> <page>` on a page you already have open no longer
  releases its lock, so two players can no longer edit the same page at once (UltiKits/UltiRemoteBag#41).
  These two commands, and `/bag see <player>`, now close whatever window you have open before they
  decide the lock, so a page you had open is saved and released first, also when the page you asked
  for is then refused.

- `language: en` now applies to the line shown when somebody else holds the bag page you open:
  "This bag is being used by &lt;name&gt;; it is open in read-only mode", "This bag is being used by
  &lt;name&gt;, please try again later" and "This bag is being edited by admin &lt;name&gt;, please try again
  later" were fixed Chinese text in every language (UltiKits/UltiRemoteBag#20). The `/bag` command's
  description (shown by `/help`) now follows `language` too.

- `language: zh` now applies to the console lines that were fixed English text: the module's
  enabled and disabled lines (which the language files already carried), the warning about a
  setting this version no longer reads, a skipped unreadable slot when a bag page is loaded, and a
  failed bag write or read. Their English wording is unchanged, except that the warning for a
  leftover `messages.page_locked` now says the someone-else-holds-the-page lines come from the
  language files, where it used to point at this issue as still open.

- `/ul reload UltiRemoteBag` now reloads this module's configuration and refreshes its language
  catalogue; previously this module replaced the framework's reload step, so neither happened and
  an edited `config/remotebag.yml` took effect only after a restart (UltiKits/UltiRemoteBag#12).

- Unloading this module with `/upm uninstall UltiRemoteBag` now really removes its commands and
  stops its listeners firing, where previously both stayed active until the server restarted.
  Open edit windows are saved through the bounded shutdown described above, not from cached bags
  (UltiKits/UltiRemoteBag#12, UltiKits/UltiRemoteBag#54).

- Viewing another player's bag read-only (`/bag see <player>` while that player is holding the page
  open) no longer lets the viewer move items. A normal click, a shift-click in either direction, a
  number-key swap and a drag are all refused now, and the greyed-out Save icon can no longer be
  picked up out of the toolbar. Previously every one of these went through while the "Read-only
  mode, cannot move items" refusal was still being shown, so an item could be taken out of another
  player's bag and duplicated (UltiKits/UltiRemoteBag#27).

- Editing your own bag page now works for every gesture: clicking, shift-clicking and number-key
  swapping within the page, and dragging. Previously every click on one of the page's own 45 content
  slots was cancelled and so was every drag, so an item could only be put in by shift-clicking it
  from your own inventory, and could never be rearranged or taken back out by clicking
  (UltiKits/UltiRemoteBag#27).

- The toolbar icons on the bottom row of a bag page (Back, Refresh, Save, the mode indicator, the
  fillers and Close) can no longer be picked up as items, in either mode; clicking one still
  performs its action (UltiKits/UltiRemoteBag#27).

- `/bag save` now stores an item placed into a bag page that is still open. Previously it saved
  only what had already reached the plugin's cache — which happens when the page's own Save button
  is clicked, or when it is closed in edit mode — so an item placed and then saved with `/bag save`
  was reported as saved and then lost on the next restart (UltiKits/UltiRemoteBag#22).

- Loading a bag page no longer destroys it when `rows_per_page` is set below 5. The page is read
  back at whatever size its stored slots need, so an item saved from one of the content GUI's
  higher slots survives; previously the load threw out of bounds, the failure was swallowed, and
  every item on that page was silently lost. A single unreadable entry in a stored page (a
  non-numeric or negative slot key, or one at or beyond slot 54) is now skipped with a `WARNING`
  naming the page and the key, instead of costing the whole page. Slots 45 to 53 are read but are
  not shown: the window holds 45, so an item stored in that band is invisible and is deleted by the
  first save of that page. Nothing this module writes can land there — it saves exactly 45 slots —
  so only a hand-edited or foreign-written row can hold one, and such a row should be repaired
  before the page is opened. The GUI has always shown and saved 45 slots, and
  `rows_per_page` has since been removed entirely, so a page's capacity is now that fixed 45 and
  nothing claims otherwise; see the "Changed" and "Removed" entries below
  (UltiKits/UltiRemoteBag#24).

- An administrator no longer takes an edit lock from an owner who has the page open, however long that
  owner idles. `lock.timeout_seconds` reclaims a lock whose holder's session ended without releasing
  it; it is not a lease a present holder has to renew. Previously the lock was handed over once the
  configured timeout elapsed even though the owner was still looking at the page, and the owner's next
  save then wrote a snapshot taken before the administrator existed over the row — destroying whatever
  the administrator had added, or restoring an item the administrator had taken out so that it existed
  twice. The administrator is now told why their view is read-only instead of being downgraded
  silently (UltiKits/UltiRemoteBag#34).

- A toolbar button can no longer be collected out of a bag page, or have one of your items merged
  into it. Two vanilla actions are not confined to the slot you clicked — a double-click sweeps
  matching stacks out of the whole page, and a shift-click from your own inventory looks anywhere in
  the page for somewhere to put the stack — so if you were holding an item identical to one of the
  buttons, the button could be taken (and reappear when the page was reopened, duplicating it) or
  your item could vanish into the button row and be lost when the page closed. Both are refused now,
  with a line saying why. Holding such an item is realistic on a server upgrading from a version
  where the buttons could be picked up (UltiKits/UltiRemoteBag#34).

- A save whose database write fails now says so instead of confirming a save. The page's own Save
  button, `/bag save` and closing the page in edit mode all reported success whenever the copy into
  memory succeeded, even when the write to the database did not, so an edit that existed only in
  memory was reported as stored and then lost on the next restart. "Nothing to save" and "the save
  failed" are also told apart now, because they ask different things of the operator
  (UltiKits/UltiRemoteBag#34).

- The read-only Refresh button now clears a slot the owner has emptied since you opened the view.
  Previously it drew only what was stored and left everything else as it was, so a refreshed view
  could keep showing an item the owner had already taken out (UltiKits/UltiRemoteBag#34).

- A bag page no longer overrides another plugin's decision to cancel a click or a drag. Previously
  editing your own page cleared a cancellation an anti-cheat or region plugin had already set
  (UltiKits/UltiRemoteBag#34).

- A hand-edited or foreign-written stored page whose slot key is written `+5` or `05` no longer
  silently drops an item: such a key parses to the same slot as its plain form and one of the two
  items disappeared with no warning. It is now skipped with the same warning as any other unreadable
  key, and those warnings now carry this module's own log prefix like every other line it emits
  (UltiKits/UltiRemoteBag#34).

- A drag confined to your own inventory is no longer refused while you are viewing somebody else's
  bag read-only. Read-only guards the bag, not your own inventory, which is already how clicking
  behaves. And a drag that IS refused now says why, in both modes, instead of failing silently
  (UltiKits/UltiRemoteBag#34).

- `/bag save` now reports only a save it actually performed. With nothing cached to save — a fresh
  login that has not opened a page — it says so instead of confirming a write that did not happen, and
  it no longer persists every cached page twice when it flushed an open page (UltiKits/UltiRemoteBag#34).

- `lock.notify_readonly_viewers` now decides whether an administrator viewing a bag read-only is
  told when the owner starts using it again. Previously the line was sent whatever the setting
  said, so `lock.notify_readonly_viewers: false` did nothing; now it is honoured. The declared
  default is unchanged at `true`, which is what every server has been doing, so no server's
  behaviour changes until its operator turns it off. The setting is read each time rather than at
  startup, so `/ul reload UltiRemoteBag` applies a change without a restart. The neighbouring
  `lock.timeout_seconds` now also follows reload, as described above (UltiKits/UltiRemoteBag#39)
  (UltiKits/UltiRemoteBag#19).

#### Changed

- This version requires UltiTools 6.3.0 or later and declares `api-version: 630` in `plugin.yml`,
  up from `620` in the last release, 1.0.0. An older framework refuses the module
  before its start-up runs, with a warning that the UltiTools version is outdated; the refusal names
  the module by its `plugin.yml` `name:`, `UltiRemoteBag`. The README's framework minimum and its
  UltiTools-API badge say UltiTools 6.3.0+. Adding or replacing a module JAR needs a server restart;
  `/ul reload` does not load it (UltiKits/UltiTools-Reborn#544).

- `plugin.yml` now declares `identify-string: ultiremotebag`, the key of this module's entry in the
  UltiCloud catalogue. The framework's update check and `/upm update` skip a module that does not
  declare it, so this module now takes part in both: a later published version carrying the same key
  is reported at startup and can be installed with `/upm update` (UltiKits/UltiTools-Reborn#474).

- The main menu's `Slots Used: x/y` line now reports a page's real capacity. A full page reads
  `Slots Used: 45/45`. It used to read `Slots Used: 45/54` at the shipped settings — promising nine
  slots a player could never fill — and `Slots Used: 45/18` on a server that had lowered
  `rows_per_page`, reporting more used than the page was said to hold. The denominator was that
  setting; a page's capacity has always been a fixed 45 (UltiKits/UltiRemoteBag#24).

#### Removed

- **For plugin authors:** the public `RemoteBagService#setBagPage`, `#saveBag` and `#saveAllBags`
  methods from released 1.0.0 have been removed. Update and recompile third-party callers: read each
  page with `readPage(UUID, int)`, keep its `PageRead`, and pass it with the edited items to
  `savePage(UUID, int, ItemStack[], PageRead)`. A non-null result is the baseline for the next save;
  `null` means nothing was written and must be handled as an unsuccessful save. This is a
  conditional, single-page write, not a direct equivalent of the old cache setter or bulk saves;
  the display cache is never flushed to the database (UltiKits/UltiRemoteBag#54).

- Removed the module's own 'configuration reloaded' console line; UltiTools 6.3.0 logs one reload
  line per module.

- `auto_save_interval` never controlled the save period and has been removed; it can be deleted
  from existing files. The fixed 300-second cache rewrite is also removed: a page is saved by its
  own window, and a failed or unanswered save is kept and retried in the background as described
  above. A stop or crash during a database outage can still lose kept changes; see README,
  "Known limitations". `last_updated` now advances only when the page is actually written, not
  every 300 seconds on an idle cached page; external tools must not use it as a liveness signal
  (UltiKits/UltiRemoteBag#13, UltiKits/UltiRemoteBag#23, UltiKits/UltiRemoteBag#54).

- `gui_title` never took effect and has been removed; it can be deleted from existing files. A bag
  page's title comes from this module's language files, key `bag_name` -- which is why an English
  server already shows an English title and editing this setting changed nothing
  (UltiKits/UltiRemoteBag#14).

- `messages.no_permission` never took effect and has been removed; it can be deleted from existing
  files. A permission refusal comes from UltiTools' own translated message, so it already follows
  the server's `language` setting (UltiKits/UltiRemoteBag#15).

- `messages.page_locked` never took effect and has been removed; it can be deleted from existing
  files. Asking for a page you may not open is answered from this module's language files, key
  `page_out_of_range`; the page limit that refusal reports is the permission-derived one, so it is
  the same situation this setting described, and it is already translated. The separate lines shown
  when somebody **else** holds the page now also come from the module's language files, keys
  `bag_read_only_in_use`, `bag_blocked_in_use` and `bag_blocked_by_admin`, as described above
  (UltiKits/UltiRemoteBag#16, UltiKits/UltiRemoteBag#20).

- `messages.bag_saved` never took effect and has been removed; it can be deleted from existing
  files. `/bag save` confirms with this module's language files, key `bag_saved_manually`
  (UltiKits/UltiRemoteBag#17).

- A server whose `config/remotebag.yml` still holds any of the settings removed above now logs one
  warning per key at startup, naming the module, the file and the key, and saying where that
  setting's job went instead. Removing a key from the code does not remove it from anybody's file,
  so without this an operator who had edited one of them would see no trace of the removal at all
  (UltiKits/UltiRemoteBag#13, #14, #15, #16, #17, #18, #23).

- `save_on_close` never took effect and has been removed; it can be deleted from existing files.
  Closing a bag page in edit mode always saves it, which is what this module has always done, so no
  server's behaviour changes. It was briefly wired instead, and that was reversed: with the setting
  off, an item the player had dragged into the window was destroyed — it had already left their own
  inventory, and nothing handed it back. Wanting a page that only saves on demand is reasonable and
  is recorded as UltiKits/UltiRemoteBag#37, with the constraint that any implementation must return
  the window's contents when it declines to save (UltiKits/UltiRemoteBag#18).

- `rows_per_page` has been removed; it can be deleted from existing files. A bag page holds a fixed
  45 slots, and nothing an operator could set ever changed that. The setting was a floor on the
  array a page is loaded with, the size of a newly created or cleared page, and the denominator of
  the `Slots Used` line — never a cap, and never the size of the window, which the code fixes at
  45 in both directions. Its only visible effect was that denominator, and it was wrong: see the
  "Changed" entry above. Nothing an operator has stored is affected, because what a page holds does
  not change. Making capacity genuinely configurable is wanted and is recorded as
  UltiKits/UltiRemoteBag#38 (UltiKits/UltiRemoteBag#24).

### v1.0.0 (2026-02-15)

Initial release.

- Multi-page remote bag system with up to 54 slots per page
- GUI main page showing all bag thumbnails (item counts, slot usage)
- Edit mode and read-only mode with full concurrent access locking mechanism
- Vault economy integration for purchasing new bag pages with price increase formula
- Permission-based bag page limits (`ultibag.pages.N`)
- Admin commands (see, create, delete, clear, list player bags)
- Auto-save functionality (timed save, save on GUI close, save on quit)
- Configurable sound effects (open, close, purchase, error sounds)
- Lock timeout mechanism to prevent deadlocks from abnormal disconnects
- Automatic lock release and data save on player quit
- Chinese and English language support
