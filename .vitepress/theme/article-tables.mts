import {onContentUpdated, useData} from 'vitepress'
import {onMounted, onUnmounted} from 'vue'
import {useEventListener} from '@vueuse/core'

function addFilter(box: HTMLElement, table: HTMLTableElement, zh: boolean) {
    const rows = Array.from(table.tBodies[0]?.rows ?? [])
    if (rows.length < 5 || box.previousElementSibling) return
    const bar = document.createElement('div')
    bar.className = 'table-tools'
    const input = document.createElement('input')
    input.type = 'search'
    input.placeholder = zh ? '筛选本表' : 'Filter this table'
    input.setAttribute('aria-label', input.placeholder)
    const count = document.createElement('output')
    bar.append(input, count)
    box.before(bar)

    const entries = rows.map(row => ({
        row, text: row.textContent?.toLowerCase() ?? '',
        cells: row.querySelectorAll('.cell-content'),
    }))
    function filter() {
        const query = input.value.trim().toLowerCase()
        let found = 0
        for (const {row, text, cells} of entries) {
            const show = text.includes(query)
            if (show) found++
            row.classList.toggle('filtered', !show)
            // Keep matches discoverable via the browser's Find menu. A table
            // row cannot contain its own layout, so hide the block in each cell.
            cells.forEach(cell => {
                if (show) cell.removeAttribute('hidden')
                else cell.setAttribute('hidden', 'until-found')
            })
        }
        const total = query ? found + ' / ' + rows.length : String(found)
        count.textContent = zh ? total + ' 行' : total + (found === 1 && !query ? ' row' : ' rows')
    }
    input.addEventListener('input', filter)
    filter()
}

export function useArticleTables() {
    const {lang} = useData()
    let observer: ResizeObserver | undefined
    function setup() {
        observer?.disconnect()
        observer = new ResizeObserver(entries => {
            for (const {target} of entries) {
                const box = target.closest('.table-scroll')
                if (!box) continue
                if (box.scrollWidth > box.clientWidth) box.setAttribute('tabindex', '0')
                else box.removeAttribute('tabindex')
            }
        })
        document.querySelectorAll<HTMLElement>('main .vp-doc .table-scroll').forEach(box => {
            const table = box.querySelector('table')
            if (!table) return
            addFilter(box, table, lang.value.startsWith('zh'))
            observer?.observe(box)
            observer?.observe(table)
        })
    }
    function reset() {
        document.querySelectorAll<HTMLInputElement>('main .table-tools input').forEach(input => {
            if (!input.value) return
            input.value = ''
            input.dispatchEvent(new Event('input'))
        })
    }
    useEventListener('keydown', event => {
        if (event.key === 'Escape' || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'f')) reset()
    })
    useEventListener('hashchange', reset)
    useEventListener('popstate', reset)
    useEventListener('click', event => {
        if (event.target instanceof Element && event.target.closest('a[href*="#"]')) reset()
    })
    onMounted(() => {
        setup()
        document.addEventListener('beforematch', reset)
    })
    onContentUpdated(setup)
    onUnmounted(() => {
        observer?.disconnect()
        document.removeEventListener('beforematch', reset)
    })
}
