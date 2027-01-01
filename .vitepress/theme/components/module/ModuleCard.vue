<script setup lang="ts">
import {computed} from 'vue'
import {useData} from 'vitepress'
import ModuleIcon from './ModuleIcon.vue'
import {data} from './shots.data'

const props = defineProps<{ moduleKey: string, name: string, install: string, runtime: string, download: string }>()
const {lang} = useData()
const en = computed(() => lang.value.startsWith('en'))
const shot = computed(() => {
  const shots = data[en.value ? 'en' : 'zh'][props.moduleKey]
  return props.moduleKey === 'ultiworlds' && shots[1] || shots[0]
})
</script>

<template>
  <div class="module-card">
    <a v-if="shot" class="cover" :class="moduleKey" :href="shot.src" target="_blank" rel="noopener">
      <img :src="shot.src" :alt="shot.alt" loading="lazy" decoding="async">
    </a>
    <div class="card-info">
      <a class="module-name" :href="(en ? '/en' : '') + '/module/' + moduleKey">{{ name }}<ModuleIcon name="go" /></a>
      <p><slot /></p>
      <div>{{ en ? 'Install' : '安装名' }} <code>{{ install }}</code></div>
      <div v-if="runtime">{{ en ? 'Runtime' : '运行名' }} <code>{{ runtime }}</code></div>
      <a class="download-link" :href="download" :aria-label="(en ? 'Download ' : '下载 ') + name">
        <ModuleIcon name="download" />{{ en ? 'Download latest' : '下载最新版' }}
      </a>
    </div>
  </div>
</template>

<style>
.vp-doc h2:has(+ .catalog-nav) {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip-path: inset(50%); padding: 0; margin: 0;
}
.catalog-nav { display: flex; flex-wrap: wrap; gap: 8px }
main .vp-doc .catalog-nav a:not(.header-anchor) {
  font-size: 14px; background: var(--wash); padding: 6px 12px; text-decoration: none;
  color: var(--link); border-radius: 6px; font-weight: 600;
}
main .vp-doc .catalog-nav a:last-child { background: var(--tint) }
.catalog-nav a:hover { box-shadow: inset 0 0 0 1px var(--link) }
main .vp-doc .module-group h3 {
  display: flex; align-items: center; gap: 10px; margin: 40px 0 16px; font-size: 22px;
}
.module-group svg { flex: none; color: var(--link) }
.module-cards { display: grid; gap: 18px }
.module-card { display: grid; grid-template-columns: 32% minmax(0, 1fr); gap: 12px; align-items: start; border-bottom: 1px solid var(--thin); padding-bottom: 12px }
.module-card .cover {
  display: block; width: 100%; aspect-ratio: 16/9; background: var(--wash);
  border-radius: var(--corner); border: 1px solid var(--thin); overflow: hidden; cursor: zoom-in;
}
.module-card .cover:hover { outline: 2px solid var(--link); outline-offset: 2px }
main .vp-doc .module-card .cover img { display: block; margin: 0; width: 100%; height: 100%; object-fit: contain }
.cover.ultirecipe img { padding: 5px }
.cover:is(.ultichat, .ulticleaner, .ultieconomy) img { transform-origin: 0 87%; transform: scale(2.1) }
.cover.ulticleaner img { transform: scale(2.45) }
.cover.ultieconomy img { transform: scale(2.65) }
.cover.ultichat:lang(en) img { transform: scale(1.32) }
.cover.ulticleaner:lang(en) img { transform: scale(1.55) }
.cover.ultisidebar img { transform-origin: 100% 39%; transform: scale(2.3) }
.card-info { grid-column: -2; display: flex; flex-direction: column; font-size: 13px; color: var(--muted); overflow-wrap: anywhere }
main .vp-doc .card-info a:not(.header-anchor) { display: flex; align-items: center; gap: 5px; text-decoration: none; font-weight: 650 }
main .vp-doc .card-info .module-name:not(.header-anchor) { font-size: 17px; color: var(--ink); justify-content: space-between; line-height: 1.4 }
main .vp-doc .card-info a:hover { text-decoration: underline }
main .vp-doc .card-info p { margin: 6px 0 9px; line-height: 1.6; color: var(--body); font-size: 14px }
main .vp-doc .card-info code { font-size: 13px; white-space: normal }
.card-info .download-link { margin-top: auto; padding: 10px 0 4px; font-size: 14px; width: fit-content }
@media (min-width: 580px) {
  .module-cards { grid-template-columns: repeat(2,minmax(0,1fr)) }
  .module-card { display: flex; flex-direction: column; border: 0; padding: 0 }
  .card-info { width: 100%; flex: auto }
  main .vp-doc .card-info .module-name:not(.header-anchor) { font-size: 20px }
}
@media (min-width: 768px) {
  .module-cards { grid-template-columns: repeat(3,minmax(0,1fr)); gap: 24px }
}
</style>
