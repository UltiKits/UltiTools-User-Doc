import {onMounted, onUnmounted} from 'vue'

// VitePress 1.6 teleports local search to body and focuses its input before
// activating its focus trap. Restore the opener when that subtree disappears.
export function useSearchDialog() {
    let observer: MutationObserver | undefined
    let opener: HTMLElement | null = null
    function remember(event: FocusEvent) {
        if (!(event.target instanceof HTMLElement)) return
        const box = event.target.closest('.VPLocalSearchBox')
        if (!box) {
            opener = event.target
            return
        }
        if (observer) return
        box.setAttribute('role', 'dialog')
        box.setAttribute('aria-modal', 'true')
        box.removeAttribute('aria-expanded')
        box.removeAttribute('aria-haspopup')
        const trigger = opener ?? document.querySelector<HTMLElement>('#local-search button')
        observer = new MutationObserver(() => {
            if (box.isConnected) return
            observer?.disconnect()
            observer = undefined
            if (document.activeElement === document.body) trigger?.focus({preventScroll: true})
        })
        observer.observe(document.body, {childList: true})
    }
    onMounted(() => document.addEventListener('focusin', remember))
    onUnmounted(() => {
        document.removeEventListener('focusin', remember)
        observer?.disconnect()
    })
}
