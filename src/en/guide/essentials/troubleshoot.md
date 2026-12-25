# Troubleshooting

## Common Issues

### Plugin Won't Load

**Symptoms:** No UltiTools messages in the startup log.

**Possible Causes:**
- JAR file not in the correct location (should be in `plugins/`)
- Plain Spigot is unsupported.
- The current UltiTools version requires exactly Paper 26.3 build 258 with Java 25. Check the server and Java versions in use against [Compatibility](/en/guide/compatibility).

**Solution:** Check `logs/latest.log` for UltiTools-related error messages.

### Modules Won't Load

**Symptoms:** Modules installed via `/upm install` don't take effect.

**Possible Causes:**
- Server not restarted after installation (`/ul reload` doesn't load new modules)
- A plugin the module needs is missing, for example Vault for UltiEconomy. The log contains `Module '…' requires …, which is not installed or not enabled`
- The module was built for a newer or older UltiTools. The log contains `requires api-version …; refusing to load`, or `declares api-version …, below the minimum …`
- Corrupted module JAR file

**Solution:**
1. Run `/upm pending`. It shows the result of each module change at the last start, and the changes still waiting for a restart. Restart the server if any are waiting
2. Search `logs/latest.log` for the module name and fix the cause listed above: install the missing plugin, or use a module version that matches your UltiTools
3. Only if the module still won't load, delete the JAR and reinstall

### Database Connection Failed

**Symptoms:** MySQL connection errors in the startup log, and a line that starts with `Data store downgraded` (`数据存储降级` when the console language is Chinese). Player data seems to be gone.

::: danger Stop the server first, then repair
If MySQL cannot be reached at startup, UltiTools uses local JSON storage and opens the server anyway. The data written locally in the meantime is **not merged back** into MySQL later. The longer the server stays open, the more new data is lost.
:::

**Possible Causes:**
- MySQL service not running
- `mysql.enable: true` is not set in `config.yml`
- `datasource.type` is not in lower case, for example `MySQL`
- Incorrect database credentials in `config.yml`
- Database doesn't exist (must be created beforehand)
- Firewall blocking the connection

**Solution:**
1. Stop the Minecraft server
2. Verify MySQL is running
3. Check `datasource.type`, `mysql.enable`, host, port, username, and password in `config.yml`
4. Confirm the database exists; if not, run `CREATE DATABASE ultitools;`
5. Test connectivity from the server to MySQL
6. Start the server and check that the console prints `Data Storage Method: mysql` (`数据存储方式：mysql` in Chinese)

### Commands Not Working

**Symptoms:** `/ul` or `/upm` commands don't respond or show errors.

**Possible Causes:**
- No OP permission. You then see the server's own unknown-command message, the same as for a command that does not exist
- `ulticloud` was run in game; it works only from the server console
- Plugin not loaded correctly

**Solution:** Confirm you are OP (`/ul` and `/upm` have no permission node, so a permission plugin cannot grant them) or run the command in the server console, and check that UltiTools appears green (loaded) in the `/plugins` list.

## Log Location

- Server log: `logs/latest.log`
- UltiTools outputs error messages to the server log

## Reporting Bugs

If the above doesn't solve your problem:

1. **GitHub Issues**: [github.com/UltiKits/UltiTools-Reborn/issues](https://github.com/UltiKits/UltiTools-Reborn/issues)
2. [Community support](/en/community)

Please include:
- Server software and version (e.g., Paper 26.3 build 258)
- Java version
- UltiTools version
- Full error log
- Steps to reproduce
