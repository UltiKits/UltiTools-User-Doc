import {defineConfig} from 'vitepress'

import {localeZH} from "./config/locale.zh.mjs"
import {localeEN} from "./config/locale.en.mjs"
import {ensureFullHistory} from "./config/history.mjs"
import {viteConfig} from "./config/vite.mjs"
import {markdownConfig} from "./config/markdown.mjs"
import {hostname, transformHead, transformPageData} from "./config/seo.mjs"
import {themeConfig} from "./config/theme.mjs"

export default defineConfig({
    srcDir: 'src',
    cleanUrls: true,
    scrollOffset: {selector: '.anchor-offset', padding: 0},
    ignoreDeadLinks: false,
    lastUpdated: ensureFullHistory(),
    head: [['link', {rel: 'icon', href: '/favicon.ico'}]],
    sitemap: {hostname},
    locales: {...localeZH, ...localeEN},
    markdown: markdownConfig,
    themeConfig: themeConfig,
    transformPageData,
    transformHead,
    // VitePress leaves the app container empty in the shared 404 document.
    transformHtml(html, _id, {pageData}) {
        if (!pageData.isNotFound) return
        return html.replace('<body>', `<body>
          <noscript>
            <main class="lost">
              <div>404</div>
              <h1>页面不存在 · <span lang="en">Page not found</span></h1>
              <section>
                <a href="/">返回首页</a>
                <a href="/en/" lang="en">Go to homepage</a>
              </section>
            </main>
          </noscript>`)
    },
    ...viteConfig,
})
