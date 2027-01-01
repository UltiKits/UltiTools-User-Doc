import {sidebarGuideEN} from "./sidebar.en.mjs"
import {textEN} from "./text.en.mjs"

const localeEN = {
    en: {
        title: 'UltiTools User Manual',
        description: 'UltiTools - Next-Gen Paper Plugin Framework',
        label: 'English',
        lang: 'en-US',
        link: '/en/',
        themeConfig: {
            sidebar: {
                '/en/guide/': sidebarGuideEN,
            },
            ...textEN,
        }
    }
}

export {localeEN}
