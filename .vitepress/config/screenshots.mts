import {readFileSync} from "node:fs"
import {join} from "node:path"
import type {MarkdownEnv, MarkdownRenderer} from "vitepress"

const FOLDER = '/images/modules/'
const GALLERY = FOLDER + 'gallery/'

const labels: Record<string, string[]> = {
    'quick-start-queue': ['待安装', 'Queued'],
    'quick-loaded': ['已加载', 'Loaded'],
    'quick-first': ['打开菜单', 'Menu'],
    'ultibackup-1-timeline': ['时间线', 'Timeline'],
    'ultibackup-2-detail': ['备份详情', 'Details'],
    'ultibackup-3-preview': ['预览', 'Preview'],
    'ultieconomy-pay': ['付款人 Alex', 'Alex pays'],
    'ultieconomy-receive': ['收款人 Steve', 'Steve receives'],
    'ultiessentials-1-homes': ['家', 'Homes'],
    'ultiessentials-2-warps': ['地标', 'Warps'],
    'ultiessentials-3-hud': ['称号', 'Titles'],
    'ultikits-1-list': ['礼包列表', 'Kits'],
    'ultikits-2-content': ['礼包内容', 'Contents'],
    'ultikits-3-editor': ['编辑器', 'Editor'],
    'ultilogin-1-register': ['注册', 'Register'],
    'ultilogin-2-login': ['登录', 'Login'],
    'ultilogin-3-attempts': ['登录失败', 'Attempts'],
    'ultimail-1-inbox': ['收件箱', 'Inbox'],
    'ultimail-2-read': ['阅读邮件', 'Read'],
    'ultimail-3-attach': ['添加附件', 'Attach'],
    'ultimenu-1-main': ['主菜单', 'Main'],
    'ultimenu-2-sub': ['子菜单', 'Submenu'],
    'ultimenu-3-yaml': ['配置', 'YAML'],
    'ultiremotebag-1-list': ['仓库列表', 'Storage'],
    'ultiremotebag-2-open': ['打开仓库', 'Contents'],
    'ultiremotebag-3-buy': ['购买', 'Buy'],
    'ultisocial-1-list': ['好友列表', 'Friends'],
    'ultisocial-2-detail': ['好友名片', 'Profile'],
    'ultisocial-3-blocklist': ['黑名单', 'Blocklist'],
    'ultitrade-1-window': ['交易', 'Trade'],
    'ultitrade-2-review': ['核对', 'Review'],
    'ultitrade-3-request': ['请求', 'Request'],
    'ultitrade-offer': ['双方报价', 'Both offers'],
    'ultitrade-confirm': ['一方已确认', 'Alex confirms'],
    'ultiworlds-1-list': ['世界列表', 'Worlds'],
    'ultiworlds-2-teleport': ['传送', 'Teleport'],
    'ultiworlds-3-inventory': ['背包', 'Inventory'],
}

/** The size of a simple VP8 or VP8L WebP file, or undefined for any other file. */
export function webpSize(file: Buffer, gallery: boolean): [number, number] | undefined {
    if (gallery && file.toString('latin1', 8, 16) === 'WEBPVP8 ' && file.length >= 30 &&
        file.readUIntLE(23, 3) === 0x2a019d) {
        return [file.readUInt16LE(26) & 0x3fff, file.readUInt16LE(28) & 0x3fff]
    }
    if (file.length < 25 || file.toString('latin1', 8, 16) !== 'WEBPVP8L' || file[20] !== 0x2f) return
    const bits = file.readUInt32LE(21)
    return [(bits & 0x3fff) + 1, (bits >>> 14 & 0x3fff) + 1]
}

/**
 * Turns a paragraph with only `![alternative text](/images/modules/name.webp "caption")` into a figure.
 * In standalone screenshots the game draws one interface pixel as 3 x 3 pixels in these files. They are shown at two thirds of their
 * size, so that one interface pixel is exactly 2 x 2 CSS pixels.
 * The build fails when the file, the alternative text or the caption is missing.
 */
export function screenshots(md: MarkdownRenderer) {
    md.core.ruler.push('screenshots', ({tokens, env, Token}) => {
        const {path, relativePath} = env as MarkdownEnv
        for (let index = tokens.length - 2; index > 0; index--) {
            const image = tokens[index].children?.find(child =>
                child.type === 'image' && child.attrGet('src')?.startsWith(FOLDER))
            if (!image) continue
            const src = image.attrGet('src')!
            const caption = image.attrGet('title')
            if (tokens[index].children!.length !== 1 || tokens[index - 1].type !== 'paragraph_open' || !image.content || !caption) {
                throw new Error(`${relativePath}: ${src} needs its own paragraph, an alternative text and a caption`)
            }
            const gallery = src.startsWith(GALLERY)
            const size = webpSize(readFileSync(join(path.slice(0, -relativePath.length), 'public', src)), gallery)
            if (!size || !size[0] || !size[1]) throw new Error(`${relativePath}: ${src} is not a simple VP8 or VP8L WebP file`)

            const figure = new Token('html_block', '', 0)
            const alt = md.utils.escapeHtml(image.content)
            const url = md.utils.escapeHtml(src)
            const style = gallery ? '' : ` style="width: ${Math.round(size[0] * 2 / 3)}px"`
            const img = `<img src="${url}" alt="${alt}" width="${size[0]}" height="${size[1]}"${style} loading="lazy" decoding="async">`
            const content = gallery ? `<a href="${url}" target="_blank" rel="noopener">${img}</a>` : img
            figure.content = `<figure class="screenshot">${content}<figcaption>${md.utils.escapeHtml(caption)}</figcaption></figure>\n`
            if (gallery) figure.meta = {src}
            tokens.splice(index - 1, 3, figure)
        }
        // Interleave controls and figures so CSS can associate an arbitrary number of slides.
        let group = 0
        tokens.forEach((token, i) => {
            if (token.content.trim() !== '<div class="module-gallery">') return
            const figures = []
            for (let j = i + 1; tokens[j]?.meta?.src; j++) figures.push(tokens[j])
            if (figures.length < 2) return
            const en = relativePath.startsWith('en/')
            const name = `gallery-${++group}`
            token.content = `<div class="module-gallery" role="radiogroup" aria-label="${en ? 'Screenshots' : '游戏截图'}">\n`
            figures.forEach((figure, index) => {
                const key = figure.meta.src.slice(GALLERY.length).replace(/-(zh|en)\.webp$/, '')
                const label = labels[key]?.[en ? 1 : 0] ?? String(index + 1)
                const id = `${name}-${index}`
                figure.content = `<input type="radio" name="${name}" id="${id}"${index ? '' : ' checked'}><label for="${id}">${label}</label>` + figure.content
            })
        })
    })
}
