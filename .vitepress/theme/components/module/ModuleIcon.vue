<script setup lang="ts">
const paths: Record<string, string> = {
    go: 'M4 12h16m-6-6 6 6-6 6',
    mail: 'M3 5h18v14H3zm0 1 9 7 9-7',
    gift: 'M2 8h20v4H2zM4 12v9h16v-9M12 8v13M12 8Q2 8 6 3Q9 1 12 8Q15 1 18 3Q22 8 12 8',
    lock: 'M5 10h14v11H5zM8 10V7a4 4 0 018 0v3m-4 5v2',
    copy: 'M9 9h12v12H9zM5 15H3V3h12v2',
    out: 'M7 17 18 6M7 6h11v11',
    server: 'M3 4h18v6H3zm0 10h18v6H3zM6 7h1m-1 10h1',
    next: 'm9 6 6 6-6 6',
    screen: 'M2 4h20v13H2zm10 13v3m-5 0h10',
    communication: 'M15 21v-2a6 5 0 00-12 0v2M13 7a4 4 0 11-8 0 4 4 0 018 0M17 4q6 3 0 7m1 4q4 1 3 6',
    trading: 'M3 8h18l-4-4m4 12H3l4 4',
    interface: 'M3 4h18v16H3zm0 5h18M9 9v11',
    storage: 'm12 2 10 5.4v9.2L12 22 2 16.6V7.4L12 2Zm0 20v-9L2 7.4m10 5.6 10-5.6M7 4.7l10 5.6',
    download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
}
defineProps<{ name: string }>()
</script>

<template>
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path :d="paths[name]" />
  </svg>
</template>
