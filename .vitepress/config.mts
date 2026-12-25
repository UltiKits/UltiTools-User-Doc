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
    ignoreDeadLinks: false,
    lastUpdated: ensureFullHistory(),
    head: [['link', {rel: 'icon', href: '/favicon.ico'}]],
    sitemap: {hostname},
    locales: {...localeZH, ...localeEN},
    markdown: markdownConfig,
    themeConfig: themeConfig,
    transformPageData,
    transformHead,
    ...viteConfig,
})
