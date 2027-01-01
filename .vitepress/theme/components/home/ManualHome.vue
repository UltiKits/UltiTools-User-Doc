<script setup lang="ts">
import {computed} from 'vue'
import {useData} from 'vitepress'
import {moduleGroups, type ModuleKey} from '../../../config/modules.mts'
import {installName} from '../../../config/module-catalog.mts'
import {data} from '../module/shots.data'
import HomeLogo from './HomeLogo.vue'
import './home.css'

interface Feature {
  key: ModuleKey
  image: number
  title: string
  text: string
  tab: string
}
const {lang, frontmatter: copy} = useData()
const en = computed(() => lang.value.startsWith('en'))
const locale = computed(() => en.value ? 'en' : 'zh')
const base = computed(() => en.value ? '/en' : '')
const icons: Partial<Record<ModuleKey, string>> = {ultimail: 'mail', ultitrade: 'trading', ultikits: 'gift', ultilogin: 'lock'}
const modules = moduleGroups.flatMap(g => g.items)
const features = computed(() => (copy.value.featured as Feature[]).map(f => {
  const item = modules.find(m => m.key === f.key)!
  return {...f, name: item.name, shot: data[locale.value][f.key][f.image - 1]}
}))
const steps = ['/guide/essentials/directory-structure', '/guide/essentials/module']
const help = ['/guide/upgrade', '/guide/essentials/troubleshoot', '/community']
</script>

<template>
  <div class="manual-home">
    <div class="hero">
      <div class="sky"></div>
      <div class="home-wrap">
        <HomeLogo />
        <p class="tagline">{{ copy.tagline }}</p>
        <div class="actions">
          <a class="btn" :href="base + '/guide/quick-start'">{{ en ? 'Quick start' : '快速上手' }} <ModuleIcon name="go" /></a>
          <a class="btn alt" :href="base + '/module/'"><ModuleIcon name="storage" /> {{ en ? 'Browse modules' : '浏览模块' }}</a>
        </div>
        <div class="showcase" role="radiogroup" :aria-label="en ? 'Featured modules' : '精选模块'">
          <template v-for="(f, index) in features" :key="f.key">
            <input :id="f.key" type="radio" name="featured" :value="f.key" :checked="index === 0">
            <label :for="f.key" :style="{'--column': index + 1}"><ModuleIcon :name="icons[f.key]" /> {{ f.tab }}</label>
            <div class="feature">
              <a class="screen" :href="f.shot.src" target="_blank" rel="noopener">
                <img :src="f.shot.src" :alt="f.shot.alt" width="1280" height="720"
                     :fetchpriority="index === 0 ? 'high' : 'auto'" :loading="index === 0 ? 'eager' : 'lazy'">
              </a>
              <div class="story">
                <h2>{{ en ? f.name : f.title }} <small>{{ en ? f.title : f.name }}</small></h2>
                <p>{{ f.text }}</p>
                <InstallCommand :name="installName(f.name)" />
                <a class="more" :href="base + '/module/' + f.key">
                  {{ en ? 'Read the ' + f.name + ' guide' : '查看 ' + f.name + ' 文档' }}<ModuleIcon name="go" />
                </a>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
    <section class="home-wrap setup">
      <div class="sectitle">
        <h2>{{ en ? 'Install UltiTools in three steps' : '三步装好 UltiTools' }}</h2>
        <a class="more" :href="base + '/guide/quick-start'">{{ en ? 'Full installation guide' : '完整安装指南' }}<ModuleIcon name="go" /></a>
      </div>
      <p class="req">
        {{ en ? 'The latest release requires ' : '最新版需要 ' }}<strong>Paper 26.3 build 258</strong>
        {{ en ? ' and ' : ' 和 ' }}<strong>Java 25</strong>{{ en ? '. Plain Spigot is unsupported.' : '，不支持纯 Spigot。' }}
        <a :href="base + '/guide/compatibility'">{{ en ? 'Check compatibility' : '查看兼容性' }}</a>
      </p>
      <ol class="steps">
        <li v-for="(step, i) in copy.steps" :key="step.title">
          <span aria-hidden="true">{{ i + 1 }}</span>
          <h3>{{ step.title }}</h3>
          <p><template v-for="(part, n) in step.text.split('`')" :key="n"><code v-if="n % 2">{{ part }}</code><template v-else>{{ part }}</template></template></p>
          <a class="more" :href="i ? base + steps[i - 1] : 'https://github.com/UltiKits/UltiTools-Reborn/releases/latest'">
            {{ step.link }}<ModuleIcon :name="i ? 'go' : 'out'" />
          </a>
        </li>
      </ol>
    </section>
    <section class="chooser">
      <div class="home-wrap">
        <div class="sectitle">
          <h2>{{ en ? 'Find a module by task' : '按用途找模块' }}</h2>
          <a class="more" :href="base + '/module/'">{{ en ? 'All 15 modules' : '全部 15 个模块' }}<ModuleIcon name="go" /></a>
        </div>
        <div class="groups">
          <div v-for="group in moduleGroups" :key="group.key">
            <h3><ModuleIcon :name="group.key" />{{ group[locale] }}</h3>
            <a v-for="item in group.items" :key="item.key" :href="base + '/module/' + item.key">
              <strong>{{ item[locale] }}</strong><small>{{ item.name }}</small><ModuleIcon name="next" />
            </a>
          </div>
        </div>
      </div>
    </section>
    <section class="home-wrap help">
      <div>
        <h2><ModuleIcon name="screen" />UltiPanel</h2>
        <p>{{ copy.panel }}</p>
        <a class="more" :href="base + '/guide/essentials/restful-api'">{{ en ? 'Connect your server' : '关联服务器' }}<ModuleIcon name="go" /></a>
        <a class="more" href="https://panel.ultikits.com">{{ en ? 'Open UltiPanel' : '打开面板' }}<ModuleIcon name="out" /></a>
      </div>
      <div>
        <h2>{{ en ? 'Need help?' : '需要帮助？' }}</h2>
        <a v-for="(url, i) in help" :key="url" class="more" :href="base + url">{{ copy.help[i] }}<ModuleIcon name="go" /></a>
      </div>
    </section>
  </div>
</template>
