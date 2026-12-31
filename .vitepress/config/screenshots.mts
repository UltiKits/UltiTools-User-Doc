import {readFileSync} from "node:fs"
import {join} from "node:path"
import type {MarkdownEnv, MarkdownRenderer} from "vitepress"

const FOLDER = '/images/modules/'
const GALLERY = FOLDER + 'gallery/'

/** The size of a simple VP8 or VP8L WebP file, or undefined for any other file. */
function webpSize(file: Buffer, gallery: boolean): [number, number] | undefined {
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
            tokens.splice(index - 1, 3, figure)
        }
    })
}
