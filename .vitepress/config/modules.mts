// Shared by the home page, module index, navigation and pager.
function entry<const Name extends string>(name: Name, zh: string, en: string) {
    return { key: name.toLowerCase() as Lowercase<Name>, name, zh, en }
}

export const moduleGroups = [
    { key: 'server', zh: '服务器管理', en: 'Server management', items: [
        entry('UltiEssentials', '基础指令', 'Essentials'),
        entry('UltiWorlds', '多世界', 'Worlds'),
        entry('UltiCleaner', '自动清理', 'Cleanup'),
    ] },
    { key: 'communication', zh: '玩家交流', en: 'Communication', items: [
        entry('UltiMail', '游戏邮箱', 'Mail'),
        entry('UltiChat', '聊天频道', 'Chat'),
        entry('UltiSocial', '好友', 'Friends'),
    ] },
    { key: 'trading', zh: '交易与奖励', en: 'Trading & rewards', items: [
        entry('UltiTrade', '玩家交易', 'Trading'),
        entry('UltiKits', '礼包', 'Kits'),
        entry('UltiEconomy', '经济', 'Economy'),
    ] },
    { key: 'storage', zh: '物品与存储', en: 'Items & storage', items: [
        entry('UltiBackup', '背包备份', 'Backups'),
        entry('UltiRemoteBag', '随身仓库', 'Storage'),
        entry('UltiRecipe', '合成配方', 'Recipes'),
    ] },
    { key: 'interface', zh: '登录与界面', en: 'Login & interface', items: [
        entry('UltiLogin', '登录注册', 'Login'),
        entry('UltiMenu', '自定义菜单', 'Menus'),
        entry('UltiSideBar', '侧边栏', 'Sidebar'),
    ] },
]

export type ModuleKey = (typeof moduleGroups)[number]['items'][number]['key']
