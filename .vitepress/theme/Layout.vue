<script setup lang="ts">
import {onMounted, ref, watch} from 'vue'
import {onContentUpdated, useData} from 'vitepress'
import {useEventListener} from '@vueuse/core'
import {VPHomeFeatures, VPHomeHero} from 'vitepress/theme-without-fonts'
import {NolebaseHighlightTargetedHeading} from '@nolebase/vitepress-plugin-highlight-targeted-heading/client'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import GuideTree from './components/GuideTree.vue'
import ArticleEnd from './components/ArticleEnd.vue'
import ArticleOutline from './components/ArticleOutline.vue'
import ShellIcon from './components/ShellIcon.vue'
import {useManual} from './navigation.mjs'
import {useArticleTables} from './article-tables.mjs'
import {useArticleCopy} from './article-copy.mjs'

const {page, frontmatter} = useData()
const m = useManual()
const start = ref<HTMLElement>()
const message = useArticleCopy()
useArticleTables()

function search() {
  document.querySelector<HTMLButtonElement>('#local-search button')?.click()
}

// VitePress measures the target before the next animation frame, sometimes
// before a collapsed section opens or a filter is cleared. Re-align after it.
function alignFragment(restorePosition = false) {
  const hash = location.hash
  if (!hash) return
  let target: HTMLElement | null
  try {
    target = document.getElementById(decodeURIComponent(hash.slice(1)))
  } catch {
    return
  }
  if (!target) return
  for (let node = target.parentElement; node; node = node.parentElement) {
    if (node instanceof HTMLDetailsElement) node.open = true
  }
  if (restorePosition) return
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (location.hash === hash && target?.isConnected) target.scrollIntoView({block: 'start'})
  }))
}
// VitePress restores a saved nonzero position after rendering the page.
function syncFragment() {
  alignFragment(!!history.state?.scrollPosition)
}
onMounted(() => alignFragment())
onContentUpdated(syncFragment)
useEventListener('hashchange', syncFragment)
useEventListener('popstate', syncFragment)
useEventListener('click', event => {
  const link = event.target instanceof Element && event.target.closest('a')
  if (!link || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  if (link.href === location.href && link.hash) {
    alignFragment()
    if (link.hash === '#VPContent') document.getElementById('VPContent')?.focus({preventScroll: true})
  }
})
watch(() => page.value.relativePath, () => start.value?.focus({preventScroll: true}), {flush: 'post'})
</script>

<template>
  <div class="Layout">
    <span ref="start" tabindex="-1" />
    <a class="shell-skip" href="#VPContent">{{ m.zh ? '跳到正文' : 'Skip to content' }}</a>
    <div class="anchor-offset" aria-hidden="true" />
    <SiteHeader />
    <main v-if="page.isNotFound" id="VPContent" class="lost" tabindex="-1">
      <div>404</div>
      <h1>{{ m.zh ? '页面不存在' : 'Page not found' }}</h1>
      <p>{{ m.zh ? '请检查网址，或在文档中搜索页面标题。' : 'Check the address or search for the page title.' }}</p>
      <section>
        <a :href="m.base"><ShellIcon name="back" />{{ m.zh ? '返回首页' : 'Home' }}</a>
        <button @click="search"><ShellIcon name="search" />{{ m.zh ? '搜索文档' : 'Search docs' }}</button>
      </section>
    </main>
    <main v-else-if="frontmatter.layout === 'home'" id="VPContent" tabindex="-1">
      <VPHomeHero v-if="frontmatter.hero" />
      <VPHomeFeatures v-if="frontmatter.features" />
      <Content />
    </main>
    <div v-else class="reader VPDoc with-sidebar" :class="{wide: frontmatter.wide}">
      <aside class="rail"><GuideTree /></aside>
      <main id="VPContent" tabindex="-1">
        <div class="trail">
          <a :href="m.parent.link">{{ m.parent.text }}</a>
          <ShellIcon name="next" /><span>{{ m.article }}</span>
          <ArticleOutline v-if="!frontmatter.wide" mobile />
        </div>
        <Content class="vp-doc" />
        <ArticleEnd />
      </main>
      <ArticleOutline v-if="!frontmatter.wide" />
    </div>
    <SiteFooter />
    <NolebaseHighlightTargetedHeading />
    <div role="status" class="toast">{{ message }}</div>
  </div>
</template>
