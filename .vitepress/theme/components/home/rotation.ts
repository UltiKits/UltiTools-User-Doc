import {onMounted, onUnmounted, provide, watch, type InjectionKey} from 'vue'
import {useDocumentVisibility, useEventListener, usePreferredReducedMotion} from '@vueuse/core'

interface Gallery {
  stage: HTMLElement
  next: () => void
  blocked: () => boolean
}
export const rotation: InjectionKey<(gallery: Gallery) => () => void> = Symbol('rotation')

export function useRotation() {
  const galleries = new Set<Gallery>()
  const motion = usePreferredReducedMotion()
  let timer: number
  let active: Gallery | undefined

  function visible() {
    if (document.hidden || motion.value === 'reduce' || document.querySelector('dialog[open], .VPLocalSearchBox')) return
    const top = document.querySelector('.site-header')!.getBoundingClientRect().bottom
    let best: Gallery | undefined
    let max = 0
    for (const gallery of galleries) {
      const rect = gallery.stage.getBoundingClientRect()
      const height = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, top)
      if (height > max && height >= Math.min(rect.height, innerHeight - top) / 2) {
        max = height
        best = gallery
      }
    }
    return best && !best.blocked() ? best : undefined
  }

  function update() {
    const next = visible()
    if (active === next) return
    window.clearInterval(timer)
    active = next
    if (next) timer = window.setInterval(() => {
      if (visible() === next) next.next()
      else update()
    }, 6000)
  }

  provide(rotation, gallery => {
    galleries.add(gallery)
    return update
  })
  onMounted(update)
  watch([motion, useDocumentVisibility()], update)
  useEventListener(['scroll', 'resize', 'focusin', 'focusout'], update)
  onUnmounted(() => window.clearInterval(timer))
}
