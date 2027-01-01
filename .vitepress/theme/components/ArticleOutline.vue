<script setup lang="ts">
import {computed, ref, watch} from 'vue'
import {useEventListener} from '@vueuse/core'
import {onContentUpdated, useData} from 'vitepress'
import ShellIcon from './ShellIcon.vue'

defineProps<{mobile?: boolean}>()
const {page, lang} = useData()
const label = computed(() => lang.value.startsWith('zh') ? '本页目录' : 'On this page')
const headings = computed(() => page.value.headers.flatMap(section => {
  // Keep version history and long FAQ lists out of the navigation.
  const steps = /quick-start\.md$/.test(page.value.relativePath)
  const commands = /命令|指令|权限|commands?|permissions?/i.test(section.title)
  return [section, ...section.children.filter(h => steps || commands || /^(权限|permissions?\b)/i.test(h.title))]
}))
const active = ref('')
const list = ref<HTMLElement>()
const rail = ref<HTMLElement>()
let targets: HTMLElement[] = []
function update() {
  const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
  const current = targets.findLast(h => h.getBoundingClientRect().top <= offset + 2)
  active.value = (current ?? targets[0])?.id ?? ''
}
onContentUpdated(() => {
  targets = headings.value.map(h => document.getElementById(h.slug)).filter((h): h is HTMLElement => !!h)
  update()
})
useEventListener('scroll', update, {passive: true})
useEventListener('resize', update)
watch(active, () => {
  const link = list.value?.querySelector<HTMLElement>('[aria-current]')
  const box = rail.value
  if (box && link && (link.offsetTop < box.scrollTop || link.offsetTop + link.offsetHeight > box.scrollTop + box.clientHeight))
    box.scrollTop = link.offsetTop - box.clientHeight / 2
}, {flush: 'post'})
</script>

<template>
  <details v-if="mobile && headings.length" class="local-outline shell-fly">
    <summary><ShellIcon name="toc" />{{ label }}</summary>
    <div class="items">
      <a v-for="item in headings" :key="item.slug" :href="item.link" :class="{sub: item.level === 3}"
         :aria-current="active === item.slug ? 'location' : undefined">{{ item.title }}</a>
    </div>
  </details>
  <aside v-if="!mobile && headings.length" ref="rail" class="toc">
    <strong><ShellIcon name="toc" />{{ label }}</strong>
    <nav ref="list" :aria-label="label">
      <a v-for="item in headings" :key="item.slug" :href="item.link" :class="{sub: item.level === 3}"
         :aria-current="active === item.slug ? 'location' : undefined">{{ item.title }}</a>
    </nav>
    <a class="to-start" href="#VPContent"><ShellIcon name="up" />{{ lang.startsWith('zh') ? '回到顶部' : 'Back to top' }}</a>
  </aside>
</template>
