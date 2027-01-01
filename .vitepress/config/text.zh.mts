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

}

export {textCN}
