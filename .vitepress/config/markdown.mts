import {MarkdownOptions} from "vitepress"
import {InlineLinkPreviewElementTransform} from "@nolebase/vitepress-plugin-inline-link-preview/markdown-it"
import {moduleVersion} from "./module-version.mjs"
import {screenshots} from "./screenshots.mjs"
import {tableCells} from "./tables.mjs"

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
        md.use(InlineLinkPreviewElementTransform)
        md.use(tableCells)
        md.use(moduleVersion)
        md.use(screenshots)
    }
}

export {markdownConfig}
