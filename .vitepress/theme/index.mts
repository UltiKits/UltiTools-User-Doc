import type {Theme} from 'vitepress'
import DefaultTheme from 'vitepress/theme-without-fonts'
import {NolebaseInlineLinkPreviewPlugin} from '@nolebase/vitepress-plugin-inline-link-preview/client'
import vitepressNprogress from 'vitepress-plugin-nprogress'
import 'vitepress-plugin-nprogress/lib/css/index.css'
import '@nolebase/vitepress-plugin-highlight-targeted-heading/client/style.css'
import '@nolebase/vitepress-plugin-inline-link-preview/client/style.css'
import './styles/shell.css'
import './styles/prose.css'
import Layout from './Layout.vue'

export default {
    extends: DefaultTheme,
    Layout,
    enhanceApp(ctx) {
        vitepressNprogress(ctx)
        ctx.app.use(NolebaseInlineLinkPreviewPlugin)
    },
} satisfies Theme
