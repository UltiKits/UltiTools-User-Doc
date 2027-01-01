# Account Binding

A UltiKits account connects your Minecraft server to the web panel. Installing and updating modules with `/upm` needs neither an account nor a link.

## Register

Visit [panel.ultikits.com](https://panel.ultikits.com) and click "Sign up" at the top right to create your UltiKits account. On a phone, open the menu at the top left and tap "Sign up".

## Change Your Email

1. Sign in to the panel, click your avatar and open "Account".
2. Under "Profile" or "Security", click "Change" next to your email, enter the new address and click "Send code".
3. Enter the code sent to the new address, then your current password. If your account has no password and its current email is verified, enter the separate code sent to the current address instead.
4. Click "Confirm change".

If you cannot receive the code at your current address or have forgotten your current password, click "Having trouble verifying? Contact support" in the dialog.

## Bind Your Server

::: warning
A linked server sends some data to the panel. Error reports and hourly statistics are sent even when nobody is viewing the panel. To keep something from being sent, turn off its switch in `config.yml` before you link the server; see [What a Linked Server Sends](#what-a-linked-server-sends).
:::

1. Run this in the **server console** (not in game):

   ```
   ulticloud login
   ```

2. The console shows an address with a code, and a link you can open directly. Open one of them in your browser. The code expires after 10 minutes.
3. Sign in with your UltiKits account, check the request and approve it.

If you see a link request without having run this command, do not approve it. Cancel it.

A free account can have three active servers. You can link more, but they stay inactive and cannot use the panel features.

Credentials are stored in `.ultikits/credentials.json` under the server root. Do not edit or share that file; do not put your account password in `config.yml`.

## Managing the Link

Run these commands in the server console:

| Command | Description |
|---------|-------------|
| `ulticloud login` | Link the server |
| `ulticloud login <code>` | Reattach the server with a code from the panel |
| `ulticloud status` | Show the link and connection state |
| `ulticloud reconnect` | Retry the connection now |
| `ulticloud logout` | Remove the link |

**UltiCloud cannot be reached when you unlink**: `ulticloud logout` then only deletes the local credential, and the one in the cloud may still be valid. Open the server in the panel, go to "Credentials" under "Settings & files", and click "Revoke credential".

**`credentials.json` has leaked**: click "Revoke and re-pair" in the same place, then copy the command the panel shows (`ulticloud login <code>`) into the server console. The server keeps its name and settings, but the recent logs, joins and quits and performance records in `.ultikits/history` are deleted, so the panel can no longer show them. If you need these records, copy that directory before you click. The server logs in `logs/` are not affected.

## What Does Binding Enable?

You can view and manage the server remotely through [panel.ultikits.com](https://panel.ultikits.com). For the features and their switches, see [Web Panel](/en/guide/essentials/restful-api).

## What a Linked Server Sends

The switches are under `ultipanel` in `plugins/UltiTools/config.yml`. Set one to `false` to turn it off, then run `/ul reload` without a module name or restart the server.

| Data | When it is sent | Switch | Default |
|------|-----------------|--------|---------|
| Console lines | While someone views them in the panel, or when history is requested | `capabilities.logs` | On |
| Server status; name, UUID, world, health, game mode and OP state of online players; plugin and world lists | While someone views or refreshes them in the panel | `capabilities.monitoring` | On |
| Player joins and quits (name, UUID) | While someone views them in the panel, or when history is requested | `capabilities.player-events` | On |
| Error reports (type, message, stack trace, module name, player name) | Right after an error, even if nobody is viewing | `logging.error-reporting.enabled` | On |
| Hourly statistics (uptime, peak players, total play time) | Every hour, even if nobody is viewing | `capabilities.monitoring` | On |
| UltiTools version and server MOTD | When `ulticloud login` runs, before you approve the link | None | — |

Also keep in mind:

- **Logs can contain personal information**: depending on what your server and plugins log, console lines can include player IP addresses, chat messages or command arguments. UltiTools masks the arguments of commands registered as sensitive, and nothing else.
- **The panel can read files**: `capabilities.file-read` is on by default, so you can open text files under `plugins/` and `logs/` in the panel. They include the configuration of other plugins, which may contain passwords or tokens. While it is on, the panel can open `logs/latest.log` even when `logs` is off. Set it to `false` if you do not need it.
- **Not uploaded does not mean it cannot be seen later**: the server keeps recent logs, joins and quits and statistics on its own disk in `.ultikits/history`, and the panel can request them later. This follows the same switches and is deleted when you unlink the server or its credential is revoked.

### Data Unrelated to Linking

Linked or not, the server also sends:

- The identifiers of its installed modules to UltiCloud at each start, to check for updates.
- Anonymous bStats statistics. To turn them off, set `enabled` to `false` in `plugins/bStats/config.yml`.
