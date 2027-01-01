<script setup lang="ts">
import {ref, watch} from 'vue'
import {VPNavBarSearch} from 'vitepress/theme-without-fonts'
import {useEventListener} from '@vueuse/core'
import {useManual} from '../navigation.mjs'
import {useSearchDialog} from '../search-dialog.mjs'
import ShellIcon from './ShellIcon.vue'
import GuideTree from './GuideTree.vue'
import SiteLinks from './SiteLinks.vue'

useSearchDialog()
const m = useManual()
const drawer = ref<HTMLDialogElement>()
const trigger = ref<HTMLButtonElement>()
const tree = ref<InstanceType<typeof GuideTree>>()

function open() {
  drawer.value?.showModal()
  tree.value?.revealCurrent()
}

function dismiss(event?: Event) {
  document.querySelectorAll<HTMLDetailsElement>('.shell-fly[open]').forEach(menu => {
    if (event?.target instanceof Element && menu.contains(event.target)) {
      // Focusing a link precedes activation by mouse, touch or keyboard.
      if (event.type === 'focusin' || (event.type === 'click' && !event.target.closest('a'))) return
    }
    menu.open = false
    if (event?.type === 'keydown') menu.querySelector('summary')?.focus()
  })
}
watch(() => m.value.current, () => {
  drawer.value?.close()
  dismiss()
})
useEventListener('click', dismiss)
useEventListener('focusin', dismiss)
useEventListener('keydown', event => {
  if (event.key === 'Escape') dismiss(event)
  if (event.key === '/' || (event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey))) drawer.value?.close()
})
useEventListener('resize', () => {
  if (window.matchMedia('(min-width: 960px)').matches) drawer.value?.close()
})
</script>

<template>
  <header class="site-header">
    <div class="mast">
      <a class="site-brand" :href="m.base"><ShellIcon name="mark" />UltiTools <span>{{ m.zh ? '使用手册' : 'User Manual' }}</span></a>
      <SiteLinks />
      <VPNavBarSearch />
      <button ref="trigger" class="site-menu" aria-haspopup="dialog" :aria-label="m.zh ? '菜单' : 'Menu'" @click="open">
        <ShellIcon name="menu" />
      </button>
    </div>
  </header>
  <dialog ref="drawer" class="site-drawer" :aria-label="m.zh ? '菜单' : 'Menu'"
          @click="($event.target as Element).closest('a') && drawer?.close()"
          @click.self="$event.clientX < drawer!.getBoundingClientRect().left && drawer?.close()"
          @close="trigger?.focus({preventScroll: true})">
    <div class="drawer-head">
      <strong>{{ m.zh ? '菜单' : 'Menu' }}</strong>
      <button autofocus :aria-label="m.zh ? '关闭菜单' : 'Close menu'" @click="drawer?.close()"><ShellIcon name="close" /></button>
    </div>
    <SiteLinks />
    <GuideTree ref="tree" />
  </dialog>
</template>
