import {readFileSync} from 'node:fs'
import {basename} from 'node:path'

interface Shot {
    alt: string
    src: string
}

type Shots = Record<'en' | 'zh', Record<string, Shot[]>>
declare const data: Shots
export {data}

// Reuse the alternate text and URLs from the module pages, including the standalone recipe.
export default {
    watch: ['../../../../src/module/ulti*.md', '../../../../src/en/module/ulti*.md'],
    load(files: string[]): Shots {
        const shots: Shots = {zh: {}, en: {}}
        for (const path of files) {
            const locale = path.includes('/en/') ? 'en' : 'zh'
            const images = readFileSync(path, 'utf8').matchAll(/^!\[(.+?)\]\((\/images\/modules\/\S+) "/gm)
            shots[locale][basename(path, '.md')] = Array.from(images, ([, alt, src]) => ({alt, src}))
        }
        if (!shots.zh.ultimail?.length || !shots.en.ultimail?.length) throw new Error('Missing module images in ' + files.length + ' watched files')
        return shots
    },
}
