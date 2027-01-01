import {DefaultTheme} from "vitepress/theme"

const sidebarGuideEN: DefaultTheme.SidebarItem[] = [
    {
        text: 'Getting Started',
        items: [
            {text: 'Introduction', link: '/en/guide/introduction'},
            {text: 'Quick Start', link: '/en/guide/quick-start'},
            {text: 'Paper Server Setup', link: '/en/guide/paper-server'},
            {text: 'Compatibility', link: '/en/guide/compatibility'},
            {text: 'Upgrade from 6.x', link: '/en/guide/upgrade'},
            {text: 'Known Issues', link: '/en/guide/problem'},
            {text: 'FAQ', link: '/en/guide/q-a'},
            {text: 'Support UltiKits', link: '/en/guide/sponsor'},
            {text: 'Roadmap', link: '/en/guide/roadmap'},
        ]
    },
    {
        text: 'Essentials',
        items: [
            {text: 'Directory Structure', link: '/en/guide/essentials/directory-structure'},
            {text: 'Modules', link: '/en/guide/essentials/module'},
            {text: 'Configuration', link: '/en/guide/essentials/config'},
            {text: 'Player Settings Page', link: '/en/guide/essentials/player-settings'},
            {text: 'Web Panel', link: '/en/guide/essentials/restful-api'},
            {text: 'Account Binding', link: '/en/guide/essentials/account-bind'},
            {text: 'Database & Sync', link: '/en/guide/essentials/database'},
            {text: 'Permissions', link: '/en/guide/essentials/permission'},
            {text: 'Localization', link: '/en/guide/essentials/language'},
            {text: 'Troubleshooting', link: '/en/guide/essentials/troubleshoot'},
        ]
    },
    {
        text: 'Appendix',
        items: [
            {
                text: 'Material Names',
                link: 'https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/Material.html',
            },
            {
                text: 'YAML Basics',
                link: 'https://learnxinyminutes.com/yaml/'
            },
            {
                text: 'Color Codes',
                link: 'https://minecraft.wiki/w/Formatting_codes'
            },
            {
                text: 'Community & Support',
                link: '/en/community'
            }
        ]
    }
]

export {sidebarGuideEN}
