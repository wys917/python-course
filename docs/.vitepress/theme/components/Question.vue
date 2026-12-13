<script setup lang="ts">
defineProps<{ questionId: string; title: string }>()
</script>
<template><article class="question-card" :aria-labelledby="questionId"><h3 :id="questionId" tabindex="-1"><a class="question-anchor" :href="`#${questionId}`" aria-label="链接到本题">{{ title }}</a></h3><div class="question-body"><slot /></div></article></template>

<style>
.question-body:has(> .question-tags) > p:first-child {
  color: var(--ink);
  font-weight: 500;
}

.question-body > .question-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 14px 0 0;
}

.question-tags > .question-tag {
  max-width: 100%;
  padding: 0 8px;
  border-radius: 4px;
  background: var(--soft);
  color: var(--muted);
  font-size: 13px;
  line-height: 24px;
  overflow-wrap: anywhere;
}
</style>
