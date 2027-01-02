<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# UltiLogin - Login Authentication System {#ultilogin-login-authentication-system}

Use UltiLogin to require a server password before players can play. This guide covers registration, sign-in and account recovery. Commands are the default. The screenshots show the optional [sign-in dialog](#log-in-and-register-with-a-dialog).

::: danger A running server can still be unprotected
**If UltiLogin fails to load, none of its login restrictions apply.** Restrict access during installation, restarts and database changes. [Check new and returning accounts](#always-check-after-installing) before opening the server. If a returning player gets a registration prompt, stop and [check storage](/en/guide/essentials/database#store-unusable). Do not register again.
:::

<div class="module-gallery">

![Two empty password fields and a password visibility warning](/images/modules/gallery/ultilogin-1-register-en.webp "New players enter their password twice to create an account.")

![A time limit above the empty login field](/images/modules/gallery/ultilogin-2-login-en.webp "This server allows 180 seconds to sign in. The default is 60 seconds.")

![A red warning above the password field shows four attempts left](/images/modules/gallery/ultilogin-3-attempts-en.webp "After one incorrect password, the panel shows four attempts remaining.")

</div>

Requires UltiTools-API 7.15.0 or later. To upgrade, stop the server, back up settings and data, remove the old UltiTools and UltiLogin JARs, install the new ones, then start the server. UltiTools 7.x cannot load UltiLogin builds for 6.x.

::: warning Upgrading from an older version?
Read [Upgrading](#upgrading-from-an-older-version) first. Stop the server and make a backup before you upgrade.
:::

## Feature Overview {#feature-overview}

A server password is separate from Minecraft account verification. In online mode, the server verifies the player's Minecraft account first, then UltiLogin checks whether the player is signed in on this server. In offline mode, the server skips Minecraft account verification and only UltiLogin checks the player's local sign-in status. Keep online mode enabled if you use it. If you use a proxy, check [duplicate names and address forwarding](#what-happens-when-the-same-name-connects-again).

<ManualDiagram kind="choice" title="What happens on join with the default settings?" :items="[
  ['New player', 'Register and start playing'],
  ['Valid session', 'Sign in automatically'],
  ['Returning player without a session', 'Enter the password within 60 seconds'],
  ['Five failures for one account at one address', 'That pair is locked for 15 minutes']
]" />

**Ways to sign in**

- [Commands](#command-mode-login-default) are the default. New players use `/register` and returning players use `/login`.
- The [login dialog](#log-in-and-register-with-a-dialog) lets players type their password into a form (off by default).
- The [numeric keypad](#gui-numeric-keypad-mode-optional) lets players click digits to register or sign in (off by default).
- [Web sign-in](#web-panel-sign-in-and-the-first-game-password) lets players link a website account with `/panel` and approve future logins in a browser (off by default).

**Account security**

- [Sessions](#what-does-session-persistence-mean) let players reconnect from the same address without typing their password again.
- [Duplicate name protection](#what-happens-when-the-same-name-connects-again) stops someone at another address from displacing a signed-in player.
- [Lockouts](#failed-login-protection-and-upgrade-values) limit repeated guesses, and you can [cap registrations per address](#registration-limit) (the cap is off by default).
- [Registration pauses](#why-does-it-say-that-registering-is-not-possible-right-now) to prevent duplicate registrations if a previously populated account store comes back empty.
- [Log masking](#logs-sessions-and-other-notes) replaces sensitive command arguments with asterisks to help keep passwords and codes private.

**Pre-login protection**

- [Pre-login protection](#before-login) limits movement and item use and prevents damage while players sign in.
- A [login spawn point](#configuring-a-login-spawn-point) gives players a waiting area and returns them to their original location after login (off by default).

**Recovery and administration**

- Players can [change their password](#changing-your-password) or [link an email address](#binding-an-email) in advance to [recover access with a code](#password-recovery). The [mail service](#email-configuration) is off by default.
- You can [reward players](#email-configuration) the first time they link an email address (off by default).
- [Admin commands](#admin-operations) let staff look up accounts, reset passwords, force a login, clear a linked email address or delete an account.
- [Custom messages](#custom-messages) let you tailor instructions to each language or use the same wording for everyone.

## Installation {#installation}

### Method 1: Via UPM (Recommended) {#method-1-via-upm-recommended}

As an operator, run `/upm install UltiLogin` in game. Check `/upm pending` for the request, then restart the server. Omit the leading slash in the console.

### Method 2: Manual Installation {#method-2-manual-installation}

Stop the server. Download `UltiLogin-5.1.1.jar` from the [UltiLogin release](https://github.com/UltiKits/UltiLogin/releases/tag/v5.1.1), put it in `plugins/UltiTools/plugins/` and start the server.

### Always check after installing {#always-check-after-installing}

1. Look for `UltiLogin has been enabled!` in the console (`UltiLogin 已启用！` in Chinese).
2. Run `/ul list`. For the manual installation above, look for `UltiLogin 5.1.1`.
3. Test with a new non-operator account as described below. On an existing server, also verify that a returning player can use their original password. If the module did not load, fix the console errors and repeat these checks.

![The list includes UltiLogin 5.1.1](/images/modules/ultimodules-loaded-en.webp "Look for UltiLogin and its version in /ul list.")

## Quick Start {#quick-start}

1. At the registration prompt, type `/register <password> <confirm>` in chat. Replace both arguments with the same password, without angle brackets. Use 6 to 32 characters by default. Choose a password unique to this server and stop screen sharing before typing.
2. Look for “Registration successful! Welcome to the server!” You can now play. Leave and rejoin. Registration alone does not start a remembered session.
3. At the login prompt, enter `/login <password>`. After “Login successful! Welcome back!”, reconnect again. By default, the same account at the same address can [sign in automatically](#what-does-session-persistence-mean) for 30 minutes from sign-in.

![Chat confirms a successful login](/images/modules/ultilogin-success-en.webp "You can start playing when you see this message.")

Give players the [permissions](#permissions) they need to [change a password](#changing-your-password) or [recover access](#password-recovery).

## Usage Tutorials {#usage-tutorials}

### Command Mode Login (Default) {#command-mode-login-default}

Follow [Quick Start](#quick-start) to register and log in. The short commands are `/reg` and `/l`.

Do not start a password with a double quote `"`. A leading double quote opens a quoted text and is not part of the password, and without a closing quote the command is refused. If an old password starts with a double quote and no longer works, an admin can run `/logadmin reset <player>`.

### Log in and register with a dialog {#log-in-and-register-with-a-dialog}

In `plugins/UltiTools/pluginConfig/UltiLogin/config/login.yml`, set the top-level `dialog-enabled` to `true`, leave `gui-mode.enabled: false` and run `/ul reload UltiLogin`. The keypad takes priority if both are enabled. Keep `login` and `register` in `allowed-commands`.

Players who load the [server resource pack](/en/guide/essentials/module#dialog-panel) see the panel shown at the top of this page. Without it, a plain dialog offers the same actions.

**The client cannot mask the password as you type.** Avoid screen sharing and turn off server DEBUG logging to keep passwords out of logs. If the login window covers the resource pack prompt when you join, log in first and answer the prompt afterwards. If the pack is already loading, wait until it finishes before typing because the form may refresh.

Esc and **Leave** bring the form back. **Use commands** discards your input and lists available commands in chat. The form stays closed until you reconnect or your credentials change. Login restrictions and the timeout still apply.

### GUI Numeric Keypad Mode (Optional) {#gui-numeric-keypad-mode-optional}

When enabled, the keypad appears on join unless the account was created on the web and still has no game password.

**How to enable:** Set `gui-mode.enabled: true` in `config/login.yml`, then run `/ul reload UltiLogin`.

**Choose the mode before you open the server if you can.** The keypad only takes a fixed number of digits. A password registered in command mode that has letters or another length cannot be entered on it. These players click Exit on the keypad, then type `/login <password>`. The chat prompt shown with the keypad, the Exit button and the reply to a wrong try all tell them so.

Keep `login` in `allowed-commands`. Without it, players cannot run `/login` before logging in, the built-in texts no longer mention the command, and the keypad opens again after Exit. Keeping only `l` is not enough.

Registering on the keypad needs a password of the full length too (from 4.0.3 on). Existing accounts log in whatever the length of their password. Ask players whose keypad password is shorter than that to set a new one with `/changepassword` (permission `ultilogin.changepassword`), or set it for them with `/logadmin reset <player> <password>`.

If you want every player to be able to log in on the keypad, switch in this order:

1. Switch to keypad mode and reload.
2. Then reset the affected players one by one: `/logadmin reset <player>` creates a number with the right number of digits, which you pass on to the player.

Do not swap the steps: a reset checks and creates passwords for the mode that is active at that moment.

![A numeric keypad of lapis lazuli and an ender pearl](/images/modules/ultilogin-keypad-en.webp "The pearl is zero. The bucket on the bottom row clears the entry.")

**Interface layout:**
- The centered keypad uses stacks of lapis lazuli for digits 1 to 9 and an ender pearl for 0.
- From left to right, the bottom row has Exit (barrier), Clear (bucket), masked progress (paper) and Confirm (emerald). After exiting you still need to log in, for example with `/login <password>`.

**Registration flow:**
1. The GUI opens with the title "Set Password"
2. Click number buttons to enter your password (default 4 digits)
3. After entering all digits, the title changes to "Confirm Password"
4. Enter the same password again. Pressing Confirm with an empty keypad reminds you to repeat the password and keeps your first entry. A different password takes you back to the first step.
5. If passwords match, registration is complete

**Login flow:**
1. The GUI opens with the title "Enter Password"
2. Click number buttons to enter your password
3. After entering all digits, it auto-submits for verification. For a shorter numeric password from an older account, press Confirm after typing it. Clear cancels a pending submission. Even if you enter the same digits again, the timer starts over.

Closing the login keypad with Esc makes it open again. After a click on Exit it stays closed until the player joins again or their password is reset. The player is still not logged in, the login countdown keeps running, and the player is kicked when it ends.

### Web sign-in and the first game password {#web-panel-sign-in-and-the-first-game-password}

#### Enable web sign-in as the server owner

1. Run `ulticloud login` in the server console and follow the prompts to sign the server in.
2. Open `plugins/UltiTools/pluginConfig/UltiLogin/config/login.yml`. Set `enabled` under `ulticloud` to `true` and keep `panel` in `allowed-commands`.
3. Run `/ul reload UltiLogin`, then try `/panel` as a regular player. Look for a green link in chat. If the server is signed out of UltiCloud, the connection fails or the credentials are rejected, no link appears. Check the messages in game and in the console.

![Chat shows Generating panel link followed by a green link to open the panel](/images/modules/ultilogin-link-en.webp "Click the green text to open the page. The private URL is cropped out.")

#### Link an account and sign in as a player

Run `/panel` in game and click the link in chat. It lasts 10 minutes. Opening it alone does not sign you in. **Keep the link private. Only approve a login if you just ran `/panel` yourself and recognize both the server and character.** Otherwise, choose “Not me” or “Cancel”. If neither button appears, close the page to keep someone else from playing as you.

When you link a character for the first time, you’ll see “Replace and bind” if your website account is already linked to another character on this server. **Confirming unlinks the previous character from your website account.** Choose “Cancel” to keep the existing link.

**You already play here and want to link your character.** Sign in with `/login` first, then run `/panel`. If you open the page too early, it asks you to log in to the game first. Get a new link after signing in.

- If you need a website account, open the link while signed out of the website. Choose “Yes, continue”, check the website username, enter a new website password twice and select “Create account”. The site links the new account to your character. Look for “The web panel sign-in is complete.” in chat. **Your existing game account and password stay the same.**
- If you have a website account, choose “Have an account? Sign in and bind”. Sign in, check the character name and choose “Confirm and bind”. If you are already signed in on the website, go straight to confirmation.

![The website form shows a username, two password fields and an optional email field](/images/modules/ultilogin-web-en.webp "This form sets your website password. Pick one that differs from your game password.")

**Your character is already linked.** Next time you join, you can go straight to `/panel`. Enter the linked website account’s password when prompted, or choose “Yes, log me in” on a device that remembers the account. You can play when chat says “You have been logged in via UltiCloud.”

**You do not have a game account on this server yet.** Run `/panel` and open the link. Create a website account or choose “Have an account? Sign in and bind” to use an existing one. If you’re already signed in, check the character name and confirm the link. Once you link your character, the server creates a local account without a game password and signs you in.

Follow the prompt to set your first game password with `/setpassword <new> <confirm>`, for example `/setpassword MyPass123 MyPass123`. This gives you a backup when UltiCloud is unreachable. Choose a different password from your website password. If you already have a game password, use [`/changepassword`](#changing-your-password).

Until you set a game password, `/login` refuses access without counting a wrong attempt, and the numeric keypad stays closed.

#### Expired links and sign-in problems

- Leaving the server, cancelling or declining on the website ends the link. Run `/panel` again for a new one.
- A web registration completed after the link ends still creates the account but signs nobody in. Run `/panel` again.
- An active link pauses the login countdown for up to 10 minutes. [Pre-login protection](#before-login) stays in effect. When the link ends, the countdown resumes with the time left.
- If the owner sets a [registration limit per address](#registration-limit), the server checks it before issuing a registration link.

![Chat reports that UltiCloud integration is disabled](/images/modules/ultilogin-panel-en.webp "With the default settings, /panel does not issue a sign-in link.")

Messages players may see:

| Message | What to do |
|---------|------------|
| `Too many panel links were requested just now. Wait a minute, then run /panel again.` | Wait a minute and try again |
| `The web panel cannot sign you in from here. If your account has a game password, log in with /login first, then run /panel again.` | This server cannot create a sign-in link for this player; log in with `/login` first |
| `You cancelled the web panel sign-in. Run /panel again for a new link.` | Run `/panel` again |
| `You are not logged in: updating your game account reported an error. Run /panel again to log in.` | Run `/panel` again; if it keeps happening, the owner has to fix the database error shown in the console first |

### Changing Your Password {#changing-your-password}

1. Give the player `ultilogin.changepassword`.
2. Once signed in, enter `/changepassword <old_password> <new_password> <confirm_new_password>` or use the alias `/cpw`. Follow the current password rules and enter the new password twice.
3. After the success message, use `/login <new_password>` immediately. Old sessions are no longer valid. A wrong password counts as a failed attempt.

![One failed attempt after a password change leaves four tries before a successful login](/images/modules/ultilogin-change-en.webp "Sign in with the new password right away. Avoid testing the old one.")

### Binding an Email {#binding-an-email}

Ask the owner to [enable email](#email-binding-not-available) and grant you `ultilogin.email`. Enter `/regs` for help.

![Chat shows the two forms of /regs](/images/modules/ultilogin-mail-en.webp "Use the address first, then the code from the email.")

After logging in, you can bind an email for password recovery. **Once bound, players cannot change or remove the address themselves, so make sure it is the right one first.** If it is wrong or no longer works, an admin can [clear the bound address](#admin-operations).

1. Type `/regs your@email.com`
2. Wait until the game says that the code has been sent, then check your inbox
3. Type `/regs 123456` (replace with your actual code)
4. See the success confirmation

Notes:
- You must be logged in to bind an email
- Temporary email domains are blocked
- Each email can only be bound to 1 account by default
- There is a 60-second cooldown between code requests, also when the email could not be sent; in that case a code from an earlier email still works while it is valid
- A code is valid for 300 seconds and allows 3 tries
- After `Your last verification email is still being sent. Wait for its result, then try again.`, wait for the result first; the same goes for password recovery
- After `Your email address was not bound because your account record could not be updated. Please contact an administrator.`, no email is bound and no reward is paid; look for the error in the console

### Password Recovery {#password-recovery}

Players need a **previously linked address** and `ultilogin.recover`. Keep `recover` in `allowed-commands`.

1. Before signing in, run `/recover`. Wait for the sent message and check your inbox. By default the code lasts five minutes, allows three attempts and has a 60-second resend delay.
2. Enter `/recover <code> <new_password> <confirm_password>`. Follow the password rules for the current mode.
3. Success signs you in for this connection. Use the new password next time.

If you have no linked email or cannot receive messages, ask an administrator to verify your identity through a trusted channel before [resetting the password](#admin-operations). Do not share your code.

![An error says email is disabled](/images/modules/ultilogin-recover-en.webp "Ask the owner to configure email before trying again.")

### Admin Operations {#admin-operations}

**Verify the player’s identity outside the game before resetting a password, forcing a login, unlinking an address or deleting an account.** Account deletion is permanent. Keep new passwords out of streams, shared screens and console logs.

![Admin help lists five account management actions](/images/modules/ultilogin-manage-en.webp "Run /logadmin in game to see the commands.")

**Reset a player's password (specify password):**
```
/logadmin reset Steve <new-password>
```

**Reset a player's password (random):**
```
/logadmin reset Steve
```
The system generates a random password and displays it to the admin. Run resets in game: passwords in the command are masked with asterisks in the log, but a reset from the server console still shows the new password in its reply, which stays in the log.

In keypad mode the password you give must be a number with the configured number of digits.

**Force-login an online player (full name required):**
```
/logadmin forcelogin Steve
```

**Delete a player's account (permanent, also removes the email; the player can register again):**
```
/logadmin unregister Steve
```

**Clear a player's bound email address (account and password stay):**
```
/logadmin unbindemail Steve
```
This works for online and offline players and from the console. Codes sent to the old address stop working. The player can bind a new address with `/regs`, but gets no second binding reward. The console records who cleared whose address.

**View player account info:**
```
/logadmin info Steve
```
Displays player name, UUID, register IP, last IP, login count, email binding status, register time, and last login time.

## Before login {#before-login}

These restrictions end when a new player registers or a returning player signs in. Players have 60 seconds by default before the server disconnects them. Changing or resetting a password also makes an online player sign in again.

| Action | What can players do before signing in? |
|---|---|
| Movement and vision | Players can look around and fall, but cannot walk around or jump onto higher blocks. Blindness is on by default and ends at login. |
| Chat and commands | Players cannot send chat messages. By default only `/login`, `/l`, `/register`, `/reg`, `/panel`, `/regs` and `/recover` are allowed. Each command still needs its usual [permissions](#permissions) and setup. |
| Blocks and items | Players cannot break or place blocks, use items, manipulate armor stands, swap hands or change equipment. |
| Inventory and containers | Players can press E to see their inventory, but cannot click or drag items, craft from the recipe book or open chests or other containers. Buttons on the active login or registration keypad still work. |
| Drops and pickups | Players cannot drop items, pick up items such as arrows and tridents, or collect experience orbs. |
| Combat and damage | Players cannot attack other players or mobs or knock down paintings or item frames. **Players take no damage** and items they hold or wear lose no durability. |
| Riding | Players cannot board boats or minecarts or ride mobs. Anyone who joins in a vehicle gets dismounted. |
| Books and signs | Using a book and quill in the air still opens the editor, but changes are discarded. Players cannot open the sign editor or change a sign’s text. |
| Spectating and game settings | Spectators cannot teleport to entities or see through their eyes. Players cannot switch their own game mode or change game rules. |
| [Administrators in creative mode](#why-is-an-administrator-in-survival-mode-when-joining) | They temporarily switch to survival mode and return to creative mode after login. |

![Chat asks the player to use /login after a blocked command](/images/modules/ultilogin-protect-en.webp "Running /help brings up the login prompt. Blindness is off in this example.")

To allow or remove commands, edit `allowed-commands` in the [main login configuration](#main-login-configuration). Leave out the `/`. Names are case-insensitive. To turn off blindness, set `blind-effect: false`. Run `/ul reload UltiLogin` after editing.

`allowed-commands: []` or `~` does not block every command: it warns and uses the shipped nonempty list at runtime, leaving the file as written. Edit individual entries to add or remove allowed commands.

Player-type NPCs (non-player characters) marked with `NPC`, such as those created by Citizens, are exempt.

### Administrators in creative mode {#why-is-an-administrator-in-survival-mode-when-joining}

From 4.0.3 on, an administrator in creative mode is in survival mode until they have logged in, and then back in creative mode; one who was flying keeps hovering meanwhile. Leaving without logging in or a server restart does not change that. With an automatic session login they stay in creative mode all the time. An administrator here is a player who is an operator or has the permission `minecraft.commandblock`.

To leave an administrator in survival mode, run `/gamemode survival` after they have logged in.

### Configuring a Login Spawn Point {#configuring-a-login-spawn-point}

To give players a safe waiting area, edit this section of `config/login.yml`. Choose a world and coordinates with safe footing, then run `/ul reload UltiLogin`.

```yaml
spawn-location:
  enabled: true
  world: world
  x: 0
  y: 100
  z: 0
```

After successful login, the player is automatically teleported back to their original location.

## Account security {#account-security}

### Password-free reconnects {#what-does-session-persistence-mean}

A session lets the server remember a login. By default, the same account can reconnect from the same IP address for 30 minutes without a password. An automatic login also counts as signed in for [linking a website account](#web-panel-sign-in-and-the-first-game-password).

- The time counts from the last password or web login, not from leaving the server.
- Registering with `/register`, recovering a password with `/recover` and an admin's `forcelogin` do not start it; the player still has to log in next time.
- A restart clears all sessions. Changing or resetting a password, or deleting the account, ends that player's session.

If players share a public IP address, or a proxy such as Velocity or BungeeCord does not forward their real addresses, we recommend `session-enabled: false`, followed by `/ul reload UltiLogin`. Ask players to link their own game names early, too.

### Duplicate names and address forwarding {#what-happens-when-the-same-name-connects-again}

- While a player is online and logged in, a connection under the same name from another IP address is refused, and the player stays online. The console names the player and the refused address.
- A new connection from the same IP address takes over from the old one, so a player whose connection dropped can come straight back.
- With `session-enabled: false`, a new connection from the same IP address is refused too. A player whose connection dropped waits about 30 seconds until the old connection has ended.
- Servers in online mode are not affected. When the proxy verifies premium accounts and the backend server has `online-mode=false`, the backend server applies the rules above. Behind a proxy, turn on player address forwarding so that UltiLogin sees each player's own address.

### Registrations per address {#registration-limit}

A new file uses `max-register-per-ip: 0` (unlimited), because players on campus or mobile networks may share a public address. Existing values such as `3` are not rewritten. An explicitly set limit also applies to web registration: once it is reached, `/panel` creates no link for registering.

### When an empty account store pauses registration {#why-does-it-say-that-registering-is-not-possible-right-now}

From 4.0.3 on, the module keeps a file `accounts-exist.txt` in `plugins/UltiTools/pluginConfig/UltiLogin/` to remember that there have been accounts here. If the file is there but the storage has no account at all, registration pauses, so that players do not register a second time while their accounts only cannot be read. The console names the full path of the file. What to do:

- **The storage settings are wrong, it is the wrong database, files are missing, or the database cannot be reached**: go back to the original storage or restore the backup, then restart. **Do not delete the file.**
- **You cleared the accounts on purpose**: delete the file. Players can register at once, without a restart. When `/logadmin unregister` deletes the last account, the file is deleted for you.
- **You copied the whole plugin folder to start a new server**: delete the file too.

Servers that share one database each have their own file: after clearing the accounts, delete it on each of them.

The module cannot tell when the storage was replaced by an older backup that is not empty. A storage that is already empty at the first upgrade to 4.0.3 counts as a new server, and registration does not pause. After changing the storage or restoring a backup, try logging in with an existing account before you open the server.

### Failed-Login Protection and Upgrade Values {#failed-login-protection-and-upgrade-values}

By default, five failures for the same account at one address lock that pair for 15 minutes. If five different accounts fail at the same address within 15 minutes, the whole address is locked too.

Use `security.max-login-attempts` to set the limit and `security.lockout-duration` for the lock duration in seconds. Choose what counts toward the limit with `security.lockout-type`.

| Mode | What gets locked? | When do failures clear? |
|---|---|---|
| `BOTH` (default) | An account at one address after repeated failures, or the whole address when enough distinct accounts fail there. | Success clears the account and address pair only. Each account drops off the address list one lock duration after its last failure. |
| `UUID` | The account, even if the address changes. | A successful login clears that account’s count. |
| `IP` | The address, across all accounts. | The count expires one lock duration after the latest failure. Success does not clear it. |

Until a lock starts, counts for individual accounts and pairs persist until a successful login. Each lock resets its own count on expiry. Success never shortens an existing lock.

Upgrades keep existing modes, including `IP` and lowercase `uuid`; they do not opt you into the new default. To change, explicitly set `security.lockout-type: BOTH` and run `/ul reload UltiLogin`. Case and surrounding spaces are ignored. An unusable value warns and uses BOTH in memory only, leaving the file unchanged. `security.max-login-attempts: 0` disables new failure counts and locks and reports wrong passwords; it is not a command to clear existing locks. A proxy without real-address forwarding makes players share address protection, and these measures do not stop guesses distributed over many addresses.

### Helping a locked-out player {#how-to-unlock-a-locked-out-player}

If a player gets locked out due to too many failed login attempts:
- **Wait for the lockout to expire** - Default is 900 seconds (15 minutes)
- **Admin force-login** - `/logadmin forcelogin <player>` lets the player play but does not remove or shorten existing locks; it does not clear an IP lock
- **Restart the server** - Lockout data is stored in memory and cleared on restart; all sessions are cleared too, so everyone has to log in again

### Password storage and log masking {#logs-sessions-and-other-notes}

UltiLogin stores a SHA-256 hash with a random salt for each password.

In the log, the arguments of the login, register, change-password, set-password, email-binding, recovery and reset commands are masked with asterisks, for example `/login ******`. From UltiTools 7.10.0 on, everything after `/logadmin` is shown as `***`, so the log does not say which subcommand was run. A `logadmin reset` run in the server console still has the new password in its reply, so reset passwords in game. If a start-up warning says the log filter could not be installed, do not assume that passwords are masked.

## Commands {#commands}

### Player Commands {#player-commands}

These commands can only be run by players in the game.

| Command | Aliases | Description | Permission |
|---------|---------|-------------|------------|
| `/login <password>` | `/l` | Log in to your account | None required |
| `/register <password> <confirm>` | `/reg` | Register a new account | None required |
| `/changepassword <old> <new> <confirm>` | `/changepw`, `/cpw` | Change password | `ultilogin.changepassword` |
| `/panel` | - | Get a web sign-in link (enabled integration and signed-in server required) | None required |
| `/setpassword <new> <confirm>` | `/setpw` | Set the first password while logged in with a passwordless account | None required |
| `/regs <email>` | - | Bind an email address | `ultilogin.email` |
| `/regs <code>` | - | Verify email binding | `ultilogin.email` |
| `/recover` | - | Request password recovery code | `ultilogin.recover` |
| `/recover <code> <new_pw> <confirm>` | - | Reset password with code | `ultilogin.recover` |

### Admin Commands {#admin-commands}

| Command | Description |
|---------|-------------|
| `/logadmin reset <player> [password]` | Reset player password (random if omitted) |
| `/logadmin forcelogin <player>` | Force-login an online player |
| `/logadmin unregister <player>` | Delete a player's account |
| `/logadmin unbindemail <player>` | Clear a player's bound email address and keep the account |
| `/logadmin info <player>` | View player account details |

For example: `/logadmin reset Steve abc123`, `/logadmin info Steve`.

Admin command alias: `/loginadmin`. All admin commands require `ultilogin.admin` permission and can be run from both in-game and the console.

- `forcelogin` needs the full name of an online player; the start of a name is not enough.
- `reset`, `info`, `unregister` and `unbindemail` look up the name saved with the account, so the player does not have to be online.
- `unregister` deletes the account for good, together with its bound email address. It cannot be undone.
- In keypad mode, the new password given to `reset` must be a number with the configured number of digits.

## Permissions {#permissions}

These permission nodes have no declared default grant and are operators-only by default; grant them explicitly to players. For the basic features below, grant `ultilogin.changepassword`, `ultilogin.email`, `ultilogin.recover` as needed. For example, with LuckPerms:

```text
/lp group default permission set ultilogin.changepassword true
/lp group default permission set ultilogin.email true
/lp group default permission set ultilogin.recover true
```

| Permission | Description | Default |
|------------|-------------|---------|
| `ultilogin.changepassword` | Allow changing password | OP (grant explicitly to players) |
| `ultilogin.admin` | Admin command access | OP only |
| `ultilogin.email` | Email binding feature | OP (grant explicitly to players) |
| `ultilogin.recover` | Password recovery feature | OP (grant explicitly to players) |

## Configuration {#configuration}

### Main Login Configuration {#main-login-configuration}

File path: `plugins/UltiTools/pluginConfig/UltiLogin/config/login.yml`

:::warning A wrong value is not used
If a text is empty or a number is out of range:

- **On `/ul reload UltiLogin`** the file is refused and the server keeps the old values. The reply lists the wrong keys.
- **At server start** the module loads as usual and players still have to log in. Each wrong key uses its built-in default, and the console names the file, the key, the value you wrote and the value used instead.

The wrong value in your file is not changed. Correct it yourself, then run `/ul reload UltiLogin`. Look at the reply and the console after every change.
:::

The generated file contains Chinese text for the 3 titles and 21 messages, whatever the server language is. The tables below give their English equivalents. Players still see the built-in texts in their own language, so you do not have to translate the file.

Check these three settings first. The login timer uses seconds and the session timer uses minutes. See the tables for the other keys and messages.

```yaml
login-timeout: 60
session-enabled: true
session-timeout: 30
```

#### Configuration reference (defaults for this language) {#configuration-reference-defaults-for-this-language}

| Key | Type | Default | Description / range |
|---|---|---|---|
| `login-timeout` | number | `60` | Login timeout in seconds; players who have not logged in by then are kicked; Range: 10-600 |
| `session-enabled` | boolean | `true` | Enable sessions (the same IP does not need to log in again for a short time) |
| `session-timeout` | number | `30` | Session expiry in minutes; Range: 1-1440 |
| `max-register-per-ip` | number | `0` | Maximum accounts that can be registered from one IP (0 = unlimited, the default). Many players can share one public IP (carrier-grade NAT, common in mainland China and on mobile and campus networks), so a limit above 0 can stop legitimate players from registering. When set, it also applies to accounts created on the web through /panel; Range: 0-100 |
| `dialog-enabled` | boolean | `false` | Show a login or registration dialog when the keypad is off |

**Keypad and password length**

| Key | Type | Default | Description / range |
|---|---|---|---|
| `gui-mode.enabled` | boolean | `false` | Enable the GUI login mode (number-pad interface) |
| `gui-mode.password-length` | number | `4` | Password length in GUI mode (4-6 recommended; each digit is 0-9); Range: 1-9 |
| `gui-mode.title-login` | text | `"&6Enter Password"` | Title of the GUI login screen |
| `gui-mode.title-register` | text | `"&6Set Password"` | Title of the GUI register screen |
| `gui-mode.title-confirm` | text | `"&6Confirm Password"` | Title of the GUI confirm-password screen |
| `password.min-length` | number | `6` | Minimum password length in command mode; keep it no higher than `max-length`, or no password is accepted and nobody can register; the console warns at start and on every reload; Range: 4-32 |
| `password.max-length` | number | `32` | Maximum password length in command mode; Range: 6-128 |

**Failures and lockouts**

| Key | Type | Default | Description / range |
|---|---|---|---|
| `security.max-login-attempts` | number | `5` | Maximum failed login attempts (0 = unlimited); Range: 0-20 |
| `security.lockout-duration` | number | `900` | Lockout duration after too many failed logins, in seconds; Range: 60-86400 |
| `security.lockout-type` | text | `BOTH` | Limit attempts by address (`IP`), account (`UUID`) or both (`BOTH`). See [how lockouts work](#failed-login-protection-and-upgrade-values). |

**Location, commands and effects before login**

| Key | Type | Default | Description / range |
|---|---|---|---|
| `spawn-location.enabled` | boolean | `false` | Teleport players who are not logged in to a fixed location |
| `spawn-location.world` | text | `world` | World of the spawn location; a wrong name gives no warning and nobody is teleported |
| `spawn-location.x` | number | `0` | Spawn location X |
| `spawn-location.y` | number | `64` | Spawn location Y; Range: -64 to 320 |
| `spawn-location.z` | number | `0` | Spawn location Z |
| `allowed-commands` | list | `[login, l, register, reg, panel, regs, recover]` | Commands players may run before logging in; letter case does not matter, leave out the `/` |
| `blind-effect` | boolean | `true` | Give players who are not logged in the blindness effect |
| `ulticloud.enabled` | boolean | `false` | Enable UltiCloud integration for web panel login |

**Registration and sign-in messages**

| Key | Type | Default | Description / range |
|---|---|---|---|
| `messages.register-prompt` | text | `"&ePlease use /register <password> <confirm> to register"` | Register prompt (command mode) |
| `messages.register-prompt-gui` | text | `"&ePlease set your password in the popup"` | Register prompt (GUI mode) |
| `messages.login-prompt` | text | `"&ePlease use /login <password> to login"` | Login prompt (command mode) |
| `messages.login-prompt-gui` | text | `"&ePlease enter your password in the popup"` | Login prompt (GUI mode). While you have not changed it, the built-in prompt players see also says what to do when the keypad cannot enter their password; in your own text, `{LENGTH}` stands for the number of digits |
| `messages.register-success` | text | `"&aRegistration successful! Welcome to the server!"` | Registration succeeded |
| `messages.login-success` | text | `"&aLogin successful! Welcome back!"` | Login succeeded |
| `messages.already-logged` | text | `"&eYou are already logged in!"` | Already logged in |
| `messages.not-registered` | text | `"&cYou are not registered! Please register first."` | Not registered |
| `messages.already-registered` | text | `"&cYou are already registered! Please login."` | Already registered |

**Error messages**

| Key | Type | Default | Description / range |
|---|---|---|---|
| `messages.password-mismatch` | text | `"&cPasswords do not match!"` | Passwords do not match |
| `messages.password-too-short` | text | `"&cPassword too short! At least {MIN} characters required."` | Password too short |
| `messages.password-too-long` | text | `"&cPassword too long! Maximum {MAX} characters allowed."` | Password too long |
| `messages.timeout-kick` | text | `"&cLogin timeout! Please reconnect."` | Kicked after the login timeout |
| `messages.account-locked` | text | `"&cToo many failed login attempts! Please try again in {TIME} seconds."` | Account locked |
| `messages.attempts-remaining` | text | `"&cWrong password! Remaining attempts: {COUNT}"` | Remaining attempts |
| `messages.gui-password-invalid` | text | `"&cPassword must be {LENGTH} digits!"` | GUI password invalid |

**Administrator messages**

| Key | Type | Default | Description / range |
|---|---|---|---|
| `messages.admin.password-reset` | text | `"&aReset password for player {PLAYER} to: {PASSWORD}"` | Administrator reset a password successfully |
| `messages.admin.force-login` | text | `"&aForce logged in player {PLAYER}"` | Administrator forced a login |
| `messages.admin.unregister` | text | `"&aDeleted account for player {PLAYER}"` | Administrator deleted an account |
| `messages.admin.player-not-found` | text | `"&cPlayer {PLAYER} not found"` | Player does not exist |
| `messages.admin.account-not-found` | text | `"&cPlayer {PLAYER} is not registered"` | Account does not exist |

### Email Configuration {#email-configuration}

File path: `plugins/UltiTools/pluginConfig/UltiLogin/config/email.yml`

The email feature uses the mail settings in the UltiTools main configuration, `plugins/UltiTools/config.yml`. Set `email.enable: true` there, fill in `host`, `port`, `username`, `password` and the other keys under `email.smtp` and the sender under `email.from`, then restart the server. Leaving `host` at the example value `smtp.example.com` counts as not configured.

These are the default verification settings.

```yaml
verification:
  code-length: 6
  code-expiry-seconds: 300
  max-attempts: 3
  cooldown-seconds: 60
```

The default reward command `eco give` needs [UltiEconomy](./ultieconomy). With another economy plugin, first replace it with that plugin's command for giving money, then set `reward.enabled` to `true`.

A file generated by 4.0.1 or earlier has `givemoney %player% 500`, which does not belong to any UltiKits module, and an update does not change it. Change that line yourself, then run `/ul reload UltiLogin`.

The reward is paid only the first time an account binds an email. If a reward command does not exist, the email is still bound, and the console warns which command it was and which player did not get the reward. A command that runs and only replies that it failed gives no such warning.

#### Configuration reference (defaults for this language) {#configuration-reference-defaults-for-this-language-1}

| Key | Type | Default | Description / range |
|---|---|---|---|
| `verification.code-length` | number | `6` | Verification code length (4-8); Range: 4-8 |
| `verification.code-expiry-seconds` | number | `300` | Verification code validity in seconds; Range: 60-1800 |
| `verification.max-attempts` | number | `3` | Maximum attempts per verification code; Range: 1-10 |
| `verification.cooldown-seconds` | number | `60` | Cooldown before a verification code can be sent again, in seconds; Range: 30-600 |
| `domain-blacklist` | list | `[10minutemail.com, tempmail.com, guerrillamail.com, mailinator.com, throwaway.email]` | Blocked email domains (disposable email services); only exact domains match, list subdomains separately |
| `max-accounts-per-email` | number | `1` | Maximum accounts that can be bound to one email address; Range: 1-10 |
| `reward.enabled` | boolean | `false` | Enable the reward for binding an email address |
| `reward.commands` | list | `["eco give %player% 500"]` | Commands run as the binding reward (%player% is replaced with the player name); the default command needs UltiEconomy, see above |

### Custom messages {#custom-messages}

There are two places to change texts; use one of them:

- **`messages/<locale>.yml` (recommended)**: open or create `plugins/UltiTools/pluginConfig/UltiLogin/messages/en.yml` (`zh.yml` for Chinese) and write only the messages you want to change, in MiniMessage format. For example, for the wrong-password reply:

  ```yaml
  login.auth.wrong_password: "<red>That password is not right. Try again."
  ```

  Texts you do not change stay built-in and follow each player's language.
- **`config/login.yml`**: its 3 titles and 21 messages can be edited directly, with `&` colour codes. An edited text is the same for every player, no longer follows their language, and wins over the file above.

Run `/ul reload UltiLogin` afterwards. The old `lang/` files are no longer read; if you changed texts there, move them to `messages/` with the help of the [migration table](https://github.com/UltiKits/UltiLogin/blob/master/docs/migration-6x-to-7x.md). See also [Custom Language & i18n](/en/guide/essentials/language).

`messages.wrong-password` in old files never did anything. While it is there, the module warns at start and on reload; just delete it.

## FAQ {#faq}

### What if the plugin doesn't work after installation? {#what-if-the-plugin-doesn-t-work-after-installation}

Check the following:
- The JAR file is in `plugins/UltiTools/plugins/` (not the `plugins/` root directory)
- The server has been fully restarted (not just `/reload`)
- There are no errors in the console
- Check that UltiTools-API 7.15.0 or later is installed

The module does not check `online-mode` in `server.properties`. Do not turn online mode off just to use it.

### Config changes not taking effect? {#config-changes-not-taking-effect}

After modifying `config/login.yml` or `config/email.yml`, run `/ul reload` or restart the server. Then look at the reply and the console: if the file has a wrong value, the reload is refused and the server keeps the old values; at the next restart the wrong key uses its built-in default. Correct the value and reload again. Restart after replacing a JAR. `/ul reload UltiLogin` only reloads configuration and messages.

### How to set up permissions? {#how-to-set-up-permissions}

Players need no permission for `/login`, `/register`, `/panel` or `/setpassword`. See [permissions and LuckPerms examples](#permissions) for password changes, email binding and recovery. For staff, grant `ultilogin.admin` through your permissions plugin instead of giving them OP.

### What is the difference between GUI mode and command mode? {#what-is-the-difference-between-gui-mode-and-command-mode}

| Comparison | Command Mode (Default) | GUI Mode |
|------------|----------------------|----------|
| Password type | Any characters | Digits only (0-9) |
| Password length | 6-32 characters (configurable) | Fixed length (default 4 digits) |
| Interaction | Type commands | Click number buttons |
| Security | Higher (complex passwords) | Lower (short numeric passwords) |
| Convenience | Requires typing | Click-based |

Command mode is recommended for servers prioritizing security. GUI mode is better suited for casual servers (e.g., minigame servers) where convenience matters more.

### Email binding not available? {#email-binding-not-available}

The email feature depends on UltiTools framework's EmailService. If you see "Email service is not enabled":
1. Open `plugins/UltiTools/config.yml` and make sure `email.enable` is `true`
2. Make sure the server address, port, username and password under `email.smtp` are right, and restart the server after changing them
3. Check the server console for email-related errors

### What if login or email binding reports a database error? {#what-if-login-or-email-binding-reports-a-database-error}

When a database write fails, a `/login` or email binding stops and the player sees an error. Fix the database error shown in the console first, then let the player try again.

## Upgrading from an older version {#upgrading-from-an-older-version}

1. Stop the server.
2. Back up the account database and the whole `plugins/UltiTools/pluginConfig/UltiLogin/` folder. Its `pending-returns/` folder holds the original positions of players who have not logged in yet, so keep it in the backup.
3. Remove the old UltiTools and UltiLogin JARs, then install the new ones.
4. Start the server and do the check in [Always check after installing](#always-check-after-installing).

:::warning Coming from 4.0.1 or earlier? Check these two files
- **`allowed-commands` in `config/login.yml`**: entries now match in any letter case. An entry that had no effect because of a capital letter starts to allow its command after the update. Read through the list and remove commands you do not want players to run before logging in.
- **`reward.commands` in `config/email.yml`**: commands in an existing file are not changed. If it still has `givemoney %player% 500`, change it yourself to `eco give %player% 500` (needs [UltiEconomy](./ultieconomy)) or to your economy plugin's command for giving money, then run `/ul reload UltiLogin`.
- If the module did not start before because of an empty text or a number out of range in one of these files, it starts after the update and uses the built-in default for each wrong key. Correct the keys that the console lists.
:::

If you changed messages in `lang/`, see [Custom messages](#custom-messages). With SQLite, UltiTools 7.8.0 and later use `sqlite.synchronous: NORMAL` by default: a power loss or operating system crash can lose the last few writes. To write every change to disk, set it to `FULL` in `plugins/UltiTools/config.yml` and restart.

## Changelog

### v5.1.1 (2027-01-01)

Confirm on an empty keypad in the second registration step keeps your first entry. A wrong login counts once even if you press Confirm as the keypad submits it. Clear cancels a pending submission. Stop the server, back up settings and account data, replace the UltiLogin JAR and restart. No migration is needed. Requires UltiTools-API 7.15.0 or later. [Full release notes](https://github.com/UltiKits/UltiLogin/blob/v5.1.1/CHANGELOG.md#511---2027-01-01).

### v5.1.0 (2027-01-01)

Login and registration keypads now center the digits, using lapis lazuli for 1 to 9 and an ender pearl for 0. The bottom row shows Exit, Clear, masked progress and Confirm from left to right. Default titles are darker. Custom title formatting stays intact. Requires UltiTools-API 7.15.0 or later. [Full release notes](https://github.com/UltiKits/UltiLogin/blob/v5.1.0/CHANGELOG.md#510---2027-01-01).

### v5.0.0 (2026-12-31)

Requires UltiTools-API 7.15.0 or later. Optional login and registration dialogs are off by default. Passwords are visible as you type. Keep server DEBUG logging off. [Full release notes](https://github.com/UltiKits/UltiLogin/blob/v5.0.0/CHANGELOG.md#500---2026-12-31).

### v4.0.3 (2026-12-26)

No configuration change is needed, and existing accounts and passwords stay as they are. When you clear all accounts on purpose, or copy the whole plugin folder to start a new server, there is now one more file to delete; see [Why does it say that registering is not possible right now?](#why-does-it-say-that-registering-is-not-possible-right-now). Full notes: [GitHub Release](https://github.com/UltiKits/UltiLogin/releases/tag/v4.0.3).

- An administrator in creative mode is in survival mode until they have logged in, and then back in creative mode; see [Why is an administrator in survival mode when joining?](#why-is-an-administrator-in-survival-mode-when-joining).
- Players who are not logged in cannot attack mobs, players, paintings, item frames, armor stands, end crystals, boats and minecarts, break a lead tied to a fence, or change their game mode or game rules.
- Players who are not logged in do not pick up arrows, tridents or experience, and their items do not wear.
- When a login is revoked by a password change or reset or by deleting the account, an open container closes, an item in use is put down, and a spectator returns to their own view.
- While a player is online and logged in, a connection from another IP address cannot take over under the same name; see [What happens when the same name connects again?](#what-happens-when-the-same-name-connects-again).
- Registering on the keypad needs the full number of digits.
- After a verification email that could not be sent, the cooldown applies too.
- When a server that has had accounts finds none in its storage, registration pauses, and the console says why and what to do.
- Fixed: items left in the 2x2 crafting grid of the inventory were lost when the player left. They now drop where the player was, and so does an item on the cursor.

### v4.0.2 (2026-12-25)

For what to check after updating, see [Upgrading from an older version](#upgrading-from-an-older-version). Full notes: [GitHub Release](https://github.com/UltiKits/UltiLogin/releases/tag/v4.0.2).

- New `/logadmin unbindemail <player>` clears a player's bound email address and leaves the rest of the account as it is.
- The keypad tells players whose password it cannot enter how to log in: click Exit, then type `/login <password>`. After Exit the keypad stays closed until the player joins again or their password is reset; Esc still brings it back.
- The binding reward in a newly generated `email.yml` is now `eco give %player% 500`. **`givemoney` in an existing file is not changed.**
- When a binding reward command does not exist, the console warns which command it was and which player did not get the reward.
- With an empty text or a number out of range in `login.yml` or `email.yml`, the module starts as usual, uses the built-in default for that key and lists it in the console. A reload still refuses such a file and lists the wrong keys.

### v4.0.1 (2026-12-25)

Full notes: [GitHub Release](https://github.com/UltiKits/UltiLogin/releases/tag/v4.0.1).

- **Entries in `allowed-commands` match in any letter case**: `Login` allows `/login` too.
- `/regs` and `/recover` no longer make the whole server wait while an email is sent. The player gets the result when the email is done; until then the game says that it is still being sent.
- When the account record could not be updated, binding an email no longer reports success and pays no reward.
- When saving the account fails during a web panel sign-in, the player stays logged out and is told to run `/panel` again.
- When `password.min-length` is above `password.max-length`, the console warns at start and on every reload.

### v4.0.0 (2026-12-23)

- Requires UltiTools-API 7.8.0 or later. Read [Upgrading from an older version](#upgrading-from-an-older-version) first.
- `/logadmin forcelogin` now needs the full name of an online player.
- With the login spawn point on, a player who quits before logging in, or whose server stops before that, still returns to the original position after the next login. The positions are kept in `pending-returns/`.
- With the login spawn point off, logging in no longer pulls back a player who has been teleported in the meantime.
- The keypad has a 0 key, and a fast double click no longer enters an extra digit.
- After rejoining, players no longer see login prompts left over from the last visit.
- A successful password recovery with `/recover` counts as a login.
- The arguments of `/regs` are masked in the log too.
- When creating an account from a web registration fails, the player is told to run `/panel` again.
- On a database error, `/login` or binding an email stops and tells the player about the error instead of showing success.

### v3.0.0 (2026-12-06)

- Requires Paper 26.3, Java 25 and UltiTools-API 7.1.0 or later.
- Messages are shown in each player's own language, and built-in texts are no longer written back to `login.yml`. Old `lang/` edits are not imported; move them to `messages/<locale>.yml`.
- A double quote at the start of a command argument now opens a quoted text. Old passwords that start with one have to be reset by an admin.
- Every click counts when a player clicks quickly on the keypad.

### v2.1.0 (2026-11-09)

- Requires UltiTools-API 6.3.1 or later; servers older than Minecraft 1.21 need 6.4.0 or later.
- `/panel` works again from this version on; the one in 2.0.0 does not work on UltiTools-API 6.3.1 and later.
- Cancelling on the web page ends the link at once; run `/panel` again for a new one. There are messages for too many requests and for players who cannot sign in from here.
- With a `max-register-per-ip` limit, the number is checked before a link is created.
- The `/setpassword` prompt explains that it sets a backup password for when UltiCloud cannot be reached.
- Password arguments are masked in the command records sent to UltiCloud.
- Fixed players who are not logged in being able to fall off the edge of a block.

### v2.0.0 (2026-10-22)

:::tip
These are the notes from that time. What they say about `lang/` files, and about built-in texts being written to `login.yml`, applies to UltiTools 6.x only; for the current way see [Custom messages](#custom-messages).
:::

#### Added

- `/setpassword <new> <confirm>` (alias `/setpw`) sets the first game password of an account created on the web
  through `/panel`. It works only while the player is logged in and the account has no game password, and it follows
  the same password rules as `/register`; afterwards `/login` works with it. An account that already has a password
  is told to use `/changepassword`.

- A web registration counts as an UltiLogin registration. When a player whose name has no UltiLogin account on this
  server creates a new UltiKits account on the `/panel` page, the game creates their UltiLogin account without a game
  password, logs them in and tells them once to set one with `/setpassword`. `/login` refuses such an account, whatever
  is typed, until a game password is set, and the refused try is not counted as a wrong password. If the player
  registers in game first, that account is kept untouched. A `max-register-per-ip` limit, when set, applies to it too.
  With `gui-mode.enabled: true` such an account is never shown the number pad, which no digits could satisfy: on
  joining and at every re-prompt the player is told to log in with `/panel` and then set a game password.

- Every web outcome of a `/panel` link is shown in game: cancelled on the page, refused by the web (with the reason),
  expired, signed in, or the server's UltiCloud credential refused (also logged to the console). While a player who
  has not logged in holds a pending link, the login countdown is paused; it resumes with the time that was left when
  the link is cancelled, refused or expires, never with a fresh full timeout. The other restrictions stay. A player who
  leaves the server loses their pending links, so a sign-in completed on the web after they left logs nobody in.

#### Changed

- **Lockout redesign (UltiKits/UltiLogin#50):** BOTH now counts and locks each (address, account UUID) pair,
  independently of that account at other addresses, and separately locks an address after `max-login-attempts`
  different accounts fail there. Success clears only its own pair, never the address's failed-account memberships.
  IP-mode successes no longer clear the shared address count, closing the success-reset bypass. IP counts and
  each BOTH address membership expire `lockout-duration` seconds after their latest failure; unlocked UUID/pair
  counts still reset only on their own success or corresponding lock expiry. BOTH is the new fresh/missing-key
  default. Existing operator values (including IP and lowercase uuid) stay byte for byte; unusable values warn and
  fall back to BOTH only in memory. Recognised old shipped comments refresh without overwriting custom comments.

- **`/panel` requires the server to be signed in to UltiCloud.** Create and poll both use the server owner's
  credential; there is no anonymous fallback or grace period for older plugins. If the server is not signed in,
  no link is created: the player is told to ask the owner to run `ulticloud login` in the console. A failed creation
  restores the remaining login countdown silently; it does not grant a new timeout. A refused credential (HTTP
  401/403) is reported in game and in the console, never retried without it. Opening a link never logs the player
  in by itself: the page asks for the linked account's password, a device that account told it to remember (one
  click), confirmation by a signed-in account (only for a player logged in in game), or a new account (only for a
  name without an UltiLogin account). A name with an UltiLogin account that is neither logged in in game nor linked
  is refused until the player runs `/login` once. Normal website account login, browser link verification,
  completion and cancellation, and game `/login` remain available.

- UltiLogin 2.0.0 requires UltiTools-API 6.3.0 or later and raises `api-version` in `plugin.yml` from `620`
  (the last released version, 1.0.0) to `630`. Older frameworks cannot load this module; upgrade UltiTools before
  installing it. A new module JAR needs a server restart; `/ul reload` only reloads configuration
  (UltiKits/UltiTools-Reborn#544).

- `plugin.yml` now declares `identify-string: ultilogin`, the key of this module's entry in the UltiCloud catalogue.
  The framework's update check and `/upm update` skip a module that does not declare it, so this module now takes part
  in both: a later published version carrying the same key is reported at startup and can be installed with
  `/upm update` (UltiKits/UltiTools-Reborn#474).

- `max-register-per-ip` in `config/login.yml` now ships as `0` (no per-IP registration limit) instead of `3`. Many
  players can share one public IP address (carrier-grade NAT, common in mainland China and on mobile and campus
  networks), so a limit can stop legitimate players from registering; the comment above the key now says so. Only a
  file without the key gets the new default: a value already in your file, including `3`, is kept, and only the comment
  earlier versions wrote above it is replaced. When you set a limit, it also applies to an account created on the web
  through `/panel`: the web page reports the registration, but the game refuses the account and the player sees the
  IP-limit message.

- `allowed-commands: []` (or `~`) in `config/login.yml` no longer refuses every command to a player who has not
  logged in. The setting is declared `@NotEmpty`, and from UltiTools 6.3.0 the framework treats an empty value of such a
  list as unusable: the module runs on the shipped list (`login, l, register, reg, panel, regs, recover`) and logs one
  WARNING naming `allowed-commands`, the value as written and that default. The file is left exactly as you wrote it.
  Before, `[]` was loaded as an empty list, so `/login` and `/register` were refused too; `~` ran the default list but
  the file was rewritten. To allow fewer commands, list them; to allow more, add them (UltiKits/UltiLogin#52).

- Message and title settings in `config/login.yml` — the three GUI titles (`gui-mode.title-login`,
  `gui-mode.title-register`, `gui-mode.title-confirm`) and the twenty-one messages (`messages.register-prompt`,
  `register-prompt-gui`, `login-prompt`, `login-prompt-gui`, `register-success`, `login-success`, `already-logged`,
  `not-registered`, `already-registered`, `password-mismatch`, `password-too-short`, `password-too-long`,
  `timeout-kick`, `account-locked`, `attempts-remaining`, `gui-password-invalid`, and `messages.admin.password-reset`,
  `force-login`, `unregister`, `player-not-found`, `account-not-found`) — are written in the server's language when
  the module starts, and the file is what the module shows (for example `messages.login-success:
  '&aLogin successful! Welcome back!'` under `language: en`); previously they were fixed Chinese text, so
  `language: en` had no effect on them. A setting that is still built-in text — in any language, or a default an
  earlier version shipped — follows `language`: it is rewritten when the module starts or after `/ul reload`. A
  setting you edited is kept. To keep a built-in text but stop it following `language`, change at least one
  character (UltiKits/UltiLogin#20). The text written is this module's built-in text: edit these settings in `config/login.yml`; an edit of the extracted
  language file does not change them (earlier versions never read them from the language file either).

- `language: en` now applies to everything this module shows or logs: the help of `/login`,
  `/register`, `/changepassword`, `/logadmin` and `/panel`, the `/changepassword` and `/logadmin`
  replies, the `/logadmin info` block, the registration refusal when an IP has reached its limit,
  the session auto-login line, the login and registration keypads (item names, lore, the
  confirmation step and the registration failure), the seven command descriptions, and the console
  lines. Most of this was fixed Chinese text in every language, although the language files already
  held English text for much of it that no code read; the console lines were fixed English text and
  now follow `language: zh` too (UltiKits/UltiLogin#20).

- The login and registration keypads' buttons now work under every language and under titles you
  have customised; how the keypads are recognised is in the UltiKits/UltiLogin#35 entry under
  `### Fixed`. They used to be
  recognised by whether the inventory title contained the Chinese word for "password", "login" or
  "register": a keypad whose title contained none of them cancelled every click, which with the
  titles now following `language` would have included the English ones, and another plugin's
  inventory whose title happened to contain one of those words could be clicked by a player who had
  not logged in (UltiKits/UltiLogin#20).

- A wrong code in `/recover <code> <password> <confirm>` now says how many attempts are left, for
  example `Invalid verification code! Remaining attempts: 2`. It used to show the placeholder itself,
  `Remaining attempts: {COUNT}`, because the recovery path never filled it in; `/regs <code>`
  already did (UltiKits/UltiLogin#21).

- A player who has not logged in can no longer equip or remove an armor stand's items, interact with
  an entity at a precise point on its body, or swap their main hand and off hand. All three were
  still allowed: the login protection already refused ordinary entity interaction, but Bukkit
  delivers each of these through a separate event, so the existing guards never saw them.
  Armor-stand equipping is the one that was reported and reproduced — an unauthenticated player
  placed a block onto an armor stand and their held stack went down by one.

- Writing a sign is now refused before login. Another plugin can open a sign editor for a player who
  has not logged in yet, which follows no interaction of the player's own, so nothing else refused
  it. Opening the editor is refused as well as the write.

- Writing a book is now refused before login. A player who has not logged in really can reach the
  book editor — the client opens it without asking the server, so no guard can stop it opening — and
  the write then reaches the server on its own, where nothing else refused it. The editor still
  opens; the text and the signature no longer do anything, and the book stays blank.

- Also refused before login, though no way to reach it was demonstrated and none may exist: dragging
  items inside an inventory, middle-click item pick, swapping the held item with an equipment slot,
  and recipe-book clicks. These are refused explicitly rather than left resting on the expectation
  that other guards make them unreachable (UltiKits/UltiLogin#24).

- After `/upm uninstall UltiLogin`, this module's commands (`/login`, `/register`,
  `/changepassword`, `/logadmin`, `/recover`, `/regs`, `/panel`) are now really removed and its
  `LoginProtectionListener` stops firing. Previously this module replaced the framework's unload
  method with one that only logged a line, so both stayed active until the server restarted
  (UltiKits/UltiLogin#29).

- With `security.max-login-attempts: 0` (unlimited attempts), a wrong password now replies "Wrong password! Please
  try again." instead of claiming the account was locked when nothing was locked. This reply uses `wrong_password`
  in the module's language catalogue and follows `language`. With a limit, a wrong password shows the remaining
  attempts until a lock is actually reached, then shows `messages.account-locked` (UltiKits/UltiLogin#23).

#### Removed

- `lang/en.yml` and `lang/zh.yml`. The framework reads only `lang/en.json` and `lang/zh.json`, and
  every entry in the two YAML files was a copy of an entry in the JSON file of the same language, so
  editing them never changed anything. If you customised `lang/*.yml` on disk, carry those edits into a
  custom language file, not into the official `lang/*.json`: copy the official file in the same `lang/` folder to a name that starts with its language code and a hyphen,
  keeping the extension (for example `lang/en-myserver.json`), and set `language: en-myserver` in `plugins/UltiTools/config.yml`.
  An edit made in an official file is undone when the file is restored, at every start and module reload,
  and survives only in its `.bak` (UltiKits/UltiTools-Reborn#616).

- The `email_bind_reward` and `panel_auth_success` language entries. No code ever read them, so
  removing them changes nothing players see.

- The module's own `UltiLogin 已禁用！` ("UltiLogin disabled!") console line on unload and its own
  `UltiLogin 配置已重载！` ("UltiLogin configuration reloaded!") console line on `/ul reload UltiLogin`
  (both printed in Chinese under either `language` setting), and the never-read `login_disabled` and
  `login_reloaded` language keys that described them. UltiTools 6.3.0 logs one reload line per module
  (`Module 'UltiLogin' reloaded.`). Reloading still re-reads `login.yml` into the running module,
  exactly as before: that was already done by the framework's reload method, which this module's
  override called first (UltiKits/UltiLogin#29).

- The `messages.wrong-password` setting in `config/login.yml`. It never took effect in any version:
  no code read it, so editing it never changed what a player saw. The wrong-password reply that
  now exists (see `### Fixed`) takes its text from this module's language file instead — entry
  `wrong_password` in `lang/<language>.json`, beside the `config` folder — so it follows the
  server's `language` setting. To customise it, copy the official language file to one whose name starts
  with its language code and a hyphen (for example `lang/en-myserver.json`), edit `wrong_password` there
  and set `language: en-myserver` in `plugins/UltiTools/config.yml`; an edit made in the official file
  itself is restored at the next start or module reload, the edited file kept as `.bak` (UltiKits/UltiTools-Reborn#616).
  A server upgraded from an earlier version keeps the key in its `login.yml`, because the framework
  never deletes a key from an operator's file; while it is there, the module logs one warning at
  startup and on every reload of this module (`/ul reload` or `/ul reload UltiLogin`), naming the
  file and the key, and the key can simply
  be deleted (UltiKits/UltiLogin#23).

#### Fixed

- Passwords no longer reach the server log in plain text. Paper writes every player command line to the console and
  `logs/latest.log`, and UltiTools-API 6.3.0 mirrors the console to the UltiPanel log stream, so `/login`, `/register`,
  `/changepassword`, `/setpassword`, `/recover` and `/logadmin reset`, with every alias, used to be recorded with the
  password. While the module is enabled a filter on the server's Log4j root logger now replaces their arguments with
  `******` (`Steve issued server command: /login ******`), in any letter case and with any namespace prefix; other
  commands are logged unchanged, and the filter is removed when the module is unloaded. Two paths are not covered and
  are documented under Known limitations: a reset sent from the panel's remote console, and the reply to
  `logadmin reset` run from the console (UltiKits/UltiLogin#57).

- The failed-login count now follows what `security.lockout-type` locks. With `UUID` it is kept per account, so
  one account's lock no longer leaves every other account at the same address one wrong password away from being
  locked, and one account's wrong passwords no longer count against another's; `messages.attempts-remaining`
  is per account too. With `IP` it stays per address (accounts behind one address share it, by design). With
  `BOTH`, failures are counted per (address, account UUID) pair and separately by different failing accounts at
  each address, as described in the lockout redesign above; remaining attempts follow the pair's count
  (UltiKits/UltiLogin#48, UltiKits/UltiLogin#45).

- An account write whose stored row no longer exists is now reported as failed on every storage type. On a
  database shared by several servers, another server's `/logadmin unregister` between this module's read and
  its write used to leave the write silently lost. Each of the six writes (login, panel login, `/changepassword`,
  an admin password reset, a recovery password reset, an email bind) now logs its own error line followed by
  "The stored account row no longer exists, so nothing was written" and takes the result it already has for a
  failed write: an admin or recovery reset hands out no new password and `/changepassword` does not change
  anything, while a login, a panel login and an email bind carry on as they do for a failed write (a player
  whose bind was lost is still told it succeeded and still receives the reward) (UltiKits/UltiLogin#47).

- The comments above the keys of `config/login.yml` (42) and `config/email.yml` (8) now come from the
  module's language files: a server set to `language: en` writes English comments on a fresh install
  (earlier versions wrote Chinese-only comments in every language). The comments the framework wrote on
  these keys, the Chinese ones earlier versions wrote included (the old comment above `security.lockout-type`
  too, UltiKits/UltiLogin#51), switch to the server's language at the next start, and after you change
  `language` and run a bare `/ul reload`; values are untouched, and a comment you wrote yourself is kept as you
  wrote it (UltiKits/UltiTools-Reborn#611). The comment above `security.lockout-type` now also says
  what each type counts and locks (see the failed-login count entry) (UltiKits/UltiLogin#46, UltiKits/UltiLogin#45).

- The console warning about a setting this version no longer reads names the file exactly as it is: a
  server installed under a directory whose name contains `{KEY}` or `{REASON}` used to get a path that does
  not exist, because the path was inserted before those placeholders were filled. Every placeholder of the
  line is now filled in one pass (the same fix as UltiKits/UltiMail#37).

- Plugin NPCs are no longer treated as unauthenticated players: a player-type NPC carrying the `NPC`
  metadata that NPC plugins such as Citizens set is left alone by the whole login protection — it can take
  damage, ride and move, and it is not prompted or timed out. Before, such an NPC was invulnerable, could not
  ride and was dropped from moving vehicles (UltiKits/UltiLogin#42).

- With `security.lockout-type: UUID`, a player whose lockout has expired gets the full
  `security.max-login-attempts` again. Before, the failure count was kept, so the first wrong password
  after the lockout locked the account again at once (UltiKits/UltiLogin#38).

- An unusable `security.lockout-type` in `config/login.yml` (anything other than `IP`, `UUID` or `BOTH`, ignoring
  letter case and surrounding spaces) now falls back to `BOTH` in memory only. The module names the original value
  in a console warning at start-up and on `/ul reload`; the file is unchanged. Before, an unrecognised value switched
  lockout off while the wrong-password reply still claimed the account was locked (UltiKits/UltiLogin#37).

- The registration window (`gui-mode.enabled: true`) now shows `gui-mode.title-confirm` once the first
  password is entered, and `gui-mode.title-register` again after a mismatch: the page re-opens its window
  with the new title, keeping what was entered. Before, the title was stored but the open window kept its
  first title, so both stages looked the same (UltiKits/UltiLogin#25).

- On the login screen an unauthenticated player can no longer rearrange their own inventory. While
  the login or registration keypad was open, clicks in the player's own inventory rows were allowed,
  because the keypad was recognised by the title of the whole window, and that window includes the
  player's own rows. The keypad is now recognised by which window is open — this module's own login
  or registration page, whatever its title says — and only clicks on the keypad itself are allowed;
  another inventory whose title reads like the keypad's no longer opens for a player who has not
  logged in (UltiKits/UltiLogin#35).

- A player who has not logged in can no longer be carried by a vehicle. A minecart rider, a boat's
  second-seat passenger or anyone carried by rails or water was moved across blocks while not
  logged in, because only a player steering a vehicle is held in place, and a player who quit while
  riding a moving minecart was put back in it on rejoin and carried on. A player who has not logged
  in now rides nothing: getting into a vehicle is refused, a player who quit while riding is taken
  off the vehicle one tick after rejoining (the vehicle stays where it is), a player whose login is
  revoked while riding is dismounted, and a moving minecart or boat drops such a passenger. After
  logging in they can get back in (UltiKits/UltiLogin#41).

### v1.0.0 (2026-02-15)

Initial release with the core features of the login system.

- Added: Player registration and login, supporting both command mode and GUI numeric keypad mode
- Added: SHA-256 + salt password hashing
- Added: IP session persistence (auto-login on quick reconnect from same IP)
- Added: Login timeout auto-kick
- Added: Pre-login protection (blocks movement, chat, block breaking, interactions, and more)
- Added: Blindness effect for unauthenticated players
- Added: Spawn location teleport for unauthenticated players
- Added: Failed login lockout mechanism (supports IP / UUID / BOTH lockout types)
- Added: Per-IP registration limits
- Added: Change password command (`/changepassword`)
- Added: Admin commands (reset password, force login, delete account, view info)
- Added: GUI numeric keypad login mode (optional)
- Added: Email binding (`/regs <email>`) with verification codes
- Added: Email-based password recovery (`/recover`)
- Added: Email binding rewards (configurable command rewards)
- Added: Temporary email domain blacklist
- Added: UltiCloud panel integration (`/panel` command)
- Added: Pre-login allowed command whitelist
- Added: Fully customizable messages (via config file)
- Added: Chinese and English language support
