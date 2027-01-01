<script setup lang="ts">
import {computed} from 'vue'
import {useData} from 'vitepress'
import {useMounted} from '@vueuse/core'
import {data} from './images.data'

const props = defineProps<{name: string, alt: string, locale?: string, first?: boolean}>()
const {lang, isDark} = useData()
const mounted = useMounted()
const key = computed(() => props.name + '-' + (props.locale || lang.value.split('-')[0]))
const original = computed(() => {
  const image = data[key.value]
  if (!image || !props.alt?.trim()) throw new Error('Missing image or description: ' + key.value)
  return image
})
const light = computed(() => data[key.value + '-light'])
const selected = computed(() => {
  const image = original.value
  return light.value && (!mounted.value || !isDark.value) ? light.value : image
})
</script>

<template>
  <a class="home-shot" :href="selected.src" target="_blank" rel="noopener">
    <picture>
      <!-- The saved site theme can differ from the OS. Let Vue select one file after hydration. -->
      <source v-if="light" media="(scripting: none)" :srcset="light.src">
      <img :src="light && !mounted ? undefined : selected.src" :width="selected.width" :height="selected.height"
           :alt="alt" :loading="first ? 'eager' : 'lazy'" :fetchpriority="first ? 'high' : 'auto'">
    </picture>
  </a>
</template>

<style>
.home-shot, .home-shot picture, .home-shot img { display: block; width: 100%; height: auto; border-radius: inherit }
.home-shot { cursor: zoom-in }
.vp-doc .home-shot { margin-block: 20px }
</style>
