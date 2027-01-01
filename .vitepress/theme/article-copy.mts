import {onMounted, onUnmounted, ref} from 'vue'
import {useData} from 'vitepress'

export function useArticleCopy() {
    const {lang} = useData()
    const message = ref('')
    let timer: number
    async function copy(event: MouseEvent) {
        const button = event.target
        if (!(button instanceof Element && button.matches('main .vp-doc button.copy'))) return
        const code = button.parentElement?.querySelector('pre code')
        if (!code) return
        // The default window listener also handles this click, but has no failure notice.
        event.stopPropagation()
        const zh = lang.value.startsWith('zh')
        try {
            await navigator.clipboard.writeText(code.textContent ?? '')
            message.value = zh ? '已复制' : 'Copied'
        } catch {
            window.getSelection()?.selectAllChildren(code)
            message.value = zh ? '已选中代码，请手动复制' : 'Code selected. Copy it manually.'
        }
        clearTimeout(timer)
        timer = window.setTimeout(() => message.value = '', 2500)
    }
    onMounted(() => document.addEventListener('click', copy))
    onUnmounted(() => {
        clearTimeout(timer)
        document.removeEventListener('click', copy)
    })
    return message
}
