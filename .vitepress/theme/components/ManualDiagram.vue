<!--
在页面的 <script setup> 里按相对路径导入 ManualDiagram。每项写一对文字，按读屏顺序排列。
步骤用 kind="steps"，选择用 kind="choice"（标题提问，每项填 [条件, 结果]）。
多端共用一个目标用 kind="shared"，另写 target，标题里说明共用关系。
<ManualDiagram kind="steps" title="安装顺序" :items="[['下载', '选择插件包'], ['安装', '放进插件目录']]" />
<ManualDiagram kind="choice" title="数据给谁用？" :items="[['单服', 'SQLite'], ['多服共用', 'MySQL']]" />
<ManualDiagram kind="shared" title="两服共用一个库" :items="[['A 服', '生存'], ['B 服', '资源']]" target="MySQL" />
-->
<script setup lang="ts">
defineProps<{
  kind: 'steps' | 'choice' | 'shared'
  title: string
  items: [string, string][]
  target?: string
}>()
</script>

<template>
  <figure class="diagram" :class="kind">
    <figcaption>{{ title }}</figcaption>
    <component :is="kind === 'steps' ? 'ol' : 'ul'" role="list" :style="{ '--branches': items.length }">
      <li v-for="([label, detail], i) in items" :key="label">
        <span v-if="kind === 'steps'" class="number" aria-hidden="true">{{ i + 1 }}</span>
        <template v-if="kind === 'choice'">
          <span>{{ label }}</span>
          <span class="arrow" aria-hidden="true"></span>
          <strong>{{ detail }}</strong>
        </template>
        <template v-else>
          <strong>{{ label }}</strong>
          <span>{{ detail }}</span>
        </template>
      </li>
    </component>
    <div v-if="kind === 'shared'" class="target">{{ target }}</div>
  </figure>
</template>

<style scoped>
.diagram {
  container-type: inline-size;
  margin: 24px 0;
  line-height: 1.5;
  color: var(--body);
  overflow-wrap: anywhere;
}
figcaption, .target { font-weight: 650; color: var(--ink); }
.diagram :is(ol, ul) {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  list-style: none;
  padding: 0;
  margin: 14px 0 0;
}
.diagram li {
  position: relative;
  display: grid;
  align-content: start;
  gap: 4px;
  padding: 12px 16px;
  background: var(--wash);
}
.diagram li + li { margin: 0; }
.diagram strong, .number { color: var(--link); }
.steps ol { gap: 24px; }
.steps li { background: none; padding: 0; }
.number {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.steps li:not(:last-child) .number::after {
  content: "";
  flex: 1;
  height: 1px;
  background: currentColor;
  margin-right: -16px;
}
/* The list owns the gap so every branch ends at the same height. */
.diagram ul {
  position: relative;
  text-align: center;
  gap: 12px;
}
.choice figcaption, .target {
  position: relative;
  padding: 10px 16px;
  background: var(--tint);
  text-align: center;
}
.choice ul { margin-top: 32px; }
.shared ul { margin-bottom: 32px; }
.choice li { grid-template-rows: 1fr auto auto; align-items: center; }
.choice strong { font-size: 1.125em; }
.arrow {
  justify-self: center;
  width: 2px;
  height: 16px;
  margin: 3px 0;
  background: var(--link);
  position: relative;
}
.arrow::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: -3px;
  width: 8px;
  height: 8px;
  border: solid var(--link);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}
.diagram ul::before, .diagram ul li::before, .choice figcaption::after, .target::before {
  content: "";
  position: absolute;
  background: var(--link);
  left: 50%;
  width: 1px;
  height: 16px;
}
.diagram ul::before {
  /* Half a column, accounting for the 12px gaps. */
  inset-inline: calc((50% + 6px) / var(--branches) - 6px);
  width: auto;
  height: 1px;
}
.choice figcaption::after, .shared li::before { top: 100%; }
.target::before, .choice li::before { bottom: 100%; }
.choice ul::before { top: -16px; }
.shared ul::before { bottom: -16px; }

@container (width < 36em) {
  .diagram :is(ol, ul) { grid-auto-flow: row; gap: 0; }
  .steps li { grid-template-columns: 2em 1fr; padding-bottom: 12px; }
  .number { grid-row: span 2; flex-direction: column; }
  .steps li:not(:last-child) .number::after { width: 1px; margin: 0 0 -8px; }
  .diagram ul { padding-left: 24px; text-align: left; gap: 10px; }
  .choice ul { margin-top: 10px; }
  .shared ul { margin-bottom: 10px; }
  .choice li { grid-template: auto / 1fr 24px 1fr; gap: 10px; }
  .arrow { transform: rotate(-90deg); }
  .diagram ul::before, .choice figcaption::after, .target::before { display: none; }
  .diagram ul li::before { left: -14px; top: 50%; width: 14px; height: 1px; }
  .diagram ul li::after {
    content: "";
    position: absolute;
    left: -14px;
    top: -10px;
    bottom: -10px;
    width: 1px;
    background: var(--link);
  }
  .choice ul li:last-child::after { bottom: 50%; }
  .shared ul li:first-child::after { top: 50%; }
}
</style>
