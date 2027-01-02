<!--
在页面的 <script setup> 里按相对路径导入 ManualDiagram。每项写 [标题, 说明]，按读屏顺序排列。
步骤用 kind="steps"，选择用 kind="choice"（条件在前，选项在后）。
多端共用一个目标用 kind="shared"，另写 target，标题里说明共用关系。
<ManualDiagram kind="steps" title="安装顺序" :items="[['下载', '选择插件包'], ['安装', '放进插件目录']]" />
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
    <component :is="kind === 'steps' ? 'ol' : 'ul'" role="list">
      <li v-for="([label, detail], i) in items" :key="label">
        <span v-if="kind === 'steps'" class="number" aria-hidden="true">{{ i + 1 }}</span>
        <strong>{{ label }}</strong>
        <span>{{ detail }}</span>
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
.diagram li + li { margin: 0; border-left: 1px solid var(--thin); }
.diagram strong, .number { color: var(--link); }
.steps ol { gap: 24px; }
.steps li { background: none; padding: 0; }
.steps li + li { border: 0; }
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
.shared li { text-align: center; margin-bottom: 20px; }
.shared li::after {
  content: "";
  position: absolute;
  top: 100%;
  left: 50%;
  height: 20px;
  border-left: 1px solid var(--link);
}
.target { padding: 10px; background: var(--tint); text-align: center; }
@container (width < 36em) {
  .diagram :is(ol, ul) { grid-auto-flow: row; gap: 0; }
  .diagram li + li { border: none; }
  .choice li + li, .shared li + li { border-top: 1px solid var(--thin); }
  .steps li { grid-template-columns: 2em 1fr; padding-bottom: 12px; }
  .number { grid-row: span 2; flex-direction: column; }
  .steps li:not(:last-child) .number::after { width: 1px; margin: 0 0 -8px; }
  .shared ul { padding-left: 20px; }
  .shared li { text-align: left; margin-bottom: 0; }
  .shared li::after {
    left: -14px;
    top: 0;
    width: 14px;
    height: 100%;
    border-bottom: none;
  }
  .shared li:first-child::after { top: 50%; height: 50%; }
  .shared li::before {
    content: "";
    position: absolute;
    left: -14px;
    top: 50%;
    width: 14px;
    border-top: 1px solid var(--link);
  }
}
</style>
