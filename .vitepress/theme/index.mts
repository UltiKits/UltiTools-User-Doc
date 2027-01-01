import {inBrowser, type Theme} from 'vitepress'
import DefaultTheme from 'vitepress/theme-without-fonts'
import {NolebaseInlineLinkPreviewPlugin} from '@nolebase/vitepress-plugin-inline-link-preview/client'
import vitepressNprogress from 'vitepress-plugin-nprogress'
import 'vitepress-plugin-nprogress/lib/css/index.css'
import '@nolebase/vitepress-plugin-highlight-targeted-heading/client/style.css'
import ModuleCard from './components/module/ModuleCard.vue'
import ModuleIcon from './components/module/ModuleIcon.vue'
import InstallCommand from './components/module/InstallCommand.vue'
import '@nolebase/vitepress-plugin-inline-link-preview/client/style.css'
import './styles/shell.css'
import './styles/prose.css'
import Layout from './Layout.vue'

// VitePress 1.6 only saves scrollPosition for cross-page navigation. Capture
// same-page jumps before its window click handler pushes the next entry.
function saveReadingPosition(event: MouseEvent) {
    if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    const link = event.target instanceof Element && event.target.closest('a[href]')
    if (!(link instanceof HTMLAnchorElement) || link.hasAttribute('target') || link.hasAttribute('download')) return
    if (link.origin === location.origin && link.pathname === location.pathname &&
        link.search === location.search && link.hash !== location.hash) {
        history.replaceState({...history.state, scrollPosition: window.scrollY}, '')
    }
}
if (inBrowser) {
    window.addEventListener('click', saveReadingPosition, true)
    import.meta.hot?.dispose(() => window.removeEventListener('click', saveReadingPosition, true))
}

export default {
    extends: DefaultTheme,
    Layout,
    enhanceApp(ctx) {
        vitepressNprogress(ctx)
        ctx.app.use(NolebaseInlineLinkPreviewPlugin)
        ctx.app.component('ModuleCard', ModuleCard)
        ctx.app.component('ModuleIcon', ModuleIcon)
        ctx.app.component('InstallCommand', InstallCommand)
    },
} satisfies Theme
