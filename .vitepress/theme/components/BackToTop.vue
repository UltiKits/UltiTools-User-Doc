<script setup lang="ts">
import {computed, onBeforeUnmount, onMounted, ref} from 'vue'
import {useData} from 'vitepress'

const {theme} = useData()
const visible = ref(false)
const label = computed(() => theme.value.returnToTopLabel || 'Return to top')

function update() {
  visible.value = window.scrollY > 300
}

function scrollToTop() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({top: 0, behavior: reduceMotion ? 'auto' : 'smooth'})
}

onMounted(() => {
  update()
  window.addEventListener('scroll', update, {passive: true})
})
onBeforeUnmount(() => window.removeEventListener('scroll', update))
</script>

<template>
  <button
    v-show="visible"
    type="button"
    class="back-to-top"
    :aria-label="label"
    :title="label"
    @click="scrollToTop"
  >
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
         stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 19V5M5 12l7-7 7 7"/>
    </svg>
  </button>
</template>

<style scoped>
.back-to-top {
  position: fixed;
  right: 24px;
  bottom: 24px;
  /* Below the sidebar and its backdrop on phones. */
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--vp-c-border);
  border-radius: 50%;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-elv);
}

.back-to-top:hover {
  color: var(--vp-c-brand-1);
}

@media print {
  .back-to-top {
    display: none;
  }
}
</style>
