# Upgrading to 7.x

1. Stop the server. Back up the server files and any external database. Keep the old Paper and UltiTools JARs and their matching module JARs with the backup.
2. Check the [release requirements](/en/guide/compatibility) and test the upgrade on a copy first. UltiTools 7.7.1 targets Paper 26.3 build 258 with Java 25. Obtain 7.x-compatible builds of your modules. A descriptor change alone cannot make a 6.x module compatible.
3. Review the [stored-item compatibility limits](https://github.com/UltiKits/UltiTools-Reborn/blob/b8f3865847f2f629d8f253f1bc8dbe0b6a6ba6e8/COMPATIBILITY.md#stored-item-limitations-and-backups) before letting upgraded modules write data. Check that saved items can be read on the test server. If you roll back, restore the matching backup rather than using data written by the newer server.
