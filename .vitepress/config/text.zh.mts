import {DefaultTheme} from "vitepress/theme"

const textCN: DefaultTheme.Config = {

    footer: {
        message: '基于 MIT 许可发布',
        copyright: `版权所有 © 2019-${new Date().getFullYear()} UltiKits 开发团队`
    },

    editLink: {
        pattern: 'https://github.com/UltiKits/UltiTools-User-Doc/edit/master/src/:path',
        text: '在 GitHub 上编辑此页面'
    },

    docFooter: {
        prev: '上一页',
        next: '下一页'
    },

    outline: {
        level: 'deep',
        label: '页面导航'
    },

    lastUpdated: {
        text: '最后更新于',
    },

    notFound: {
        title: '页面不存在',
        quote: '地址可能写错了，或者页面已经移走。可以用上方的搜索查找。',
        linkLabel: '返回首页',
        linkText: '返回首页'
    },

    skipToContentLabel: '跳到正文',
    langMenuLabel: '多语言',
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式'
}

export {textCN}
