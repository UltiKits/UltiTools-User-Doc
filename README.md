# UltiTools 用户文档

[doc.ultikits.com](https://doc.ultikits.com) 的源文件，面向使用 UltiTools 的服主。

## 如何在本地编辑和预览该网站

需要 Node.js 24（见 `.node-version`）。

本站基于 [VitePress](https://vitepress.dev) 建立。网站内容以 Markdown 格式书写，中文页在 `src`，英文页在 `src/en`；站点配置和主题在 `.vitepress`。

```sh
npm ci
npm run dev
```

提交前运行 `npm run build`。页面里有指向不存在页面的链接时，构建会失败。

## 如何参与贡献

目前网站处于维护状态，我们会定期更新文档内容。欢迎大家：

- 将文档翻译成其他语言
- 修复错别字或错误的书写格式
- 发 issue 讨论译法或书写格式
- 发 issue 讨论部署或协作流程上的问题

## 许可

本仓库以 [MIT 许可](LICENSE)发布。
