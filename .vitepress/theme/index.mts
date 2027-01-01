import DefaultTheme from "vitepress/theme"
import {h} from 'vue'
import {EnhanceAppContext, useData} from 'vitepress'

import {
    NolebaseEnhancedReadabilitiesMenu,
    NolebaseEnhancedReadabilitiesScreenMenu,
} from '@nolebase/vitepress-plugin-enhanced-readabilities/client'
import {NolebaseHighlightTargetedHeading,} from '@nolebase/vitepress-plugin-highlight-targeted-heading/client'
import {NolebaseInlineLinkPreviewPlugin,} from '@nolebase/vitepress-plugin-inline-link-preview/client'
import vitepressNprogress from 'vitepress-plugin-nprogress'

import 'vitepress-plugin-nprogress/lib/css/index.css'
import '@nolebase/vitepress-plugin-enhanced-readabilities/client/style.css'
import '@nolebase/vitepress-plugin-highlight-targeted-heading/client/style.css'
import ModuleCard from './components/module/ModuleCard.vue'
import ModuleIcon from './components/module/ModuleIcon.vue'
import InstallCommand from './components/module/InstallCommand.vue'
import '@nolebase/vitepress-plugin-inline-link-preview/client/style.css'
import './styles/main.css'

// @ts-ignore
import BackToTop from './components/BackToTop.vue'
// @ts-ignore
import Disclaimer from './components/Disclaimer.vue'

// noinspection JSUnusedGlobalSymbols
export default {
    ...DefaultTheme,
    Layout() {
        const {lang, frontmatter} = useData()

        return h(DefaultTheme.Layout, null, {
            'nav-bar-content-after': () => h(NolebaseEnhancedReadabilitiesMenu, {
                // The plugin names only the wrapping element. `label` names the button itself.
                label: lang.value.startsWith('zh') ? '阅读增强' : 'Reading options',
                'aria-label': undefined,
                role: undefined,
            }),
            'nav-screen-content-after': () => h(NolebaseEnhancedReadabilitiesScreenMenu),
            'layout-top': () => h(NolebaseHighlightTargetedHeading),
            // The theme hides its own footer on pages with a sidebar.
            'doc-after': () => h(Disclaimer),
            'layout-bottom': () => [frontmatter.value.layout === 'home' ? h(Disclaimer, {class: 'home'}) : null, h(BackToTop)],
        })
    },
    enhanceApp: (ctx: EnhanceAppContext) => {
        vitepressNprogress(ctx)
        ctx.app.use(NolebaseInlineLinkPreviewPlugin)
        ctx.app.component('ModuleCard', ModuleCard)
        ctx.app.component('ModuleIcon', ModuleIcon)
        ctx.app.component('InstallCommand', InstallCommand)
    },
}
