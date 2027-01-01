<script setup lang="ts">
import {computed} from 'vue'
import {useData} from 'vitepress'
import {useManual} from '../navigation.mjs'
import ShellIcon from './ShellIcon.vue'

const m = useManual()
const {page, theme} = useData()
const date = computed(() => page.value.lastUpdated ? new Date(page.value.lastUpdated).toISOString().slice(0, 10) : undefined)
</script>

<template>
  <footer>
    <div class="doc-end">
      <a :href="theme.editLink.pattern.replace(':path', page.relativePath)">
        {{ theme.editLink.text || 'Edit this page on GitHub' }}<ShellIcon name="out" />
      </a>
      <span v-if="date">{{ m.zh ? '最后更新于' : 'Last updated' }} <time :datetime="date">{{ date }}</time></span>
    </div>
    <nav v-if="m.previous || m.next" class="pager" :aria-label="m.zh ? '翻页' : 'Pagination'">
      <a v-if="m.previous" :href="m.previous.link"><small>{{ m.zh ? '上一页' : 'Previous' }}</small>{{ m.previous.text }}</a>
      <a v-if="m.next" class="next" :href="m.next.link"><small>{{ m.zh ? '下一页' : 'Next' }}</small>{{ m.next.text }}</a>
    </nav>
    <a class="to-start" href="#VPContent"><ShellIcon name="up" />{{ m.zh ? '回到顶部' : 'Back to top' }}</a>
  </footer>
</template>
