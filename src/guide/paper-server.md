<script setup>
import ManualDiagram from '../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# 搭建 Paper 服务器

第一次开服，可以先在自己的电脑上跑 Paper。等你能进服、给自己管理员权限并正常停服，再装 UltiTools。

## 准备 Java 和 Paper

1. [安装 Java 25](https://docs.papermc.io/misc/java-install/)。打开新的终端，输入 `java -version`，确认第一行显示 25。
2. 下载 [Paper 26.3 build 258](https://fill-data.papermc.io/v1/objects/c5df5fb9f6155e48380c67c6e2b2dc2581b7db1a4b665d2c3818057b7efb6692/paper-26.3-258.jar)。也可以在 [26.3 构建列表](https://fill-ui.papermc.io/projects/paper/version/26.3)里选 258。即使下载页或控制台推荐更新，装 UltiTools 7.18.0 也请用[这个构建](/guide/compatibility)。
3. 新建一个空文件夹，把 `paper-26.3-258.jar` 放进去，改名为 `paper.jar`。Windows 上先显示文件扩展名，避免改成 `paper.jar.jar`。

## 启动服务器

- Windows 上，在文件资源管理器中打开这个文件夹，在地址栏输入 `powershell` 并回车。
- Linux 上，在终端用 `cd` 进入这个文件夹。例如文件夹在主目录下，名叫 `paper`，就输入 `cd ~/paper`。

在这个窗口里运行下面的命令。第一次启动需要联网下载文件。

```sh
java -Xms1G -Xmx2G -jar paper.jar --nogui
```

`-Xms1G` 表示 Java 起初分配 1 GB 堆内存，`-Xmx2G` 把堆内存上限设为 2 GB。这只是示例。起始值不能大于上限，还要给系统、Java 的其他开销和游戏客户端留内存。

1. 第一次启动时，Paper 会生成 `eula.txt` 然后退出。找下面这条要求同意许可协议的提示。

   ```text
   [03:43:51 WARN]: Failed to load eula.txt
   [03:43:51 INFO]: You need to agree to the EULA in order to run the server. Go to eula.txt for more info.
   ```

   阅读 [Minecraft 许可协议](https://www.minecraft.net/eula)。只有同意后才把 `eula.txt` 里的 `eula=false` 改为 `eula=true` 并保存。

2. 再运行同一条命令。看到 `Done` 后，保持窗口打开。这个接收服务器命令的窗口叫**控制台**。

   ```text
   [04:25:43 INFO]: Done (8.583s)! For help, type "help"
   ```

3. 在控制台输入 `version`。在 `Paper version` 后面找 `26.3-258`，末尾的 `258` 是构建号。

   ```text
   [04:25:43 INFO]: This server is running Paper version 26.3-258-main@9ee1fac (2026-11-22T12:09:08Z) (Implementing API version 26.3.build.258-stable)
   ```

提示 `Unable to access jarfile`？检查当前文件夹和文件名。提示端口已被占用？先确认有没有开着另一份服务器。

## 我和朋友怎么进服？

用 Minecraft **Java 版 26.3** 打开「多人游戏」，选「直接连接」，按下图填写地址。

<ManualDiagram kind="choice" title="玩家在哪台电脑上？" :items="[
  ['开服的电脑', 'localhost'],
  ['同一局域网内的其他电脑', '开服电脑的局域网地址'],
  ['其他网络', '服务器的公网地址或域名']
]" />

![直接连接界面，服务器地址栏已填入 localhost](/images/modules/paper-direct-zh.webp "在开服的电脑上玩，输入 localhost，再点「加入服务器」。")

要查局域网地址，在开服电脑上另开一个终端。Windows 运行 `ipconfig`，找当前 Wi-Fi 或以太网连接的 IPv4 地址。Linux 运行 `ip addr`，看当前网卡的 `inet` 一行，只取斜杠前的地址，例如 `192.168.1.20`。

默认端口是 `25565`，可以省略。换过端口就在地址后加上它，例如 `localhost:25566`。租用服务器时，用服务商给的地址和端口。自己开服可在停服后改 `server.properties` 的 `server-port`，通常让 `server-ip=` 留空，重启生效。

只和朋友玩，先在控制台用 `whitelist add Alex` 把自己和朋友逐个加入白名单，再输入 `whitelist on`。把 `Alex` 换成实际玩家名，保留 `online-mode=true`。外网连接还需要防火墙允许游戏的 TCP 端口。家用路由器后通常还需要公网地址和端口转发，可从 [Paper 官方文档《Next steps》](https://docs.papermc.io/paper/next-steps/) 找到端口转发教程。

## 给自己管理员权限，然后停服

1. 进服后在控制台输入 `list`，找到自己的玩家名。
2. 输入 `op Alex`，把 `Alex` 换成自己的玩家名。控制台命令前不加 `/`。看到成为管理员（OP）的提示后，核对消息里的玩家名。

   ```text
   [04:25:45 INFO]: System chat: Made Alex a server operator
   ```

   只给可信的人 OP。要撤销权限，输入 `deop Alex`，把 `Alex` 换成相应的玩家名。

3. 在控制台输入 `stop`，等世界保存完、终端重新出现命令提示符。不要直接关窗口。

现在可以按[快速上手](/guide/quick-start)把 UltiTools 放进 `plugins/`。下次开服还用[同一条启动命令](#启动服务器)。
