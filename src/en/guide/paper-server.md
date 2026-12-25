# Set up a Paper server

## Prepare Java and Paper

1. [Install Java 25](https://docs.papermc.io/misc/java-install/) and run `java -version` in your terminal to check which version it uses.
2. Download [**Paper 26.3 build 258**](https://fill-data.papermc.io/v1/objects/c5df5fb9f6155e48380c67c6e2b2dc2581b7db1a4b665d2c3818057b7efb6692/paper-26.3-258.jar) (the official file `paper-26.3-258.jar`). The latest UltiTools release targets this exact Paper build with Java 25. The main Paper download page offers newer builds; do not use those instead. To find the build yourself, open the [list of 26.3 builds](https://fill-ui.papermc.io/projects/paper/version/26.3) and choose 258.
3. Create a server folder, put the downloaded JAR there, and rename it to `paper.jar`.

## Start the server

Open a terminal in the server folder and run:

```bash
java -jar paper.jar --nogui
```

On the first run, Paper creates `eula.txt` and stops if the EULA has not been accepted. Read the [Minecraft EULA](https://www.minecraft.net/eula). If you agree, set `eula=true` in the file and run the same command again.

When the console reports `Done`, enter `stop` and wait for shutdown. Continue with the [UltiTools quick start](/en/guide/quick-start) to install the plugin in this server's `plugins/` folder.
