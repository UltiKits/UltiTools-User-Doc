<script setup lang="ts">
import '../../styles/tokens.css'
import {ref, onUnmounted} from 'vue'
import {useData} from 'vitepress'
import ModuleIcon from './ModuleIcon.vue'
import './modules.css'

defineProps<{ name: string }>()
const {lang} = useData()
const code = ref<HTMLElement>()
const status = ref('')
let timer: ReturnType<typeof setTimeout>
onUnmounted(() => clearTimeout(timer))

async function copy() {
  const target = code.value!
  const en = lang.value.startsWith('en')
  try {
    await navigator.clipboard.writeText(target.textContent!)
    status.value = en ? 'Copied' : '已复制'
  } catch {
    const selection = window.getSelection()
    selection?.selectAllChildren(target)
    status.value = en ? 'Copy the selected text' : '请复制选中的文字'
  }
  clearTimeout(timer)
  timer = setTimeout(() => status.value = '', 2400)
}
</script>

<template>
  <div class="install-command">
    <code ref="code">/upm install {{ name }}</code>
    <button type="button" @click="copy" :aria-label="lang.startsWith('en') ? 'Copy install command' : '复制安装命令'">
      <ModuleIcon name="copy" />
    </button>
    <span role="status">{{ status }}</span>
  </div>
</template>

<style>
.install-command {
  position: relative; display: flex; align-items: center; justify-content: space-between;
  gap: 6px; padding: 3px 5px 3px 12px; border: 1px solid var(--thin);
  border-radius: 8px; background: var(--wash); min-width: 0;
}
.install-command code, main .vp-doc .install-command code {
  padding: 0; background: none; color: var(--var); font: 600 14px/1.6 var(--mono);
  white-space: normal; overflow-wrap: anywhere; user-select: all;
}
.install-command button { display: grid; place-items: center; width: 38px; height: 38px; flex: none; border-radius: 5px; color: var(--muted) }
.install-command button:hover { background: var(--tint); color: var(--link) }
.install-command span { position: absolute; bottom: 100%; right: 0 }
.install-command span:not(:empty) {
  font-size: 14px;
  padding: 4px 10px; background: var(--btn); color: var(--btnText); border-radius: 5px;
}
@media (scripting: none) { .install-command button { display: none } }
@media (width < 480px) {
  .install-command code, main .vp-doc .install-command code { font-size: 12px }
}
</style>
