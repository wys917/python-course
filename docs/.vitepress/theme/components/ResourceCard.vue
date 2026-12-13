<script setup lang="ts">
import { withBase } from 'vitepress'
defineProps<{ href?: string; title: string; subtitle?: string; icon?: string; status?: string }>()
</script>
<template><component :is="href ? 'a' : 'div'" :href="href ? withBase(href) : undefined" class="resource-card" :class="{ 'is-placeholder': !href }"><div class="resource-info"><h3>{{ title }}</h3><div class="resource-description"><slot /></div></div><span class="resource-status">{{ href ? '查看 →' : (status || '待更新') }}</span></component></template>
