# 搭建 Paper 服务器

## 准备 Java 和 Paper

1. [安装 Java 25](https://docs.papermc.io/misc/java-install/)，并在终端运行 `java -version`，确认终端使用的版本。
2. 下载 [**Paper 26.3 build 258**](https://fill-data.papermc.io/v1/objects/c5df5fb9f6155e48380c67c6e2b2dc2581b7db1a4b665d2c3818057b7efb6692/paper-26.3-258.jar)（官方文件 `paper-26.3-258.jar`）。最新版 UltiTools 面向这个指定的 Paper 构建和 Java 25。Paper 下载首页默认提供更新的构建，请不要用它代替；要自己查找，请打开 [26.3 的构建列表](https://fill-ui.papermc.io/projects/paper/version/26.3)，选择 258。
3. 创建服务器文件夹，将下载的 JAR 文件放入其中，并重命名为 `paper.jar`。

## 启动服务器

在服务器文件夹中打开终端并运行：

```bash
java -jar paper.jar --nogui
```

首次运行时，Paper 会生成 `eula.txt`。如果尚未接受协议，服务器会停止。请阅读 [Minecraft EULA](https://www.minecraft.net/eula)。如果你同意，请在文件中设为 `eula=true`，然后再次运行相同命令。

控制台显示 `Done` 后，输入 `stop` 并等待服务器关闭。接下来按照 [UltiTools 快速上手](/guide/quick-start)，将插件安装到此服务器的 `plugins/` 文件夹中。
