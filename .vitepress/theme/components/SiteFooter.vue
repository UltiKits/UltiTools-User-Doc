<script setup lang="ts">
import {computed} from 'vue'
import {useData} from 'vitepress'
import {useManual} from '../navigation.mjs'
import ShellIcon from './ShellIcon.vue'
import Disclaimer from './Disclaimer.vue'

const {theme} = useData()
const manual = useManual()
const columns = computed(() => {
  const {zh, base, quick, catalog, developer, panel, social} = manual.value
  return [
    {title: zh ? '开始使用' : 'Getting started', links: [
      quick, catalog, {text: zh ? '升级指南' : 'Upgrade guide', link: base + 'guide/upgrade'},
    ]},
    {title: zh ? '服务器管理' : 'Server resources', links: [
      panel, {text: zh ? '故障排除' : 'Troubleshooting', link: base + 'guide/essentials/troubleshoot'}, developer,
    ]},
    {title: zh ? '社区与支持' : 'Community', links: social},
  ]
})
</script>

<template>
  <footer class="site-footer">
    <div class="footer-links">
      <div>
        <strong><ShellIcon name="mark" />UltiTools {{ manual.zh ? '使用手册' : 'User Manual' }}</strong>
        <p>{{ theme.footer.message }}</p>
        <p>{{ theme.footer.copyright }}</p>
      </div>
      <section v-for="column in columns" :key="column.title">
        <h2>{{ column.title }}</h2>
        <a v-for="item in column.links" :key="item.link" :href="item.link">
          {{ item.text }}<ShellIcon v-if="item.link.startsWith('https:')" name="out" />
        </a>
      </section>
    </div>
    <Disclaimer />
  </footer>
</template>
