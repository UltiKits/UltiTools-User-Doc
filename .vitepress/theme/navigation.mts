import {computed} from 'vue'
import {useData} from 'vitepress'
import {moduleGroups} from '../config/modules.mjs'
import {supportLinks} from '../config/community.mjs'

export interface Link {
    text: string
    link: string
    hint?: string
}

interface Group {
    title: string
    icon: string
    items: Link[]
}

export function useManual() {
    const {lang, page, theme} = useData()
    return computed(() => {
        const zh = lang.value.startsWith('zh')
        const language = zh ? 'zh' : 'en'
        const base = zh ? '/' : '/en/'
        const path = page.value.relativePath.replace(/^en\//, '').replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
        const modules = path.startsWith('module/')
        const quick = {text: zh ? '快速上手' : 'Quick start', link: base + 'guide/quick-start'}
        const guide = {text: zh ? '使用指南' : 'Guide', link: base + 'guide/introduction'}
        const catalog = {text: zh ? '模块总览' : 'Modules', link: base + 'module/'}
        const developer = {text: zh ? '开发文档' : 'Developer docs', link: 'https://dev.ultikits.com/' + (zh ? 'zh/' : '')}
        const panel = {text: zh ? '用户面板' : 'Web panel', link: 'https://panel.ultikits.com'}
        const community = {text: zh ? '社区与支持' : 'Community & support', link: base + 'community'}
        const social = [
            {text: 'GitHub', link: supportLinks.github},
            {text: 'Discord', link: supportLinks.discord},
            {text: zh ? 'QQ 群' : 'QQ group', link: supportLinks.qq},
        ]
        const groups: Group[] = modules
            ? moduleGroups.map((group, index) => ({
                title: group[language],
                icon: ['server', 'send', 'box', 'layers', 'user'][index],
                items: group.items.map(item => ({
                    text: item.name, link: catalog.link + item.key, hint: item[language],
                })),
            }))
            : theme.value.sidebar[base + 'guide/'].map((group: {text: string, items: Link[]}, index: number) => ({
                title: group.text, icon: ['book', 'layers', 'file'][index], items: group.items,
            }))
        const pages = groups.flatMap(group => group.items).filter(item => item.link.startsWith('/'))
        if (modules) pages.unshift(catalog)
        const current = base + path
        const parent = current === catalog.link ? {text: zh ? '首页' : 'Home', link: base}
            : modules ? catalog : guide
        const index = pages.findIndex(item => item.link === current)
        const active = modules ? catalog : current === quick.link ? quick : path.startsWith('guide/') ? guide : null
        return {
            zh, base, modules, groups, current, parent, quick, guide, catalog, developer, panel, community, social, active,
            nav: [quick, guide, catalog, developer],
            localeLink: (zh ? '/en/' : '/') + (page.value.isNotFound ? '' : path),
            previous: pages[index - 1], next: index < 0 ? undefined : pages[index + 1],
            article: pages[index]?.text ?? page.value.title,
        }
    })
}
