<script setup lang="ts">
import {computed} from 'vue'
import {useData} from 'vitepress'
import {moduleGroups} from '../../../config/modules.mts'
import HomeLogo from './HomeLogo.vue'
import HomeCarousel from './HomeCarousel.vue'
import HomeShot from './HomeShot.vue'
import InlineText from './InlineText.vue'
import NetworkDiagram from './NetworkDiagram.vue'
import {useRotation} from './rotation'
import './home.css'
import './layers.css'

useRotation()
const {lang, frontmatter: copy} = useData()
const en = computed(() => lang.value.startsWith('en'))
const locale = computed(() => en.value ? 'en' : 'zh')
const base = computed(() => en.value ? '/en' : '')
const guide = computed(() => base.value + '/guide/essentials/')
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
          <a class="btn" href="#install">{{ copy.game.install }} <ModuleIcon name="down" /></a>
          <a class="btn alt" :href="base + '/module/'"><ModuleIcon name="storage" /> {{ copy.game.modules }}</a>
        </div>
        <p class="free">{{ copy.game.note }}</p>
        <div class="game">
          <div class="game-intro">
            <h2>{{ copy.game.title }}</h2>
            <p class="lead"><span v-for="line in copy.game.intro.split('|')" :key="line">{{ line }}</span></p>
            <ul>
              <li v-for="item in copy.game.features" :key="item.icon">
                <ModuleIcon :name="item.icon" />
                <div>
                  <strong>{{ item.title }}</strong>
                  <p><span v-for="line in item.text.split('|')" :key="line">{{ line }}</span></p>
                </div>
              </li>
            </ul>
          </div>
          <HomeCarousel class="gallery" group="game" :label="copy.game.title" :slides="copy.game.slides" dots />
        </div>
      </div>
    </div>
    <section class="cloud-area">
      <div class="home-wrap">
        <div class="cloud-heading">
          <div>
            <h2><img src="/images/home/ulticloud.ico" class="uk" alt="" width="32" height="32" loading="lazy"><span>UltiCloud</span> {{ en ? 'web panel' : '网页面板' }}</h2>
            <p>{{ copy.cloud.intro }}</p>
          </div>
          <div class="links">
            <a class="btn" href="https://panel.ultikits.com">{{ copy.cloud.open }}<ModuleIcon name="out" /></a>
            <a class="more" :href="guide + 'account-bind'">{{ copy.cloud.link }}<ModuleIcon name="go" /></a>
          </div>
        </div>
        <HomeCarousel class="panel" group="cloud" label="UltiCloud" :slides="copy.cloud.slides" />
        <p class="tap-copy">{{ copy.cloud.tap }}</p>
        <div class="access">
          <p><InlineText :text="copy.cloud.login" /></p>
          <p>{{ copy.cloud.access }}{{ en ? ' ' : '' }}<a :href="guide + 'restful-api'">{{ copy.cloud.settings }}</a>{{ copy.cloud.schedule }}</p>
        </div>
      </div>
    </section>
    <HomeCarousel class="safety home-wrap" group="safety" :label="copy.safety.title" :slides="copy.safety.slides" vertical>
      <div class="intro">
        <h2>{{ copy.safety.title }}</h2>
        <p>{{ copy.safety.intro }}</p>
        <p class="scope">{{ copy.safety.limit }}</p>
        <a class="more" :href="guide + 'database#data-snapshots'">{{ copy.safety.restore }}<ModuleIcon name="go" /></a>
      </div>
      <template #guide>
        <a class="more" :href="base + '/module/ultibackup'">{{ copy.safety.guide }}<ModuleIcon name="go" /></a>
      </template>
    </HomeCarousel>
    <section class="home-wrap compact language">
      <div class="intro">
        <h2>{{ copy.language.title }}</h2>
        <p><InlineText :text="copy.language.intro" /></p>
        <a class="more" :href="guide + 'language'">{{ copy.language.guide }}<ModuleIcon name="go" /></a>
      </div>
      <div class="pair">
        <figure v-for="(code, i) in ['zh','en']" :key="code">
          <HomeShot name="ultiessentials-1-homes" :locale="code" :alt="copy.language.captions[i]" />
          <figcaption :lang="code">{{ i ? 'English' : '简体中文' }}</figcaption>
        </figure>
      </div>
    </section>
    <section class="home-wrap compact shared">
      <div class="intro">
        <h2>{{ copy.shared.title }}</h2>
        <p>{{ copy.shared.intro }}</p>
        <p class="aside">{{ copy.shared.limit }}</p>
        <a class="more" :href="guide + 'database'">{{ copy.shared.guide }}<ModuleIcon name="go" /></a>
      </div>
      <NetworkDiagram :label="copy.shared.label" :servers="copy.shared.servers" />
    </section>
    <section class="addons">
      <HomeCarousel class="compact home-wrap" group="install" :label="copy.addons.title" :slides="copy.addons.slides">
        <div class="intro">
          <h2>{{ copy.addons.title }}</h2>
          <p><InlineText :text="copy.addons.intro" /></p>
          <InstallCommand name="UltiMail" />
          <a class="more" :href="guide + 'module'">{{ copy.addons.guide }}<ModuleIcon name="go" /></a>
        </div>
      </HomeCarousel>
    </section>
    <section id="install" class="home-wrap setup" tabindex="-1">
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
          <p><InlineText :text="step.text" /></p>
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
    <section class="home-wrap support">
      <h2>{{ en ? 'Need help?' : '需要帮助？' }}</h2>
      <a v-for="(url, i) in help" :key="url" class="more" :href="base + url">{{ copy.help[i] }}<ModuleIcon name="go" /></a>
    </section>
  </div>
</template>
