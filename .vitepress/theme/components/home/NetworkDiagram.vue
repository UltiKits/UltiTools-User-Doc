<script setup lang="ts">
defineProps<{label: string, servers: string[]}>()
</script>

<template>
  <svg class="network" role="img" :aria-label="label" viewBox="0 0 560 168" xmlns="http://www.w3.org/2000/svg">
  <defs>
  <g id="block"><path fill="#ad7544" d="M-52 0v24L0 48l52-24V0Z"/><path fill="#745133" d="M0 20v28l52-24V0Z"/>
  <path fill="#59904e" d="M-52 0v11l18 8v5l7 3v-5L0 35l52-24V0Z"/>
  <path fill="#3f7646" d="M0 24v11l14-7v5l7-3v-5l31-14V0Z"/>
  <path fill="#9acb67" d="M-52 0 0-24 52 0 0 24Z"/><path fill="#7eb556" d="M-16 8l9-4 9 4-9 4zM20-2l8-4 8 4-8 4z"/>
  </g>
  <g id="tree"><path fill="#865333" d="M-4 0v-32h8V0Z"/><path fill="#407f4e" d="M-18-12v-23h5v-9h26v9h5v23Z"/><path fill="#579d57" d="M-18-12v-23h5v-9H2v27h-8v5Z"/><path fill="#83b452" d="M-13-44H2v6h-15zM-18-32h7v6h-7z"/></g>
  </defs>
  <path d="M151 80h80m98 0h80" stroke="var(--link)" stroke-width="2.4" stroke-dasharray="6 6"/><path d="M159 74l-8 6 8 6m63-12 8 6-8 6m116-12-8 6 8 6m63-12 8 6-8 6" fill="none" stroke="var(--link)" stroke-width="2.4"/>
  <g transform="translate(88 78)"><use href="#block"/><use href="#tree" x="-20" y="-2"/><use href="#tree" transform="translate(14 -6) scale(.8)"/><use href="#tree" transform="translate(6 10) scale(1.23)"/></g>
  <g transform="translate(472 78)"><use href="#block"/><path fill="#8098bd" d="M-29 0v-35H0V13Z"/><path fill="#52698e" d="M0 13v-48h29V0Z"/><path fill="#c0d5ec" d="M-29-35 0-48 29-35 0-22Z"/><path fill="#dae8f6" d="M-26-34v-22h-5v-7h7v4h5v-4h6v4h5v-4h6v7h-4v24Z"/><path fill="#a8bdda" d="M-16-33v-23h10v24Z"/><path fill="#2c456a" d="M-21-50h5v10h-5zM-17 5v-15l4-4 5 4V9Z"/><path fill="#f2c681" d="M9-14l5-2v7l-5 2ZM20-19l5-2v7l-5 2Z"/><path stroke="#52698e" stroke-width="3" d="M16-32v-34"/><path fill="#dd6387" d="M17-66h18l-6 6 6 6H17Z"/></g>
  <g transform="translate(280 77)"><path fill="#4167bd" d="M-37-24h74v48a37 12 0 0 1-74 0Z"/><path fill="#638ce0" d="M-37-24H-1v60q-36-1-36-12Z"/><ellipse cy="-24" rx="37" ry="12" fill="#98beff"/><path d="M-37-9a37 12 0 0 0 74 0M-37 8a37 12 0 0 0 74 0" fill="none" stroke="var(--bg)" stroke-width="3"/><g fill="#fff"><circle cx="-24" cy="-7" r="2.5"/><circle cx="-24" cy="10" r="2.5"/><circle cx="-24" cy="27" r="2.5"/></g></g>
  <g fill="currentColor" text-anchor="middle" font-size="19" font-weight="600"><text x="88" y="155">{{ servers[0] }}</text><text x="280" y="155">MySQL</text><text x="472" y="155">{{ servers[1] }}</text></g>
  </svg>
</template>
