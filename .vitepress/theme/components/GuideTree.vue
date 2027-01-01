<script setup lang="ts">
import {nextTick, onMounted, ref, watch} from 'vue'
import {useManual} from '../navigation.mjs'
import ShellIcon from './ShellIcon.vue'

const manual = useManual()
const tree = ref<HTMLElement>()

function revealCurrent() {
  const link = tree.value?.querySelector<HTMLElement>('[aria-current]')
  const box = tree.value?.closest<HTMLElement>('.rail, dialog')
  if (!link || !box) return
  const group = link.closest('details')
  if (group) group.open = true
  const top = link.getBoundingClientRect().top - box.getBoundingClientRect().top
  if (top < 0 || top + link.offsetHeight > box.clientHeight)
    box.scrollTop += top - box.clientHeight / 2
}
onMounted(revealCurrent)
watch(() => manual.value.current, () => nextTick(revealCurrent))
defineExpose({revealCurrent})
</script>

<template>
  <nav ref="tree" class="guide-tree" :aria-label="manual.modules ? manual.catalog.text : manual.guide.text">
    <div v-if="manual.modules" class="guide-row">
      <a :href="manual.catalog.link" :aria-current="manual.catalog.link === manual.current ? 'page' : undefined">
        <ShellIcon name="box" />{{ manual.catalog.text }}
      </a>
    </div>
    <details v-for="(group, index) in manual.groups" :key="group.title" class="guide-node"
             :open="manual.modules || index < 2 || group.items.some(item => item.link === manual.current)">
      <summary><ShellIcon :name="group.icon" />{{ group.title }}<ShellIcon name="next" /></summary>
      <div class="guide-children">
        <div v-for="item in group.items" :key="item.link" class="guide-row">
          <a :href="item.link" :aria-current="item.link === manual.current ? 'page' : undefined">
            {{ item.text }}<small v-if="item.hint">{{ item.hint }}</small>
            <ShellIcon v-else-if="item.link.startsWith('https:')" name="out" />
          </a>
        </div>
      </div>
    </details>
  </nav>
</template>
