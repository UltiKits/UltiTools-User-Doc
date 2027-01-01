<script setup lang="ts">
defineProps<{text: string}>()
</script>

<template>
  <template v-for="(part, i) in text.split('`')" :key="i"><code v-if="i % 2">{{ part }}</code><template v-else>{{ part }}</template></template>
</template>
