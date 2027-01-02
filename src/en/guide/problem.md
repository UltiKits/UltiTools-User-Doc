# Known Issues

Missing a command after installation or a module after a restart? Check these three things in the server console before searching for reports. Omit the leading `/`.

1. **Server version.** Run `version` and compare your Paper version and build with the [compatibility guide](/en/guide/compatibility).
2. **Plugin version.** Run `version UltiTools`. If the plugin is missing or the startup log shows a loading error, start with [troubleshooting](/en/guide/essentials/troubleshoot). Even if you see a version, check that the plugin finished enabling.
3. **Module status.** Run `upm pending` to see what still needs a restart, then `ul list` for loaded modules and versions. The [FAQ](/en/guide/q-a) explains the difference.

## Where can I look for existing reports?

- For UltiTools itself, check the [open framework bugs](https://github.com/UltiKits/UltiTools-Reborn/issues?q=is%3Aissue+is%3Aopen+label%3Abug). On an older version, also read the [latest release notes](https://github.com/UltiKits/UltiTools-Reborn/releases/latest).
- If only one module is affected, find its project name in the [module overview](/en/module/). For example, `UltiTools-Kits` belongs to [UltiKits](https://github.com/UltiKits/UltiKits/issues). Each module has its own Issues page, such as [UltiEssentials](https://github.com/UltiKits/UltiEssentials/issues).

Search for a few words from the error that don’t contain personal details. Include closed reports in your search.

## Reporting a problem

::: warning Check logs and screenshots before posting
Remove passwords, tokens, device codes, pairing links, player IP addresses and other personal information. Never upload credential files.
:::

For suspected framework vulnerabilities, use the [private reporting instructions](https://github.com/UltiKits/UltiTools-Reborn/blob/main/SECURITY.md).

For other problems, if there’s no matching report, open an issue in the [framework repository](https://github.com/UltiKits/UltiTools-Reborn/issues) or the affected module’s repository. Copy this checklist and fill in your results.

- Paper version and build, plus the Java version used to start the server (run `java -version` in the same terminal)
- UltiTools version and the modules and versions from `ul list`
- Relevant settings and the steps to reproduce the problem in order
- Expected result, actual result and how often it happens
- The complete error from `logs/latest.log`, from the first error line through the last cause, with sensitive details removed

Unsure which module is involved? Ask the [community](/en/community).
