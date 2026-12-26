<script setup lang="ts">
import {computed} from 'vue'
import {useData} from 'vitepress'

const {lang} = useData()
// The Minecraft usage guidelines require this notice.
const text = computed(() => lang.value.startsWith('zh')
  ? '非 Minecraft 官方产品，未经 Mojang 或微软批准，也与其无关联。'
  : 'NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.')
</script>

<template>
  <p class="disclaimer">{{ text }}</p>
</template>

<style scoped>
.disclaimer {
  padding: 24px;
  text-align: center;
  font-size: 12px;
  line-height: 20px;
  color: var(--vp-c-text-2);
}

/* The last line of the home page, which would otherwise end up behind the back-to-top button. */
@media (max-width: 959px) {
  .home.disclaimer {
    padding-bottom: 84px;
  }
}
</style>
