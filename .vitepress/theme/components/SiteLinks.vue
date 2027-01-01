<script setup lang="ts">
import {useData} from 'vitepress'
import {useMounted} from '@vueuse/core'
import {useManual} from '../navigation.mjs'
import ShellIcon from './ShellIcon.vue'

const {isDark, hash, page} = useData()
const mounted = useMounted()
const m = useManual()
</script>

<template>
  <nav class="shell-links" :aria-label="m.zh ? '主导航' : 'Main'">
    <a v-for="item in m.nav" :key="item.link" :href="item.link"
       :aria-current="item.link === m.active?.link ? 'location' : undefined">
      {{ item.text }}<ShellIcon v-if="item.link === m.developer.link" name="out" />
    </a>
    <details class="shell-fly">
      <summary>{{ m.zh ? '社区' : 'Community' }}<ShellIcon name="down" /></summary>
      <div class="community-links">
        <a :href="m.community.link">{{ m.community.text }}</a>
        <a v-for="item in m.social" :key="item.link" :href="item.link">{{ item.text }}<ShellIcon name="out" /></a>
      </div>
    </details>
  </nav>
  <div class="shell-settings">
    <a class="site-locale" :href="m.localeLink + (mounted && !page.isNotFound ? hash : '')"
       :aria-label="m.zh ? 'English' : '简体中文'">
      <ShellIcon name="lang" /><span>{{ m.zh ? 'English' : '简体中文' }}</span>
    </a>
    <button class="shell-theme" :aria-label="m.zh ? '深色模式' : 'Dark mode'" :aria-pressed="isDark" @click="isDark = !isDark">
      <ShellIcon name="moon" /><ShellIcon name="sun" />
    </button>
    <a class="site-portal" :href="m.panel.link">{{ m.panel.text }}<ShellIcon name="out" /></a>
  </div>
</template>
