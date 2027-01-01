import {readFileSync} from 'node:fs'
import {basename} from 'node:path'
import {webpSize} from '../../../config/screenshots.mts'

interface ImageFile {src: string, width: number, height: number}
declare const data: Record<string, ImageFile>
export {data}

// Read dimensions at build time so replacing a capture cannot shift the layout on load.
export default {
  watch: ['../../../../src/public/images/home/*.webp', '../../../../src/public/images/modules/gallery/*.webp'],
  load(files: string[]) {
    return Object.fromEntries(files.map(path => {
      const size = webpSize(readFileSync(path), true)
      if (!size?.[0] || !size[1]) throw new Error('Invalid WebP: ' + path)
      const src = path.slice(path.lastIndexOf('/images/'))
      return [basename(path, '.webp'), {src, width: size[0], height: size[1]}]
    }))
  },
}
