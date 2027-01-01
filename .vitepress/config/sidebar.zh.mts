import {DefaultTheme} from "vitepress/theme"

const sidebarGuideZH: DefaultTheme.SidebarItem[] = [
    {
        text: '开始',
        items: [
            {text: '简介', link: '/guide/introduction'},
            {text: '快速上手', link: '/guide/quick-start'},
            {text: '搭建 Paper 服务器', link: '/guide/paper-server'},
            {text: '兼容性', link: '/guide/compatibility'},
            {text: '从 6.x 升级', link: '/guide/upgrade'},
            {text: '已知问题', link: '/guide/problem'},
            {text: '常见问答', link: '/guide/q-a'},
            {text: '支持UltiKits', link: '/guide/sponsor'},
            {text: '路线图', link: '/guide/roadmap'},
        ]
    },
    {
        text: '基础',
        items: [
            {text: '目录结构', link: '/guide/essentials/directory-structure'},
            {text: '功能模块', link: '/guide/essentials/module'},
            {text: '配置文件', link: '/guide/essentials/config'},
            {text: '个人设置页', link: '/guide/essentials/player-settings'},
            {text: '网页面板', link: '/guide/essentials/restful-api'},
            {text: '账号绑定', link: '/guide/essentials/account-bind'},
            {text: '数据库与多端同步', link: '/guide/essentials/database'},
            {text: '权限与LuckPerms', link: '/guide/essentials/permission'},
            {text: '自定义语言与国际化', link: '/guide/essentials/language'},
            {text: '故障排除', link: '/guide/essentials/troubleshoot'},
        ]
    },
    {
        text: '附录',
        items: [
            {
                text: '物品名称表',
                link: 'https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html',
            },
            {
                text: 'YAML 快速上手',
                link: 'https://www.runoob.com/w3cnote/yaml-intro.html'
            },
            {
                text: '颜色代码表',
                link: 'https://minecraft.fandom.com/zh/wiki/%E6%A0%BC%E5%BC%8F%E5%8C%96%E4%BB%A3%E7%A0%81'
            },
            {
                text: '社区与支持',
                link: '/community'
            }
        ]
    }
]

export {sidebarGuideZH}
