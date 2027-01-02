<script setup>
import ManualDiagram from '../../../.vitepress/theme/components/ManualDiagram.vue'
</script>

# Set up a Paper server

Start with Paper on your own computer. Once you can join, make yourself an operator and shut down safely, you’re ready to install UltiTools.

## Prepare Java and Paper

1. [Install Java 25](https://docs.papermc.io/misc/java-install/). Open a new terminal, run `java -version` and look for 25 on the first line.
2. Download [Paper 26.3 build 258](https://fill-data.papermc.io/v1/objects/c5df5fb9f6155e48380c67c6e2b2dc2581b7db1a4b665d2c3818057b7efb6692/paper-26.3-258.jar) or pick 258 from the [26.3 build list](https://fill-ui.papermc.io/projects/paper/version/26.3). Use [this build](/en/guide/compatibility) for UltiTools 7.18.0 even if the download page or console suggests a newer one.
3. Create an empty folder, move `paper-26.3-258.jar` into it and rename it to `paper.jar`. On Windows, show file extensions first so you don’t end up with `paper.jar.jar`.

## Start the server

- On Windows, open the folder in File Explorer, type `powershell` in the address bar and press Enter.
- On Linux, use `cd` in a terminal to switch to the folder. For example, run `cd ~/paper` if it’s called `paper` and lives in your home directory.

Run this command in that window. Paper needs internet access to download files on the first start.

```sh
java -Xms1G -Xmx2G -jar paper.jar --nogui
```

In this example, `-Xms1G` starts the Java heap at 1 GB and `-Xmx2G` caps it at 2 GB. The initial size must fit within the limit. Leave room for your operating system, other memory Java uses and the game client.

1. Paper creates `eula.txt` and exits. Read the [Minecraft EULA](https://www.minecraft.net/eula). Only if you agree, change `eula=false` to `eula=true` in that file and save it.
2. Run the same command again. When you see `Done`, leave the window open. This is the **console**, where you type server commands. Enter `version` and look for `26.3-258`.
3. If you see `Unable to access jarfile`, check the folder and file name. If the port is in use, check whether you already have a server running.

<div class="module-gallery">

![Paper asks you to read eula.txt and agree to the Minecraft EULA](/images/modules/gallery/paper-eula-en.webp "Paper stops here on the first run. Read the EULA before changing eula.txt.")

![The console shows Done and the startup time](/images/modules/gallery/paper-done-en.webp "Once you see Done, leave this window open and enter version.")

![The version command reports Paper version 26.3-258](/images/modules/gallery/paper-version-en.webp "Look for 26.3-258 after Paper version. The last three digits are the build number.")

</div>

## How do my friends and I join?

In **Minecraft Java Edition 26.3**, choose Multiplayer, then Direct Connection. Use the address that matches where you’re playing.

<ManualDiagram kind="choice" title="Where is the player connecting from?" :items="[
  ['The server computer', 'localhost'],
  ['Another computer on the same network', 'The server’s local IP address'],
  ['A different network', 'The server’s public IP address or domain']
]" />

![Direct Connection with localhost in the Server Address field](/images/modules/paper-direct-en.webp "If you’re playing on the server computer, enter localhost and click Join Server.")

To find the local address, open a separate terminal on the server computer. On Windows, run `ipconfig` and look for the IPv4 address of your active Wi-Fi or Ethernet connection. On Linux, run `ip addr` and use the address before the slash on the active interface’s `inet` line, for example `192.168.1.20`.

You can omit the default port, `25565`. For a different port, add it to the address, as in `localhost:25566`. If you rent a server, use the address and port your host provides. On your own server, stop Paper before changing `server-port` in `server.properties`. Usually you can leave `server-ip=` blank. Start Paper again to apply the change.

For a private game, run `whitelist add Alex` in the console for yourself and each friend, then run `whitelist on`. Replace `Alex` with each player’s name. Keep `online-mode=true`. For players outside your network, the firewall must allow the game’s TCP port. Home networks generally also need a public address and port forwarding. For a link to a port forwarding guide, see [Paper’s Next steps page](https://docs.papermc.io/paper/next-steps/).

## Make yourself an operator and stop the server

1. Join the game, then type `list` in the console to find your player name.
2. Enter `op Alex`, replacing `Alex` with your name. Look for a message confirming that you’re a server operator (OP). Only give this access to people you trust. Use `deop Alex` to remove it. Leave off the leading `/` in the console.
3. Type `stop` in the console. Wait for the world to finish saving and the command prompt to return before closing the window.

![The server confirms that Alex is now a server operator](/images/modules/paper-op-en.webp "After op Alex, check that the confirmation names the right player.")

Follow the [quick start](/en/guide/quick-start) to put UltiTools in `plugins/`. Use the [same command](#start-the-server) to start Paper again.
