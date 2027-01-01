import type {MarkdownEnv, MarkdownRenderer} from 'vitepress'
import {moduleGroups} from './modules.mjs'
import {installName, moduleCatalog} from './module-catalog.mjs'

const MODULE_PAGE = /^(en\/)?module\/(?!index\.md$|ultibot\.md$)([^/]+)\.md$/
const RELEASE = /^v(\d+\.\d+\.\d+) \(\d{4}-\d{2}-\d{2}\)$/
const INSTALL = /^(安装方式|安装|Installation)$/
const FRAMEWORK_VERSION = /(UltiTools(?:-API)?|本模块需要|this module needs)\s+(\d+\.\d+\.\d+)/gi
const REQUIREMENT = /(?:^|[。.]\s*)(?:(?:Ulti\w+(?: \d+\.x)?|本模块|this module)\s*)?(?:需要|先安装|requires|needs|you need|install)\s*$/i
const OR_LATER = /^\s+(?:或更高版本|or later)(?=$|[。，；,.;)）]|\s+first\b)/i

export function moduleVersion(md: MarkdownRenderer) {
    md.use(moduleCatalog)
    md.core.ruler.push('module_version', ({tokens, env, Token}) => {
        const page = (env as MarkdownEnv).relativePath
        const match = page?.match(MODULE_PAGE)
        if (!match) return
        const en = !!match[1]
        const item = moduleGroups.flatMap(g => g.items).find(m => m.key === match[2])
        const headings = tokens.flatMap((t, i) => t.type === 'heading_open'
            ? [{i, tag: t.tag, id: t.attrGet('id'), text: tokens[i + 1].content}] : [])
        const title = headings.find(h => h.tag === 'h1')
        const sections = headings.filter(h => h.tag === 'h2')
        const changelog = sections.find(h => h.text === (en ? 'Changelog' : '更新日志'))
        const endOf = (i: number) => sections.find(h => h.i > i)?.i ?? tokens.length
        if (!changelog) throw new Error(`${page}: missing changelog`)
        const end = endOf(changelog.i)
        const releases = headings.filter(h => h.tag === 'h3' && h.i < end && h.i > changelog.i)
        const version = releases[0]?.text.match(RELEASE)?.[1]
        if (!version || !title || !item) {
            throw new Error(`${page}: missing module, title or first changelog entry "### vX.Y.Z (YYYY-MM-DD)"`)
        }
        const block = (content: string) => Object.assign(new Token('html_block', '', 0), {content: content + '\n'})

        // Only explicit minimums in introductory and installation paragraphs count.
        const install = sections.find(h => INSTALL.test(h.text))
        const minimums = new Set<string>()
        let uncertain = false
        tokens.forEach((token, i) => {
            if (token.type !== 'inline' || tokens[i - 1]?.type !== 'paragraph_open') return
            if (i >= sections[0].i && !(install && i > install.i && i < endOf(install.i))) return
            const text = token.children?.filter(t => t.type === 'text').map(t => t.content).join('') ?? ''
            // A differently worded requirement can coexist with an older installation step.
            for (const m of text.matchAll(FRAMEWORK_VERSION)) {
                const prefix = text.slice(0, m.index)
                const suffix = text.slice(m.index + m[0].length)
                const explicit = !/^UltiTools/i.test(m[1]) || REQUIREMENT.test(prefix) ||
                    (!prefix && /^\*\*UltiTools\*\*/i.test(token.content))
                if (explicit && OR_LATER.test(suffix)) minimums.add(m[2])
                else uncertain = true
            }
        })
        const requirement = !uncertain && minimums.size === 1 ? `<span>${en ? 'Requires' : '需要'} UltiTools ${[...minimums][0]}+</span>` : ''
        const link = (pattern: RegExp, label: string) => {
            const h = headings.find(h => h.i <= changelog.i && /h[23]/.test(h.tag) && pattern.test(h.text))
            return h?.id ? `<a href="#${md.utils.escapeHtml(h.id)}">${label}</a>` : ''
        }
        const jumps = [
            link(/^(命令列表|命令|Commands)$/, en ? 'Commands' : '命令'),
            link(/^(权限节点|权限|Permissions)$/, en ? 'Permissions' : '权限'),
            link(/^(配置文件|配置|Configuration)$/, en ? 'Configuration' : '配置'),
            link(/^(更新日志|Changelog)$/, en ? 'Changelog' : '更新日志'),
        ]
        // Insert back to front so the original heading positions remain valid.
        if (releases.length > 1) {
            const count = releases.length - 1
            const label = en ? `Earlier releases (${count})` : `历史版本（${count}）`
            tokens.splice(end, 0, block('</details>'))
            tokens.splice(releases[1].i, 0, block(`<details class="older-releases"><summary>${label}</summary>`))
        }
        // The anchor plug-in has already assigned the original title ID.
        const parts = tokens[title.i + 1].children
        const first = parts?.[0]
        if (first?.type === 'text' && first.content.startsWith(item.name + ' - ')) {
            // VitePress derives page titles from text tokens and ignores inline HTML.
            const subtitle = first.content.slice(item.name.length)
            first.content = item.name
            parts!.splice(1, 0,
                Object.assign(new Token('html_inline', '', 0), {content: '<span class="module-subtitle">'}),
                Object.assign(new Token('text', '', 0), {content: subtitle}),
                Object.assign(new Token('html_inline', '', 0), {content: '</span>'}))
        }
        const intro = tokens.findIndex((t, i) => i > title.i && t.type === 'paragraph_close')
        tokens.splice(intro >= 0 ? intro + 1 : title.i + 3, 0, block(`<div class="module-install"><InstallCommand name="${installName(item.name)}" />${link(INSTALL, en ? 'Installation ↓' : '安装说明 ↓')}</div>
<nav class="module-jumps">${jumps.join('')}</nav>`))
        tokens.splice(title.i + 3, 0, block(`<div class="module-meta"><a href="#${releases[0].id}">v${version}</a>${requirement}</div>`))
    })
}
