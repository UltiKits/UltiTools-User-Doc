import {DefaultTheme} from "vitepress/theme"
import {tokenize} from "./search.mjs"

const themeConfig: DefaultTheme.Config = {
    search: {
        provider: 'local',
        options: {
            detailedView: true,
            miniSearch: {
                options: {tokenize}
            },
            locales: {
                root: {
                    translations: {
                        button: {
                            buttonText: '搜索文档',
                            buttonAriaLabel: '搜索文档'
                        },
                        modal: {
                            displayDetails: '显示详细列表',
                            backButtonTitle: '关闭搜索',
                            noResultsText: '无法找到相关结果',
                            resetButtonTitle: '清除查询条件',
                            footer: {
                                selectText: '选择',
                                selectKeyAriaLabel: '回车键',
                                navigateText: '切换',
                                navigateUpKeyAriaLabel: '上方向键',
                                navigateDownKeyAriaLabel: '下方向键',
                                closeText: '关闭',
                                closeKeyAriaLabel: 'Esc 键'
                            }
                        }
                    }
                }
            }
        }
    }
}

export {themeConfig}
