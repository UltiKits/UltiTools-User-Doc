import {readFileSync} from "node:fs"
import {join} from "node:path"
import type {HeadConfig, PageData, SiteConfig, TransformContext} from "vitepress"

export const hostname = 'https://doc.ultikits.com'

const MAX_LENGTH = 160

function plainText(markdown: string): string {
    return markdown
        .replace(/!\[[^\]]*]\([^)]*\)/g, '')
        .replace(/\[([^\]]+)]\([^)]*\)/g, '$1')
        .replace(/<[^>]+>/g, '')
        .replace(/\s*\{#[^}]+}\s*$/, '')
        .replace(/[*`]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
}

function shorten(text: string): string {
    if (text.length <= MAX_LENGTH) return text
    const cut = text.slice(0, MAX_LENGTH)
    const sentence = Math.max(cut.lastIndexOf('。'), cut.lastIndexOf('. '))
    if (sentence > MAX_LENGTH / 3) return cut.slice(0, sentence + 1)
    // Do not end in the middle of an English word.
    return cut.replace(/\s\S*$/, '').replace(/[\s,，、;；:：]+$/, '') + '…'
}

/** The page's opening paragraph, or its title and section headings (or first step) if it has none. */
function describe(source: string, title: string): string {
    const body = source
        .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
        .replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
        .replace(/^ *(```|~~~)[\s\S]*?^ *\1 *$/gm, '')
        .replace(/^:::[\s\S]*?^::: *$/gm, '')
    const [opening] = body.split(/^## /m)
    const paragraph = opening
        .split(/\r?\n\s*\r?\n/)
        .map((block) => block.trim())
        .find((block) => block && !/^([#|>!<]|[-*+] |\d+\. )/.test(block))
    if (paragraph) return shorten(plainText(paragraph))

    const sections = [...body.matchAll(/^## +(.+)$/gm)].map((match) => plainText(match[1]))
    const firstStep = body.match(/^(?:[-*+]|\d+\.) +(.+)$/m)?.[1] ?? ''
    const chinese = /\p{Script=Han}/u.test(title)
    const summary = sections.join(chinese ? '、' : ', ') || plainText(firstStep)
    return shorten([title, summary].filter(Boolean).join(chinese ? '：' : ': '))
}

/** A `description` in the front matter always wins. */
export function transformPageData(pageData: PageData, {siteConfig}: {siteConfig: SiteConfig}) {
    if (pageData.description || pageData.frontmatter.layout === 'home') return
    const source = readFileSync(join(siteConfig.srcDir, pageData.filePath), 'utf8')
    return {description: describe(source, pageData.title)}
}

export function transformHead({pageData, title, description, siteData}: TransformContext): HeadConfig[] {
    if (pageData.isNotFound) return []
    const url = `${hostname}/${pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')}`
    const og = (property: string, content: string): HeadConfig => ['meta', {property: `og:${property}`, content}]
    return [
        ['link', {rel: 'canonical', href: url}],
        og('type', pageData.frontmatter.layout === 'home' ? 'website' : 'article'),
        og('url', url),
        og('title', title),
        og('description', description),
        og('site_name', siteData.title),
        og('locale', siteData.lang.replace('-', '_')),
        ['meta', {name: 'twitter:card', content: 'summary'}],
    ]
}
