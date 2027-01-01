import type {MarkdownEnv, MarkdownRenderer} from 'vitepress'
import {moduleGroups} from './modules.mjs'

export function installName(name: string) {
    return name === 'UltiKits' ? 'ultikits.kits' : name
}

const runtime = new Map([
    ['UltiChat', 'UltiTools-Chat'], ['UltiEconomy', 'UltiTools-Economy'],
    ['UltiKits', 'UltiTools-Kits'], ['UltiMenu', 'UltiTools-Menu'],
])

// Keep the Markdown table as the source for descriptions, names and download links.
export function moduleCatalog(md: MarkdownRenderer) {
    md.core.ruler.push('module_catalog', ({tokens, env, Token}) => {
        const page = (env as MarkdownEnv).relativePath
        if (!/^(en\/)?module\/index\.md$/.test(page)) return
        const lang = page.startsWith('en/') ? 'en' : 'zh'
        const start = tokens.findIndex(t => t.type === 'table_open')
        const end = tokens.findIndex(t => t.type === 'table_close')
        if (start < 0 || end <= start) throw new Error(`${page}: missing module table`)
        const cells = tokens.slice(start, end).flatMap((t, i) => t.type === 'td_open' ? [tokens[start + i + 1]] : [])
        const rows = new Map<string, typeof cells>()
        for (let i = 0; i < cells.length; i += 4) {
            const row = cells.slice(i, i + 4)
            const name = row[0].children?.find(t => t.type === 'text')?.content
            if (!name || rows.has(name) || row.length !== 4) throw new Error(`${page}: invalid module row ${i / 4 + 1}`)
            rows.set(name, row)
        }

        const catalog = new Token('html_block', '', 0)
        const en = lang === 'en'
        const nav = moduleGroups.map(g => `<a href="#${g.key}">${md.utils.escapeHtml(g[lang])}</a>`)
        nav.push(en ? '<a href="#installation">Installation ↓</a>' : '<a href="#安装方式">安装方式 ↓</a>')
        catalog.content = `<nav class="catalog-nav">${nav.join('')}</nav>\n`
        for (const group of moduleGroups) {
            catalog.content += `<section class="module-group"><h3 id="${group.key}"><ModuleIcon name="${group.key}" />${md.utils.escapeHtml(group[lang])}</h3><div class="module-cards">`
            for (const {name, key} of group.items) {
                const row = rows.get(name)
                if (!row || row[2].children?.[0].content !== installName(name)) throw new Error(`${page}: check the install name for ${name}`)
                rows.delete(name)
                const download = row[3].children?.find(t => t.type === 'link_open')?.attrGet('href')
                if (!download?.startsWith('https://github.com/')) throw new Error(`${page}: missing download for ${name}`)
                catalog.content += `<ModuleCard module-key="${key}" name="${name}" install="${installName(name)}" runtime="${runtime.get(name) ?? ''}" download="${md.utils.escapeHtml(download)}">${md.renderer.renderInline(row[1].children ?? [], md.options, env)}</ModuleCard>\n`
            }
            catalog.content += '</div></section>\n'
        }
        if (rows.size) throw new Error(`${page}: ungrouped modules: ${[...rows.keys()]}`)
        tokens.splice(start, end - start + 1, catalog)
    })
}
