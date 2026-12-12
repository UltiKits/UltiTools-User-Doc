# 升级到 7.x

1. 如果 6.x 有待确认的模块更新，请在 6.x 上重启，确认更新后的模块均已加载，再更换任何 JAR 文件。然后关闭服务器，备份服务器文件和外部数据库（如有）。随备份保留旧版 Paper、UltiTools 及配套模块的 JAR 文件。
2. 查看[版本要求](/guide/compatibility)，先在服务器副本上测试升级。如果使用外部数据库，请将其备份恢复到独立的测试数据库。启动测试服前，将副本的数据库连接配置指向该测试数据库。UltiTools 7.7.1 面向 Paper 26.3 build 258 和 Java 25。获取兼容 7.x 的模块构建。仅修改描述文件无法让 6.x 模块兼容。
3. 在允许升级后的模块写入数据之前，阅读[已保存物品的兼容性限制](https://github.com/UltiKits/UltiTools-Reborn/blob/b8f3865847f2f629d8f253f1bc8dbe0b6a6ba6e8/COMPATIBILITY.md#stored-item-limitations-and-backups)，并在测试服务器上确认能读取已保存的物品。如果回退，请恢复相应备份，避免使用新版服务器写入的数据。
