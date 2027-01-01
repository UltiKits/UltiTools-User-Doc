import type {MarkdownEnv, MarkdownOptions} from "vitepress"
import {InlineLinkPreviewElementTransform} from "@nolebase/vitepress-plugin-inline-link-preview/markdown-it"
import {moduleVersion} from "./module-version.mjs"
import {screenshots} from "./screenshots.mjs"
import {tableCells} from "./tables.mjs"

const zhLabels = new Map([
    ['tip', '提示'], ['info', '注意'], ['warning', '警告'], ['danger', '危险'], ['details', '详情']
])

const markdownConfig: MarkdownOptions = {
    // The VitePress defaults show comments with less than 4.5:1 contrast.
    theme: {
        light: 'github-light-high-contrast',
        dark: 'github-dark-default'
    },
    headers: {level: [2, 3]},
    image: {
        lazyLoading: true
    },
    config(md) {
        md.core.ruler.push('zh_container_titles', ({tokens, env}) => {
            const page = (env as MarkdownEnv).relativePath
            if (!page || page.startsWith('en/')) return
            for (const token of tokens) {
                if (token.nesting !== 1 || !token.type.startsWith('container_')) continue
                // A bare container name means the author supplied no title.
                const label = zhLabels.get(token.info.trim())
                if (label) token.info += ' ' + label
            }
        })
        md.use(InlineLinkPreviewElementTransform)
        md.use(tableCells)
        md.use(moduleVersion)
        md.use(screenshots)
    }
}

export {markdownConfig}
