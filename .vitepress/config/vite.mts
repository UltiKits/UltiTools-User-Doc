import {UserConfig} from "vitepress"

const viteConfig: UserConfig = {
    vite: {
        ssr: {
            noExternal: [
                '@nolebase/ui',
                '@nolebase/vitepress-plugin-enhanced-readabilities',
                '@nolebase/vitepress-plugin-highlight-targeted-heading',
                '@nolebase/vitepress-plugin-inline-link-preview',
            ],
        }
    }
}

export {viteConfig}
