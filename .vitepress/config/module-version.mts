import type {MarkdownEnv, MarkdownRenderer} from "vitepress"

const MODULE_PAGE = /^(en\/)?module\/(?!index\.md$|ultibot\.md$)[^/]+\.md$/
const RELEASE = /^v(\d+\.\d+\.\d+) \(\d{4}-\d{2}-\d{2}\)$/

/**
 * Adds a line with the module version below the title of a module page. The version comes from the
 * first release in the page's changelog. The build fails when it cannot be found.
 */
export function moduleVersion(md: MarkdownRenderer) {
    md.core.ruler.push('module_version', ({tokens, env, Token}) => {
        const page = (env as MarkdownEnv).relativePath
        const match = page?.match(MODULE_PAGE)
        if (!match) return

        const heading = (from: number, tag: string) =>
            tokens.findIndex((token, index) => index >= from && token.type === 'heading_open' && token.tag === tag)
        const changelog = tokens.findIndex((token, index) =>
            token.type === 'heading_open' && token.tag === 'h2' &&
            tokens[index + 1].content === (match[1] ? 'Changelog' : '更新日志'))
        const release = changelog < 0 ? -1 : heading(changelog, 'h3')
        const version = release < 0 ? undefined : tokens[release + 1].content.match(RELEASE)?.[1]
        const title = heading(0, 'h1')
        if (!version || title < 0) {
            throw new Error(`${page}: no title, or the changelog does not start with "### vX.Y.Z (YYYY-MM-DD)"`)
        }

        const line = new Token('html_block', '', 0)
        line.content = `<p class="module-version">${match[1] ? `This page describes version ${version}.` : `本页按 ${version} 版编写。`}</p>\n`
        tokens.splice(title + 3, 0, line)
    })
}
