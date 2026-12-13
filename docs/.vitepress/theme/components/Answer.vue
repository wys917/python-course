<script setup lang="ts">
import { ref } from 'vue'
import Icon from './Icon.vue'
const open = ref(false)
</script>
<template>
  <div class="answer" :class="{ 'is-open': open }">
    <button class="answer-toggle" :aria-expanded="open" @click="open = !open">{{ open ? '收起答案' : '查看答案' }}<Icon name="chevron" :size="16" /></button>
    <div class="answer-grid" :aria-hidden="!open" :inert="!open"><div class="answer-overflow"><div class="answer-content"><slot /></div></div></div>
  </div>
</template>
