<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# UltiEconomy - Economy System

Use UltiEconomy to give players cash they can spend in shops or send to each other. They can also put money in a personal bank account. New installations pay no interest until you enable it.

<div class="module-gallery">

![The balance report shows $650 in cash, $350 in the bank and $1,000 in total wealth](/images/modules/gallery/ultieconomy-1-balance-en.webp "Use /money to check cash, bank balance and total wealth together.")

</div>

::: warning Upgrading from an older version?
Read [Upgrading](#upgrading-to-the-latest-version) first. Stop the server and make a backup before you upgrade.
:::

## Installation

Install [UltiTools](/en/guide/quick-start) 7.8.0 or later and put [Vault](https://www.spigotmc.org/resources/vault.34315/) in the server's `plugins/` folder. This guide uses Java 25, Paper 26.3 build 258 and UltiTools 7.18.0. For scoreboard placeholders, add PlaceholderAPI (2.12.3 with this setup).

Choose one way to install the module.

- **In game as an operator** run `/upm install UltiEconomy`. Check `/upm pending`, then restart. Omit the leading slash in the console.
- **Manually** stop the server, download `UltiEconomy-5.0.3.jar` from [GitHub Releases](https://github.com/UltiKits/UltiEconomy/releases) and put it in `plugins/UltiTools/plugins/`. Start the server.

Check `/ul list` for `UltiTools-Economy` and its version. Look for `config.yml` and `currencies.yml` under `plugins/UltiTools/pluginConfig/UltiTools-Economy/config/`.

:::warning Choose the primary currency before you open the server
The primary currency is the one marked `primary: true` in `currencies.yml`, `coins` by default. It cannot be changed once there is a player account, and every player gets one on the first join. If you want a different one, edit `currencies.yml` before you open the server. See [Currency file and commands](#currency-file-and-commands).
:::

## Quick Start

Use two new players, Alex and Steve, on a test server with the default settings. First grant the [player permissions](#permissions) in the console. Use regular players so you can see the transfer tax.

### Check the wallet

Have Alex run `/money`. A new account starts with 1,000 cash and no savings. The total is the sum of the two balances.

### Deposit and withdraw

1. Alex runs `/deposit 500`, then `/bank`. The bank should hold 500.
2. Run `/withdraw 150` and check `/money` again. Look for 650 cash, 350 in the bank and 1,000 total, as in the screenshot above.

![Chat shows a deposit of 500, a bank balance of 500 and a withdrawal of 150.](/images/modules/ultieconomy-bank-en.webp "After both transactions, 350 remains in the bank.")

### Send cash

With Steve online, Alex runs `/pay Steve 100` **once**. Both messages show 95, the amount Steve receives. Check the balances with `/money`.

| Account | Before | After |
|---|---:|---:|
| Alex's cash | 650 | 550 |
| Steve's cash | 1,000 | 1,095 |
| Treasury (`/eco treasury` as an operator) | 0 | 5 |

The default tax is 5%. An exempt sender, including an operator by default, sends the full 100. Savings stay put. If a payment is unclear, [check both accounts](#admin-commands) before trying again.

<div class="module-gallery">

![Alex sees a transfer of 95, with 550 in cash and 350 in the bank.](/images/modules/gallery/ultieconomy-pay-en.webp "Alex spent 100. The transfer message shows the 95 that reached Steve.")

![Steve receives 95 from Alex and now has 1,095 in cash.](/images/modules/gallery/ultieconomy-receive-en.webp "Steve can check the incoming payment against the new balance.")

</div>

## Commands

All commands are player-only unless noted as "console-compatible".

### Player Commands

| Command | Description | Permission |
|---------|-------------|------------|
| `/money` | View your cash, bank balance, and total wealth | `ultieconomy.money` |
| `/bank` | View your bank balance | `ultieconomy.bank` |
| `/pay <player> <amount>` | Transfer cash to another online player | `ultieconomy.pay` |
| `/deposit <amount>` | Deposit cash into your bank | `ultieconomy.deposit` |
| `/withdraw <amount>` | Withdraw cash from your bank | `ultieconomy.withdraw` |

For example: `/pay Steve 500`, `/deposit 1000`, `/withdraw 500`.

Command aliases: `/bal` (same as `/money`), `/ck` (same as `/deposit`), `/qk` (same as `/withdraw`)

:::tip
`/pay` needs the full name of an online player; upper and lower case do not matter. Part of a name is answered with `Player not found`.
:::

### Admin Commands

These commands work from both in-game and the console, and support offline players.

These commands all need `ultieconomy.admin`.

| Command | Description |
|---------|-------------|
| `/eco give <player> <amount>` | Give cash to a player |
| `/eco take <player> <amount>` | Take cash from a player |
| `/eco set <player> <amount>` | Set a player's cash balance |
| `/eco check <player>` | View a player's cash, bank, and total wealth |

Start with `/eco check Steve`. Use `give` or `take` for a difference. **`set` replaces the entire cash balance** and leaves savings alone. Check again after each change.

If the player is offline and the server has not cached the name, these four commands look it up in the background and reply a moment later. A panel or RCON client that only shows immediate output may not show that reply. Check with `/eco check` or the console log instead of simply repeating the command.

The target must be online or have joined this server before. Use the exact spelling on offline-mode servers. A failed name service can look like `Player not found` with no additional log entry. An explicit lookup failure, the sender leaving or the server stopping while the lookup is pending cancels the command and logs it. None of these cases changes the balance.

## Permissions

Only operators have these permissions by default. In the [LuckPerms](/en/guide/essentials/permission) console commands below, the first five cover the walkthrough. Add the last one only if players should issue notes.

```text
lp group default permission set ultieconomy.money true
lp group default permission set ultieconomy.bank true
lp group default permission set ultieconomy.pay true
lp group default permission set ultieconomy.deposit true
lp group default permission set ultieconomy.withdraw true
lp group default permission set ultieconomy.note true
```

| Permission | Description | Default |
|------------|-------------|---------|
| `ultieconomy.money` | View your own balance | OP (grant explicitly to players) |
| `ultieconomy.bank` | View bank balance | OP (grant explicitly to players) |
| `ultieconomy.pay` | Transfer cash to other players | OP (grant explicitly to players) |
| `ultieconomy.deposit` | Deposit cash to bank | OP (grant explicitly to players) |
| `ultieconomy.withdraw` | Withdraw cash from bank | OP (grant explicitly to players) |
| `ultieconomy.note` | Use money note commands (`/note`) | OP (grant explicitly to players) |
| `ultieconomy.admin` | Admin economy operations (give/take/set/check and treasury) | OP |
| `ultieconomy.tax.exempt` | Pay no transfer tax on `/pay` | OP |
| `ultieconomy.wealthtax.exempt` | Pay no wealth tax (exception with `inactive-days: -1`, see [Wealth tax](#wealth-tax)) | OP |

Operators have both exemptions by default, so they normally pay neither the transfer tax nor the wealth tax. To tax an operator as well, set the permission to `false` for them in your permissions plugin.

## Configuration

Configuration file path: `plugins/UltiTools/pluginConfig/UltiTools-Economy/config/config.yml`

```yaml
# Starting cash for new players
initial-cash: 1000.0

# Currency display name (while it is Coins, players see Coins or 金币, depending on their language)
currency-name: "Coins"

# Currency symbol (shown before amounts, e.g., $1,000.00)
currency-symbol: "$"

# Bank feature settings
bank:
  enabled: true          # Enable the primary currency's bank (when false, /bank, /deposit and /withdraw are refused; balances are kept but earn no interest)
  min-deposit: 100.0     # Minimum deposit amount
  max-balance: -1        # Maximum bank balance (-1 = unlimited)

# Interest settings
interest:
  enabled: false         # Pay interest; the primary currency also needs bank.enabled: true. An existing true is not automatically changed to false
  rate: 0.03             # Interest rate per distribution (0.03 = 3%)
  interval: 1800         # Distribution interval in seconds (1800 = 30 minutes)
  max-interest: 10000.0  # Maximum interest per distribution (prevents excessive payouts)

# Leaderboard settings
leaderboard:
  update-interval: 60    # Leaderboard cache refresh interval in seconds

# Transfer tax
tax:
  enabled: true
  transaction-tax:
    enabled: true
    rate: 0.05  # 5%; valid range 0-1
    exempt-permission: "ultieconomy.tax.exempt"

# Wealth tax (off by default; tax.enabled must be true as well)
wealth-tax:
  enabled: false
  interval: 86400       # Seconds between collections (86400 = 24 hours, minimum 60)
  inactive-days: 7      # Only tax players seen online in the last days; -1 = everyone
  exempt-permission: "ultieconomy.wealthtax.exempt"
  brackets:             # Tax brackets, lowest first
    - above: 10000      # 1% of the part above 10,000
      rate: 0.01
    - above: 100000     # 2% of the part above 100,000
      rate: 0.02
```

### Configuration Details

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `initial-cash` | decimal | 1000.0 | Starting cash given to new players on first join |
| `currency-name` | string | "Coins" | Currency name displayed in messages and Vault queries; while it is the default, players see `Coins` or `金币` depending on their language, and a changed name is the same for everyone |
| `currency-symbol` | string | "$" | Symbol shown before formatted amounts |
| `bank.enabled` | boolean | true | Whether the primary currency's bank (view, deposit, withdraw) works; when it is off, balances are kept but the primary currency earns no interest |
| `bank.min-deposit` | decimal | 100.0 | Minimum amount for a single deposit; smaller amounts are rejected |
| `bank.max-balance` | decimal | -1 | Maximum bank balance; -1 means unlimited |
| `interest.enabled` | boolean | false | Pay interest; the primary currency also needs `bank.enabled: true`; an existing file keeps its own value |
| `interest.rate` | decimal | 0.03 | Interest rate (interest = bank balance x rate) |
| `interest.interval` | integer | 1800 | Seconds between each interest distribution |
| `interest.max-interest` | decimal | 10000.0 | Only positive values cap each payment; 0 and -1 mean no per-payment cap |
| `leaderboard.update-interval` | integer | 60 | Seconds between leaderboard cache refreshes |
| `tax.enabled` | boolean | true | Master switch for all taxes (transfer tax and wealth tax) |
| `tax.transaction-tax.enabled` | boolean | true | Transfer tax switch |
| `tax.transaction-tax.rate` | decimal | 0.05 | Rate, range 0-1 |
| `tax.transaction-tax.exempt-permission` | string | `ultieconomy.tax.exempt` | Payer's tax exemption permission |
| `wealth-tax.enabled` | boolean | false | Wealth tax switch |
| `wealth-tax.interval` | integer | 86400 | Seconds between collections, at least 60 |
| `wealth-tax.inactive-days` | integer | 7 | Only tax players seen online in this many days; at least 1, or -1 for everyone, including exempt players and operators not seen since the tax was turned on, see [Wealth tax](#wealth-tax) |
| `wealth-tax.exempt-permission` | string | `ultieconomy.wealthtax.exempt` | Wealth tax exemption permission |
| `wealth-tax.brackets` | list | 1% above 10000, 2% above 100000 | Tax brackets; list `above` from low to high, `rate` is 0-1 |

- Interest and transfer tax rates must be between 0 and 1. Invalid rates produce warnings and fall back to 0.03 and 0.05 respectively.
- `interest.max-interest` defaults to 10,000. Both 0 and -1 remove the cap. Other negative values and infinity revert to the default. Turn off interest with `interest.enabled: false`.
- Set `bank.max-balance` to -1 or a positive number. Zero triggers a warning and removes the limit. Use `bank.enabled` to switch off banking.
- You can remove `leaderboard.display-count` and the three old `tax.wealth-tax.*` keys. Each top-N placeholder specifies its own rank. Put `wealth-tax` at the top level.

**With the bank off, the primary currency earns no interest.** With `bank.enabled: false`, money already deposited is kept. After you set it back to `true` and run `/ul reload UltiTools-Economy`, interest resumes with the next payment; the time the bank was off is not paid. Interest on other currencies depends only on their own `bank-enabled` in `currencies.yml`.

### Currency file and commands

The complete shipped example for `plugins/UltiTools/pluginConfig/UltiTools-Economy/config/currencies.yml` follows. The primary currency takes its name, symbol and wallet settings from `config.yml`; changing matching primary settings here does not override that file, and differences warn at startup. Other currencies have independent wallets. Restart after editing this file; `/ul reload` does not read it.

```yaml
currencies:
  coins:
    display-name: 'Coins'
    symbol: '$'
    initial-cash: 1000.0
    bank-enabled: true
    min-deposit: 100.0
    max-bank-balance: -1
    primary: true
```

When you write this file:

- Exactly one currency must have `primary: true`, otherwise the module does not start.
- While there is no player account yet, you can change the primary currency: stop the server, move `primary: true` to the new currency, and start again. If several servers share the database, stop all of them and make the same change on each. Once there are player accounts it cannot be changed; if you do, UltiEconomy refuses to start and the console says which one to set back.
- The currency id is the key under `currencies:`, for example `coins`. It may contain underscores and capital letters, for example `vip_points`. Write it exactly like that in commands.
- Write amounts as plain numbers, without quotes. `initial-cash: 25` works; `initial-cash: '25'` is not used, the default applies instead and the console warns.

For example, to add a second currency `gems` below `coins`:

```yaml
  gems:
    display-name: 'Gems'
    symbol: '◆'
    initial-cash: 25
    bank-enabled: true
    min-deposit: 10
    max-bank-balance: -1
```

`/money` and `/bank` accept a currency id. `/pay`, `/deposit`, `/withdraw` and admin give/take/set/check also accept a final currency id, for example `/money coins` and `/pay Steve 100 coins`. Use the id, not the display name; upper and lower case matter. The primary coins currency shares the same wallet as calls without a currency and Vault. Unknown currencies are refused before changing balances.

| Command | Permission | Sender |
|---|---|---|
| `/note <amount> [currency]` | `ultieconomy.note` | Player |
| `/note redeem` | `ultieconomy.note` | Player holding a note |
| `/eco treasury` | `ultieconomy.admin` | Player or console |
| `/eco treasury withdraw <amount> [currency]` | `ultieconomy.admin` | Player or console |

For example: `/note 100 coins`, `/eco treasury withdraw 100 coins`.

- **Issue a note.** `/note 100 coins` takes 100 cash and gives you a note. If it cannot fit, the command takes nothing.
- **Redeem it.** Hold the note in your main hand and run `/note redeem`. Right-clicking works even without `ultieconomy.note`. Anyone holding the note can spend it. Renaming the currency display leaves old notes usable. Removing the currency blocks redemption but leaves the note intact until you restore the currency.
- **Withdraw from the treasury.** `/eco treasury withdraw 100 coins` reduces treasury funds by 100. It does **not** credit your wallet.

::: warning If the server cannot confirm a note transaction
An issue may have debited cash without giving you a note. A redemption may have credited cash while you still hold the note. Stop and ask an operator to check the wallet and log before issuing, redeeming or compensating again.
:::

![Steve creates a 100 note and redeems it for the same amount.](/images/modules/ultieconomy-note-en.webp "The first line confirms the issue. The second confirms redemption of the same note.")

### Wealth tax

The wealth tax regularly takes part of the money of rich players and puts it into the treasury. It is off by default. To turn it on:

1. Open `config.yml`, make sure `tax.enabled` is `true`, and set `wealth-tax.enabled` to `true`.
2. Adjust the interval and the brackets if you want. The rates apply to **every** collection, so a shorter interval takes more.
3. Run `/ul reload UltiTools-Economy`.

The first collection comes one full interval after you turn it on (24 hours by default). How it works:

- It counts primary-currency cash plus bank balance, and takes cash first, then bank. Money notes and other currencies are not counted.
- Each bracket only taxes the part above it. With the default brackets, a player with 200,000 pays 2,900 per collection: nothing on the first 10,000, 1% of the next 90,000 (900) and 2% of the remaining 100,000 (2,000).
- Only players seen online in the last 7 days are taxed; they do not have to be online at that moment. The module only knows who was online while the tax is on. Set `inactive-days` to `-1` to tax everyone; exempt players and operators who have not been online since the tax was turned on are then taxed too, until they come online once.
- Players with `ultieconomy.wealthtax.exempt` pay nothing; operators have it by default. For an offline player it counts as it was when they were last online with the tax on; for the exception with `-1`, see the previous point.
- Collections missed while the server was down are made once. Servers sharing one database collect once between them and need the same `wealth-tax` settings.
- If a setting cannot be used, nothing is collected and the console names the setting.

## PlaceholderAPI Variables

If PlaceholderAPI (2.12.3 or later) is installed, UltiEconomy automatically registers these placeholders for use in scoreboards, tab lists, chat plugins, etc.

| Placeholder | Description | Example Output |
|-------------|-------------|----------------|
| `%ultieconomy_cash%` | Cash balance (raw number) | `1000.00` |
| `%ultieconomy_bank%` | Bank balance (raw number) | `5000.00` |
| `%ultieconomy_total%` | Total wealth (cash + bank) | `6000.00` |
| `%ultieconomy_cash_formatted%` | Cash balance with currency symbol | `$1,000.00` |
| `%ultieconomy_rank%` | Wealth rank (shows `-` if unranked) | `3` |
| `%ultieconomy_top_name_1%` | Name of the #1 richest player | `Steve` |
| `%ultieconomy_top_balance_1%` | Total wealth of the #1 player | `100000.00` |

The `top_name_N` and `top_balance_N` placeholders use 1-based numbering. You can use them to build leaderboard scoreboards.

To show one particular currency, put its id into the placeholder. This table uses `gems` as an example:

| Placeholder | Description |
|-------------|-------------|
| `%ultieconomy_gems_cash%` | Cash balance in that currency (raw number) |
| `%ultieconomy_gems_bank%` | Bank balance in that currency (raw number) |
| `%ultieconomy_gems_total%` | Total wealth in that currency |
| `%ultieconomy_gems_cash_formatted%` | Cash balance in that currency with its symbol |
| `%ultieconomy_gems_rank%` | Wealth rank in that currency |

Write the currency id exactly as in `currencies.yml`. Ids with underscores or capital letters work too, for example `%ultieconomy_vip_points_cash%`.

## Usage Tutorials

### Scenario 1: Everyday Economy Flow

With 1,000 cash, run `/pay Steve 200`, `/deposit 500` and `/withdraw 100` in order. You should finish with 400 cash and 400 in the bank. Check with `/money`. See [bank interest](#scenario-3-configuring-bank-interest) to pay interest on savings.

![A transfer of 190 reaches Steve. After a deposit of 500 and withdrawal of 100, both balances are 400.](/images/modules/ultieconomy-flow-en.webp "The last three lines show where the remaining 800 is held.")

### Scenario 2: Working with Shop Plugins

<ManualDiagram kind="steps" title="How a shop charges a player" :items="[
  ['Shop or paid kit', 'Requests a payment'],
  ['Vault', 'Routes it to the selected provider'],
  ['UltiEconomy', 'Debits primary currency cash']
]" />

Vault connects plugins to an economy. Check which provider the server selected. With UltiEconomy, try a small purchase and compare `/money` before and after. **Only cash in the primary currency should change.** If cash runs short, withdraw savings first with `/withdraw`.

### Scenario 3: Configuring Bank Interest

Interest is off on new installations. An existing true remains and really pays. To explicitly enable or adjust it, edit this section (this example opts in; it is not the shipped default):

Open `plugins/UltiTools/pluginConfig/UltiTools-Economy/config/config.yml` and find the `interest` section:

```yaml
interest:
  enabled: true       # Set to false to disable interest entirely
  rate: 0.03          # 0.03 = 3%, change to 0.05 for 5%
  interval: 1800      # Seconds between payouts (1800 = 30 minutes)
  max-interest: 10000.0  # Cap per payout
```

Interest on the primary currency also needs `bank.enabled: true` (the default).

Run `/ul reload` after saving to apply the changes.

The formula is: `interest = bank balance x rate`, capped per payment only when `max-interest` is positive. Both 0 and -1 mean no per-payment cap; the bank balance maximum still applies. For example, with 500,000 in the bank at 3%, the calculated interest is 15,000, but the cap limits it to 10,000.

### Scenario 4: Admin Fixing Player Balances

Run `/eco check Steve` and verify the missing amount against the transaction log. If Steve is short by 10, run `/eco give Steve 10` once, then `/eco check Steve`. A balance of 795 should become 805. Use `/eco take Steve 10` only to reverse a confirmed overpayment. For offline players, [wait for the lookup](#admin-commands).

![Two checks show Steve’s cash rising from 795 to 805 after a credit of 10.](/images/modules/ultieconomy-admin-en.webp "Credit only the missing amount, then check the new balance.")

### Scenario 5: Building a Wealth Leaderboard Scoreboard

For [UltiSideBar](/en/module/ultisidebar), install PlaceholderAPI and back up `plugins/UltiTools/pluginConfig/UltiSideBar/config/sidebar.yml`. Replace just `title` and `lines` with the following entries.

```yaml
title: "&6&lWealth leaderboard"
lines:
  - "Rank 1: %ultieconomy_top_name_1% - %ultieconomy_top_balance_1%"
  - "Rank 2: %ultieconomy_top_name_2% - %ultieconomy_top_balance_2%"
  - "Rank 3: %ultieconomy_top_name_3% - %ultieconomy_top_balance_3%"
  - "My Rank: %ultieconomy_rank%"
  - "My Balance: %ultieconomy_cash_formatted%"
```

Save the file and run `/sidebar reload`. Players need both `ultisidebar.toggle` and `ultisidebar.admin`. By default, only operators have these permissions.

Rankings use **cash plus savings** and refresh every 60 seconds by default. You can change the interval in the economy settings. Start each row with text such as `Rank 1`. A row starting with `#1` can disappear in game. To undo the change, restore the backup and reload again.

![The leaderboard shows 1,000 for Alex, while My Balance shows 650.](/images/modules/ultieconomy-rank-en.webp "The extra 350 on the leaderboard is in the bank.")

### Custom messages and known limitations

To change the module's messages:

1. Open or create `plugins/UltiTools/pluginConfig/UltiTools-Economy/messages/<locale>.yml`: `en.yml` for English, `zh.yml` for Simplified Chinese.
2. Write only the messages you want to change. They use the MiniMessage format, for example:

   ```yaml
   economy.error.insufficient_balance: "<red>You do not have enough money."
   ```

3. Run `/ul reload UltiTools-Economy`.

Messages you leave out keep the built-in text, shown in each player's own language. The old `lang/` files are no longer read; if you changed texts there, move them to the file above with the help of the [migration table](https://github.com/UltiKits/UltiEconomy/blob/master/docs/migration-6x-to-7x.md). See also [Custom Language & i18n](/en/guide/essentials/language).

Known limitations:

- The module has not been tested with MariaDB. With JSON storage, do not let several servers share the data files. Do not edit economy data by hand while the server is running.
- After a server crash, money notes and balances can disagree: a balance is stored at once, an inventory only when the server saves the player. After a crash, check the balances of players who used notes shortly before it. A normal stop or restart is not affected.

## FAQ

**Q: What if the plugin doesn't work after installation?**

A: Check the following:
1. Make sure the Vault plugin is installed (UltiEconomy requires Vault to register its economy service)
2. Confirm the JAR file is placed in `plugins/UltiTools/plugins/`, not the `plugins/` root directory
3. A server restart is required after installation; `/ul reload` only reloads configuration, it cannot load new module JARs
4. Check the server console for any error messages
5. Make sure UltiTools-API is version 7.8.0 or higher, the server is Paper 26.3 build 258 and Java is 25

**Q: The console says a balance or treasury file cannot be read, and the module did not start?**

A: With JSON storage, UltiEconomy does not start while even one file cannot be read, and it changes no file. The console lists the files. Stop the server, restore the listed files from a backup, and start again. Do not delete them: that would lose that player's balance or the money in the treasury.

**Q: Config changes not taking effect?**

A: After modifying `plugins/UltiTools/pluginConfig/UltiTools-Economy/config/config.yml`, run `/ul reload` to reload the configuration. Make sure you have not broken the YAML indentation format (use spaces, not tabs).

**The command is missing for regular players**

Check the [permissions](#permissions) for the specific command. Keep `ultieconomy.admin` restricted to trusted staff. For an existing LuckPerms admin group, the console command is `lp group admin permission set ultieconomy.admin true`.

**Q: How does interest work?**

A: Only `interest.enabled: true` pays interest; new installations default to false. The primary currency also needs `bank.enabled: true`. When enabled, configured intervals (30 minutes by default) pay positive bank balances, including offline players. The primary account wallet is paid once; other bank-enabled currencies are paid separately. Online players receive a green notification message. Formula: bank balance x rate, capped per payment only when `interest.max-interest` is positive. Both 0 and -1 mean no per-payment cap; the bank balance maximum still applies. To disable: set `interest.enabled: false` in the config.

**Q: Why is a deposit refused?**

A: The message gives the reason: `Bank feature is not enabled` means that this currency's bank is off. Otherwise the amount is below the minimum deposit, would exceed the maximum bank balance, or is more than the cash you have. For the primary currency these settings are in the `bank` section of `config.yml`, for other currencies in `currencies.yml`.

**Q: Are transfers safe?**

Use a positive amount you have in cash and the full name of another online player. Too many decimals (such as `0.1234567`) give `Invalid amount`.

The two player balances change together. A busy message when two servers compete for the same balance means no debit and you can retry. **If the database reports an error, check both wallets first.** The treasury receives tax separately. A treasury error alone is no reason to repeat a payment.

**Q: Where is the data stored?**

A: Player account data is stored in whatever database UltiTools-API is configured to use (SQLite, MySQL, or JSON, depending on your global UltiTools database settings). The module uses 7 tables:

- `economy_accounts`: the players' primary-currency accounts
- `currency_balances`: balances in other currencies
- `economy_treasury`: the treasury
- `economy_wallet_merge_claim`: used while merging the second wallets of 2.0.0
- `economy_account_currency`: records which currency the accounts are in
- `economy_wealth_tax` and `economy_wealth_tax_players`: wealth tax records

Back up the whole database, not just one of these tables.

**Q: How do I uninstall it?**

A: Run `/upm uninstall UltiTools-Economy`. It takes effect at the next restart; the module keeps working until then.

## Upgrading to the latest version

Whatever version you run now, go straight to the latest one; you do not need to install the versions in between. Update UltiTools-API to 7.8.0 or later first, then install the module; on an older framework `/upm install` cannot give you the latest version.

1. Stop the server. If several servers share one database, stop all of them.
2. Back up all of these from the same moment: the economy database (with JSON storage, `plugins/UltiTools/data/`), the whole `plugins/UltiTools/` folder, the player data and the worlds. Money notes are items stored in player and world data, so they belong to the same backup.
3. With JSON storage, move copies ending in `.json` (for example `<id> - copy.json`) out of the data folder and keep the original files. The module does not start while such a copy is there.
4. If the server ever ran 2.0.0, read “Servers that once ran 2.0.0” below first.
5. Update UltiTools-API to 7.8.0 or later, then replace the UltiEconomy JAR. Do this on every server that shares the database. Do not overwrite your configuration files with a complete new example.
6. Start the server and check the console for errors.

**Do not change the primary currency or add a currency in this same restart.** Add new currencies after the new version has started normally once.

To go back to the old version, restore the whole backup, not only the database.

:::warning Coming from 5.0.2 or earlier with the bank off and interest on?
If `config.yml` has `bank.enabled: false` together with `interest.enabled: true`, the primary currency stops earning interest after the update. Money already in the bank is kept.

To keep paying interest on the primary currency, set `bank.enabled` back to `true` and run `/ul reload UltiTools-Economy`. Players can then also deposit and withdraw.
:::

### Servers that once ran 2.0.0

2.0.0 gave every player a second primary-currency wallet. The new version merges it into the player's account wallet at start. The log names each merged player and ends with a total line beginning `Primary-currency wallet merge finished`.

If you upgrade directly from 2.0.0, or that total says `N player(s) left unmerged` with N above 0, UltiEconomy may refuse to start and say `UltiEconomy did not start. No balance was changed.` in the console. You then have to tell it which currency the accounts are in:

- **The primary currency was never changed**: add one line at the top level of `currencies.yml` (no indentation) with the id of the primary currency, normally `coins`, and restart. You can also add it before upgrading.

  ```yaml
  account-currency: coins
  ```

- **The primary currency was changed**: set the original one back to `primary: true` first, without adding `account-currency`, then start. If it still refuses to start and asks for that line, add `account-currency: <id of the original primary currency>` and restart. A wrong value here mixes the balances of two currencies for good. If you are not sure, do not start yet.

The line is read once; you can remove it after a successful start. Do not connect 2.0.0 to this database again after upgrading.

### Check old settings when coming from 2.0.0 or earlier

- `interest.enabled: true`: the files of 1.0.0 and 2.0.0 had this by default, but no interest was paid then. Now it really pays, by default 3% every 1800 seconds, which creates money. Set it to `false` if you do not want that.
- `tax.enabled: false`: 2.0.0 wrote this into the file, but it had no effect then. Now it stops all taxes, both the transfer tax and the wealth tax. Set it to `true` to keep taxing.
- `interest.interval` and `leaderboard.update-interval` must be from 1 to 107374182 seconds. Otherwise the whole module does not start and the Vault economy is unavailable, even when interest is off.

### Database changes that come with UltiTools

- SQLite: since UltiTools 7.8.0 the default is `sqlite.synchronous: NORMAL`. Balance changes survive a crash of the server process, but a power loss or operating system crash can lose the last few. To write every change to disk, set it to `FULL` in `plugins/UltiTools/config.yml` and restart.
- MySQL: since UltiTools 7.8.0 the server waits at most 30 seconds for a reply (`mysql.socketTimeout`). After a timeout error the write may still have been completed, so check the balance before trying again.

## Changelog

### v5.0.3 (2026-12-25)

Full notes: [GitHub Release](https://github.com/UltiKits/UltiEconomy/releases/tag/v5.0.3).

- **With `bank.enabled: false`, the primary currency no longer earns interest.** Money already deposited is kept. To keep paying interest, set `bank.enabled` back to `true`, see [Upgrading to the latest version](#upgrading-to-the-latest-version).
- Without an interest cap (`interest.max-interest` at `-1` or `0`), the interest warning at start shows the actual value instead of `<cap>`.

### v5.0.2 (2026-12-25)

Full notes: [GitHub Release](https://github.com/UltiKits/UltiEconomy/releases/tag/v5.0.2).

- **`/pay` only pays an online player whose name matches exactly**, in any letter case. Part of a name is answered with `Player not found`.
- `/eco give`, `take`, `set` and `check` no longer hold up the server while a name is looked up. For a name that is not cached the reply comes a moment later, and a panel or RCON may not show it.
- `/deposit` with a currency says why it was really refused instead of always reporting an insufficient balance.
- With the bank off, `/bank` and `/withdraw` answer `Bank feature is not enabled` for the primary currency's id too.
- `/eco treasury withdraw` answers `Currency not found` for a currency that does not exist, and also replies to an amount of 0.
- New money notes show the currency's display name instead of its id. Existing notes keep their text and can still be redeemed.
- Placeholders also work for currency ids with underscores or capital letters.
- The primary currency can be changed while there is no player account yet.

### v5.0.1 (2026-12-24)

- The whole balance shown can now be spent everywhere. Before, after purchases with decimals, other plugins through Vault, `/note`, `/eco take` and `/eco treasury withdraw` could refuse an amount exactly equal to the balance.
- Balances keep 6 decimals, 5 from one billion on and 4 from 10 billion on. A command amount with more decimals, such as `0.1234567`, is refused with `Invalid amount`.
- With JSON storage, a treasury file that cannot be read now also keeps the module from starting. Restore the files listed in the console from a backup, then start again.

### v5.0.0 (2026-12-23)

- Requires UltiTools-API 7.8.0 or later. Read [Upgrading to the latest version](#upgrading-to-the-latest-version) first.
- New wealth tax, off by default, see [Wealth tax](#wealth-tax). `tax.enabled: false` now switches off both the transfer tax and the wealth tax.
- Changing the primary currency no longer mixes two currencies: UltiEconomy refuses to start and says which one to set back.
- With JSON storage, the module does not start while a balance file cannot be read, and changes no file.
- New installations start again; 4.0.0 could fail to start on UltiTools 7.7.1.
- Amounts with too many decimals are refused instead of being rounded.
- `/note` is refused when the inventory is full, and no longer takes the money. One right click on a stack of notes redeems one note.
- `/pay`, `/deposit` and `/withdraw` can use the whole balance shown.
- Part of a cent is no longer rounded up on display: 0.196 is shown as 0.19, not 0.20.
- When other plugins look up an account by player name through Vault, only players who are online or already known to the server are found; any other name gets `Player not found`. In offline mode upper and lower case must match too.
- When creating or redeeming a money note ends in a database error, the player is told that the result is not certain and to contact an administrator first.

### v4.0.0 (2026-12-06)

- Requires Paper 26.3, Java 25 and UltiTools-API 7.1.0 or later; PlaceholderAPI must be 2.12.3 or later.
- Messages are shown in each player's own language and are now customised in `messages/<locale>.yml`. Old `lang/` edits are not imported automatically.
- The default currency name is shown as `Coins` or `金币` depending on the player's language; a name you changed stays as it is.

### v3.0.0 (2026-10-21)

:::tip
These are the notes from that time. What they say about `lang/` files applies to UltiTools 6.x only; for the current way see [Custom messages](#custom-messages-and-known-limitations).
:::

#### Changed

- The start-up and reload warnings no longer begin with a second `UltiEconomy: ` of their own. The framework
  already writes `[UltiTools-Economy] ` in front of every line this module logs, so a warning now reads
  `[UltiTools-Economy] tax.enabled is false in config/config.yml, …` instead of
  `[UltiTools-Economy] UltiEconomy: tax.enabled is false in config/config.yml, …`. A log filter that matched the old
  `UltiEconomy: ` text should match `[UltiTools-Economy]` instead.

- Language keys were renamed from Chinese sentences to ASCII keys (for example `economy.money.header`).
  If you customised this module's messages in your own language file -- a copy of an official file
  whose name starts with that file's language code and a hyphen (for example `lang/zh-myserver.json`),
  selected with `language: zh-myserver` in `plugins/UltiTools/config.yml` -- re-apply those edits to the new
  keys; until then each renamed message shows the text of the official language the name starts with. A copy
  whose name does not start with an official language code and a hyphen is still read, but every message
  it lacks then shows in English, with one warning. An edit made directly in an official
  language file (`lang/en.json`, `lang/zh.json`) is not kept: the framework restores the official files at
  every start and on every module reload and keeps the edited file as `.bak` (UltiKits/UltiTools-Reborn#616). A server that never
  customised messages needs no action.

- **Requires UltiTools 6.3.0.** `plugin.yml` raises `api-version` from `620` in the released 2.0.0
  to `630`. The interest payment
  and the leaderboard refresh read their intervals from `interest.interval` and
  `leaderboard.update-interval` through a framework feature added in UltiTools 6.3.0
  (UltiKits/UltiTools-Reborn#531). UltiTools 6.2.x refuses to load this module because of that
  `api-version`.

- `plugin.yml` now declares `identify-string: ultieconomy`, the key of this module's entry in the
  UltiCloud catalogue. The framework's update check and `/upm update` skip a module that does not
  declare it, so this module now takes part in both (UltiKits/UltiTools-Reborn#474).

- **Upgrade consequence — interest may start being paid.** `interest.enabled` in
  `config/config.yml` now takes effect (UltiKits/UltiEconomy#15). Previously nothing ever scheduled
  the payment, so no interest was paid on any server whatever the key said. The shipped file said
  `interest.enabled: true` in both 1.0.0 and 2.0.0, so every server that has run either holds `true`
  unless its operator changed it — **on such a server, upgrading starts paying interest, which creates money**:
  every `interest.interval` seconds (the first payment one interval after the module loads), a player's primary-currency bank balance — the one `/bank`, `/money`, `/eco check <player>`
  and Vault show, also when `/bank <primary currency>` names it, paid once per player and not
  also on any remaining old primary-currency row (UltiKits/UltiEconomy#25) — and their bank balance in every other
  currency with `bank-enabled: true` in `config/currencies.yml` each earn `interest.rate` of itself (`0.03`, 3%, by
  default), capped per payment only when `interest.max-interest` is above 0 (`10000.0` by default;
  both `0` and `-1` mean no per-payment cap, not disabled interest)
  and never taking a balance above its bank maximum (`bank.max-balance`, or the currency's own
  `max-bank-balance`, when set above 0 — a balance already at the maximum earns nothing), and an
  online player is told in chat once the credit has been written. **If several servers share one
  database, each server with interest on pays the full rate on every balance in it: turn interest
  on for exactly one of them.** The value in the file is the one that applies. While it is `true`
  the module logs one WARNING at every boot naming the rate, the interval, the cap and the
  shared-database rule. `/ul reload UltiTools-Economy` applies a changed `interest.interval` keeping
  the payment's place in its cycle: the next payment is the last one (or, before the first, the
  module load) plus the new interval, or at once if that moment has passed — a reload never pays
  early and never postpones a payment. **The interval that applies is the one in your file.** 1.0.0
  and 2.0.0 shipped `interest.interval: 1800` (30 minutes) but nothing read it; a value your file
  holds — for example a changed `60`, which pays every minute — applies from this release, and
  `1800` is only what a file without the key gets. A value below 1 or above 107374182 refuses the
  **whole economy module** at load, naming the key — the Vault economy provider included, so every
  plugin that uses Vault loses it and `/money`, `/pay` and the other commands are unavailable, even
  while `interest.enabled` is `false` — until the value is fixed and the server restarted; at
  `/ul reload` it is not applied, the running interval is kept and a WARNING names the key. To not
  pay interest, set `interest.enabled: false` and run `/ul reload UltiTools-Economy`; the switch is
  read at every payment, so the next one is skipped. The declared default and the shipped file now
  say `false`, which reaches only a file that does not hold the key yet.

- **Upgrade consequence — the transfer tax may stop.** `tax.enabled` in `config/config.yml` now
  takes effect, as the master switch over all taxation: while it is `false`, `/pay` takes no
  transaction tax and nothing is paid into the treasury, whatever `tax.transaction-tax.*` says
  (UltiKits/UltiEconomy#16). Previously nothing read it, and a transfer was taxed at
  `tax.transaction-tax.rate` (5% by default) whenever `tax.transaction-tax.enabled` was true. The
  key is not in the shipped file, and the framework writes a missing key into the operator's file
  with its declared default on first boot; that default was `false` in 2.0.0, the release that
  added the tax settings, so every server that has run 2.0.0 holds `tax.enabled: false` unless its
  operator changed it — **on such a server, upgrading stops the transfer tax.** The value in the file is the one that applies. While
  it is `false` the module logs one WARNING at every boot saying so. To keep taxing transfers, set
  `tax.enabled: true` and run `/ul reload UltiTools-Economy`; the switch is read at every transfer.
  The declared default is now `true`, which reaches only a file that does not hold the key yet.

- **The primary currency now has one wallet** (UltiKits/UltiEconomy#25). Since 2.0.0 every player
  also had a second primary-currency wallet, credited with its own starting amount when they first
  joined. The commands and placeholders that name the currency — `/money coins`, `/bank coins`,
  `/pay <player> <amount> coins`, `/deposit <amount> coins`, `/withdraw <amount> coins`,
  `/eco give|take|set|check <player> … coins`, `/note <amount> coins`, `%ultieconomy_coins_*%` and the
  `coins` leaderboard — used that second wallet, while Vault, `/money`, `/pay` and `/bank` used the
  account wallet. All of them now use the account wallet, and a player joining for the first time is
  given `initial-cash` once. The primary currency's starting cash, bank switch (for deposits and
  withdrawals alike), minimum deposit and maximum bank balance are read from `config/config.yml`; the primary entry's `initial-cash`,
  `bank-enabled`, `min-deposit` and `max-bank-balance` in `config/currencies.yml` are no longer read
  (its display name and symbol also come from `config/config.yml`'s `currency-name` and
  `currency-symbol`, not that entry's `display-name` and `symbol`). Every other currency keeps its own wallet.

- **Upgrade consequence — the second wallet is merged where possible** (UltiKits/UltiEconomy#25). On the first
  start after upgrading, before anything can read or move a balance, the module attempts to add each
  player's second primary-currency wallet to their account wallet — its cash to their cash, its bank
  balance to their bank balance — and removes each successfully merged second wallet. If the sum cannot
  be stored exactly, nothing is moved for that player: a warning is logged and the second wallet is
  kept for an operator to settle. The module still starts, and primary-currency commands and Vault
  use the account wallet, not the unmerged second wallet. The server log gets one line per merged
  player with the amounts and the new balances, and one total line including the unmerged count.
  A later start can still find unmerged wallets; it finds nothing to merge only if none remain. Nobody's
  balance goes down: an amount below zero in a second wallet (which no command of this module can
  produce) is not taken from the account, and is logged. A merged bank balance may end above
  `bank.max-balance`; deposits and interest then stop at the cap as before. **Known trade-off:** the
  starting amount 2.0.0 credited a second time stays in circulation — on a 103-player test server,
  103,588.95 was merged, 101,000 of it untouched duplicated starting amounts. If storage fails during
  the merge, the module does not start (so no balance changes); fix storage and restart, and the merge
  resumes without adding anything twice. Stopping the server at any point during the merge is safe on
  SQLite and MySQL; on JSON storage it is safe too, except that a stop while a player's file is being
  rewritten can leave that one file unreadable, which the JSON storage risks at every save. **Servers that
  share one database** can be started together: one of them runs the merge — it takes a claim, a row
  in a new table `economy_wallet_merge_claim` that it removes when the merge is done — and the others
  wait for it, logging every 10 seconds that they are waiting, then start without merging anything
  again. If the server running the merge stops in the middle, the next one takes the claim over
  after 30 seconds and finishes the merge without adding anything twice. Stop every server still
  running 2.0.0 before starting the first upgraded one, and never run 2.0.0 against that database
  again — a 2.0.0 server gives each joining player a new second wallet, which the next start would
  merge as more money, and it takes no part in the claim. JSON storage cannot be shared by two
  servers at all (each keeps its own copy of the records). While a player's merge is in progress,
  their second-wallet rows carry a `currency_id` starting with `~merging-into-account.marker:`, which
  no currency can have (a `.` in a `currencies.yml` key nests the key).

- When `config/currencies.yml` gives the primary currency an `initial-cash`, `bank-enabled`,
  `min-deposit` or `max-bank-balance` different from `config/config.yml`'s `initial-cash`,
  `bank.enabled`, `bank.min-deposit` or `bank.max-balance`, a WARNING at startup names both files,
  both keys and both values, and says that the `config.yml` value applies (UltiKits/UltiEconomy#25).

#### Removed

- `leaderboard.display-count` is removed from `config.yml`. Nothing ever read it: no command or
  placeholder shows a fixed number of leaderboard entries, and each top-N placeholder
  (`%ultieconomy_top_name_<N>%`, `%ultieconomy_top_balance_<N>%`) names its own N. A `config.yml` that
  still holds it gets one warning at start-up saying it no longer has any effect and can be deleted;
  the file is not changed (UltiKits/UltiEconomy#36).

- The wealth tax's settings `tax.wealth-tax.enabled`, `tax.wealth-tax.interval` and
  `tax.wealth-tax.exempt-permission` are removed. The wealth tax never collected anything: nothing
  scheduled it, nothing took money, and no setting defined its brackets. A `config.yml` that still holds
  one of them gets one warning per key at start-up saying it no longer has any effect and can be
  deleted; the file is not changed. (Since 5.0.0 there is a new
  wealth tax with its own top-level `wealth-tax` settings.)

#### Fixed

- A balance change that gives up because another server kept changing the row now replies "The balance
  is being changed on another server right now; please try again." (`/pay`, `/deposit`, `/withdraw`,
  `/note` and redeeming a note, which is kept, `/eco give`/`take`/`set`, `/eco treasury withdraw`, and Vault as `FAILURE`) instead of
  "insufficient funds". A transfer whose credit throws a storage error after the sender was debited now
  refunds the sender, like a refused credit; if the refund cannot be written either, one error line names
  both players, the amount and the currency so an operator can restore it. A storage error while adding a
  completed transfer's tax to the treasury is logged instead of reported as a failed transfer. Known
  limitation: a server stopping between a transfer's debit and its credit can lose that amount
  (UltiKits/UltiEconomy#44; the current version makes both in one storage transaction). MariaDB is untested for these conditional writes (UltiKits/UltiEconomy#41).

- Servers that share one database no longer overwrite each other's balance changes. Every cash, bank
  and treasury change — `/pay`, `/deposit`, `/withdraw`, `/eco give`/`take`/`set`, Vault, money notes,
  interest, the transfer tax and `/eco treasury withdraw` — now applies only if the balance is still the
  value this server read; otherwise it reads again and decides again, up to three times, and then fails
  the way a failed write already did (the change is reported as not made and logged; a transfer whose
  receiver cannot be credited refunds the sender). Two servers making the first tax deposit of a
  currency now create one treasury row. Before, the second server's write replaced the first server's
  change, creating or destroying money (UltiKits/UltiEconomy#41).

- A money note whose currency has been removed from `config/currencies.yml` is now refused by design,
  by `/note redeem` and by right-clicking it: nothing is credited, the player keeps the note and is told
  the currency no longer exists, and the console logs one warning naming the player, the value and the
  currency. Adding the currency back makes such notes redeemable again. Before, a player who still had a
  wallet for that currency redeemed the note into it — the note was consumed and the money went into a
  wallet no command shows (UltiKits/UltiEconomy#37).

- A balance or treasury change whose stored row another writer removed after it was read is now a
  failure on every storage type, as a failed write already was: the change is logged as failed (`... The
  stored row no longer exists ...`) and reported as not made — a `/pay` whose sender row is gone credits
  nobody, one whose receiver row is gone writes the sender's money back, and `/eco treasury withdraw`
  says the withdrawal failed. A transfer tax whose treasury row is gone is stored in a new treasury row
  instead of being lost. Before, these writes wrote nothing and counted as made (UltiKits/UltiEconomy#42).

- The one-time wallet merge on servers that share one database can no longer add a player's second
  wallet twice or undo a later change to their account when the server merging stalls for longer than
  the 30-second takeover and then resumes while the server that took over is merging: every account
  and second-wallet write now applies only if the row still holds what the merge read, and otherwise
  the merge reads again and decides again; an account the merge creates gets an id derived from
  the player's UUID, which the database admits once per player, so it cannot be created twice
  (UltiKits/UltiEconomy#39).

- `bank.max-balance` in `config.yml`, and each non-primary currency's `max-bank-balance` in
  `currencies.yml`, must now be `-1` (no cap) or above 0. Any other value (`0`, another negative, `.inf`)
  is not used: there is no cap (`-1`), and a warning names the key, the value as written and the
  default — for `config.yml` at start-up and after every reload, for `currencies.yml` at start-up.
  Before, `0` and every negative silently meant "no cap" too, although the setting documented only
  `-1`, so writing `0` to mean "no bank deposits" gave an unlimited bank (UltiKits/UltiEconomy#35).

- An interest payment whose bank balance row another writer removed after the payment read it is now
  reported as not credited on every storage type: the failure is logged (`Interest payment: failed to
  write a bank balance, it was not credited: The stored balance row no longer exists ...`), the
  balance is not changed and the player is not told they were paid. Before, only the JSON backend
  reported it; on SQLite and MySQL the payment counted as made (UltiKits/UltiEconomy#40).

- `tax.transaction-tax.rate` outside 0 to 1 is no longer used: the default 0.05 applies, with a warning
  naming the key, the value as written and the default, at start-up and after every reload. A negative
  rate credited the recipient more than the payer paid, and a rate above 1 credited a negative amount.

- The primary currency's name and symbol now come from `config.yml` (`currency-name`, `currency-symbol`)
  everywhere: Vault, `/eco treasury` and every other place that shows them. The primary entry of
  `currencies.yml` follows it; a different `display-name` or `symbol` written there is reported at
  start-up. While `currency-name` is still the shipped `Coins`, it is written in the server's language
  (`金币` under `language: zh`). Previously the two files were read by different paths and a rename in
  one showed up in only half of the output (UltiKits/UltiEconomy#32).

- `interest.rate` must now be from 0 to 1 and `interest.max-interest` must be -1 or at least 0.
  Both `0` and `-1` mean no per-payment cap; only a positive value caps the payment. To stop paying
  interest, set `interest.enabled: false` and run `/ul reload UltiTools-Economy`.
  A value outside its range is not used: the default (`0.03`, `10000`) is, with a warning naming the
  key, the value as written and the default, at start-up and after every reload. Previously any value
  was used, so a typo such as `rate: 3` paid 300% per payment (UltiKits/UltiEconomy#29).

- (At that time; current UltiTools versions uninstall at the next restart.) Unloading this module (`/upm uninstall UltiTools-Economy`) now also unregisters its PlaceholderAPI
  expansion; `%ultieconomy_...%` placeholders used to keep answering from the unloaded module until a
  restart (UltiKits/UltiEconomy#23).

- A server without PlaceholderAPI no longer logs a class-load error for this module's placeholder
  expansion at every start: the expansion is loaded only after the module has checked that
  PlaceholderAPI is installed (UltiKits/UltiEconomy#20).

- `tax.transaction-tax.exempt-permission` now works: a player holding it (`ultieconomy.tax.exempt` by
  default) pays no transaction tax on `/pay`; it used to be declared but never checked
  (UltiKits/UltiEconomy#26).

- `/pay` now tells both players the amount the receiver was actually credited, after transaction tax
  (for example `$95.00` for `/pay <player> 100` at the shipped 5% rate); it used to quote the amount
  sent (UltiKits/UltiEconomy#18).

- `/deposit`, `/withdraw` and `/pay` with a currency name now refuse a currency that does not exist,
  saying so (`Currency not found`), before any balance is touched; they used to answer with the
  generic insufficient-balance line (UltiKits/UltiEconomy#13).

- `language: en` now applies to the command messages that showed their Chinese source text in every
  language because their keys were missing from both language files: the `/money` and `/bank`
  balance lines, the `/pay`, `/deposit` and `/withdraw` success lines, the `/eco give`, `take`, `set`
  and `check` lines, the primary-currency interest notification, and the `/bank`, `/deposit`,
  `/withdraw`, `/pay` and `/money` help and command descriptions, and the `/eco` and `/note` command
  descriptions (UltiKits/UltiEconomy#14).
  `language: zh` now also applies to text that was fixed English: the six help headers
  (`=== UltiEconomy Bank ===` and the rest), a money note's name and lore (`[Money Note] …`,
  `Currency:`, `Value:`, `Created by:`), the two startup warnings about `interest.enabled` and
  `tax.enabled`, three console errors (a failed account, balance or interest write), and the messages
  the Vault bridge returns when a withdrawal or deposit fails, which shop plugins show to the player.
  English wording is unchanged, except that `/pay` to yourself now answers `You cannot pay yourself`
  instead of `Invalid amount`. A money note made before this change keeps the name it was made with; notes
  are recognised by their stored data, not their name, so old and new notes both redeem.

- The wealth leaderboard is now refreshed: once as soon as the module loads, then every
  `leaderboard.update-interval` seconds — the value in your file; 1.0.0 and 2.0.0 shipped `60` but
  nothing read it, and `60` is only what a file without the key gets. `/ul reload` applies a change.
  A value below 1 or above 107374182 refuses the whole economy module at load, the Vault provider
  included, until it is fixed; at reload it is ignored with a WARNING.
  Previously nothing refreshed it, so `%ultieconomy_rank%` and `%ultieconomy_<currency>_rank%` always
  returned `-`, `%ultieconomy_top_name_<N>%` always `-` and `%ultieconomy_top_balance_<N>%` always
  `0.00`, whatever the players' balances (UltiKits/UltiEconomy#15).

- (At that time; current UltiTools versions uninstall at the next restart.) `/upm uninstall UltiTools-Economy` now runs the framework's own command and listener cleanup,
  right after this module's own cleanup work (removing its Vault economy provider from Bukkit's
  services manager, unchanged): after it, the module's commands are really removed and its listeners
  stop firing; previously both stayed active until the server restarted (UltiKits/UltiEconomy#22).
  Reload is unaffected: this module never replaced the framework's reload method.

### v2.0.0 (2026-03-04)

- New: multiple currencies, defined in `currencies.yml`. Each has its own wallet; commands accept a currency id at the end, and placeholders can show a single currency.
- New: money notes. `/note <amount>` turns cash into an item you can hand to someone else; redeem it with a right click or `/note redeem`.
- New: transfer tax and treasury. The tax on `/pay` goes to the treasury, which admins view and withdraw from with `/eco treasury`.
- Requires UltiTools 6.2.1 or later.

### v1.0.0 (2026-02-15)

Initial release.

- Added: Full Vault economy provider implementation (UUID-based)
- Added: Dual wallet system (cash + bank balance)
- Added: Player-to-player transfers (`/pay`) with instant delivery
- Added: Bank deposit and withdrawal (`/deposit`, `/withdraw`) with configurable limits
- Added: Automatic bank interest system with configurable rate and cap
- Added: Wealth leaderboard ranked by total assets, with cached periodic refresh
- Added: Admin commands (`/eco give/take/set/check`) supporting console and offline players
- Added: PlaceholderAPI integration with 7 placeholder types (balance, rank, leaderboard)
- Added: Automatic account creation with starting cash on first player join
- Added: Chinese and English language support
