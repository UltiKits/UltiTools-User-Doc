import {DefaultTheme} from "vitepress/theme"
import {supportLinks} from "./community.mts"

const socialEN: DefaultTheme.SocialLink[] = [
    {icon: 'github', link: 'https://github.com/UltiKits'},
    {icon: 'discord', link: supportLinks.discord},
]

export {socialEN}
