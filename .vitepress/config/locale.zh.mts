import {sidebarGuideZH} from "./sidebar.zh.mjs"
import {textCN} from "./text.zh.mjs"

const localeZH = {
    root: {
        title: 'UltiTools 使用手册',
        description: 'UltiTools - 新一代 Paper 基础插件',
        label: '简体中文',
        lang: 'zh-CN',
        themeConfig: {
            sidebar: {
                '/guide/': sidebarGuideZH,
            },
            ...textCN,
        }
    }
}

export {localeZH}
