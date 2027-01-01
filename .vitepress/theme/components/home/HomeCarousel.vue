<script setup lang="ts">
import {computed, inject, onMounted, ref} from 'vue'
import {useData} from 'vitepress'
import InlineText from './InlineText.vue'
import HomeShot from './HomeShot.vue'
import {rotation} from './rotation'

interface Slide {
  name: string
  alt: string
  tab?: string
  short?: string
  icon?: string
  text?: string
  note?: string
}
const props = defineProps<{group: string, label: string, slides: Slide[], dots?: boolean, vertical?: boolean}>()
const {lang} = useData()
const en = computed(() => lang.value.startsWith('en'))
const current = ref(0)
const paused = ref(false)
const action = computed(() => paused.value ? (en.value ? 'Resume slideshow' : '继续轮播') : (en.value ? 'Pause slideshow' : '暂停轮播'))
const stage = ref<HTMLElement>()
const root = ref<HTMLElement>()
const register = inject(rotation)!
let update = () => {}
let start: Touch | undefined
let hover = false
onMounted(() => {
  update = register({
    stage: stage.value!,
    next: () => move(1),
    blocked: () => paused.value || hover || !!start || root.value!.contains(document.activeElement),
  })
})

function move(delta: number) {
  current.value = (current.value + delta + props.slides.length) % props.slides.length
}
function keydown(event: KeyboardEvent) {
  const delta: Record<string, number> = {ArrowLeft: -1, ArrowRight: 1, Home: -current.value, End: props.slides.length - current.value - 1}
  if (props.vertical) Object.assign(delta, {ArrowUp: -1, ArrowDown: 1})
  if (!(event.key in delta)) return
  event.preventDefault()
  move(delta[event.key])
  document.getElementById(props.group + '-tab-' + current.value)?.focus()
}
function swipe(event: TouchEvent) {
  if (!start) return
  const end = event.changedTouches[0]
  const dx = end.clientX - start.clientX
  if (Math.abs(dx) > Math.max(42, 1.5 * Math.abs(end.clientY - start.clientY))) {
    if (event.cancelable) event.preventDefault()
    move(dx < 0 ? 1 : -1)
  }
  start = undefined
  update()
}
</script>

<template>
  <div ref="root" class="reel" role="group" :aria-label="label"
       @pointerenter="hover = $event.pointerType === 'mouse'; update()" @pointerleave="hover = false; update()">
    <slot />
    <div class="controls">
      <button class="motion" :aria-label="action" :title="action" @click="paused = !paused; update()">
        <ModuleIcon :name="paused ? 'play' : 'pause'" />
      </button>
      <button v-if="dots" class="step-prev" :aria-label="en ? 'Previous image' : '上一张'" @click="move(-1)"><ModuleIcon name="next" /></button>
      <div role="tablist" :aria-label="label" :aria-orientation="vertical ? 'vertical' : 'horizontal'" @keydown="keydown">
        <button v-for="(s, i) in slides" :id="group + '-tab-' + i" :key="s.name" role="tab"
                :aria-label="dots ? (en ? 'Image ' + (i+1) + ' of ' + slides.length : '第 ' + (i+1) + ' 张，共 ' + slides.length + ' 张') : s.short ? s.tab : undefined"
                :aria-controls="group + '-image-' + i" :aria-selected="current === i" :tabindex="current === i ? 0 : -1" @click="current = i">
          <ModuleIcon v-if="s.icon" :name="s.icon" />
          <span v-if="s.tab" :class="{'wide-word': s.short}">{{ s.tab }}<small v-if="s.text">{{ s.text }}</small></span>
          <span v-if="s.short" class="short-word">{{ s.short }}</span>
        </button>
      </div>
      <button v-if="dots" class="step-next" :aria-label="en ? 'Next image' : '下一张'" @click="move(1)"><ModuleIcon name="next" /></button>
    </div>
    <slot name="guide" />
    <div ref="stage" class="stage" @touchstart="start = $event.touches.length === 1 ? $event.touches[0] : undefined; update()"
         @touchend="swipe" @touchcancel="start = undefined; update()">
      <div v-for="(s, i) in slides" :id="group + '-image-' + i" :key="s.name" role="tabpanel"
           :aria-labelledby="group + '-tab-' + i" :aria-hidden="current !== i" :inert="current !== i">
        <HomeShot :name="s.name" :alt="s.alt" :first="dots && i === 0" />
        <p v-if="s.note" class="install-note"><InlineText :text="s.note" /></p>
      </div>
    </div>
  </div>
</template>
