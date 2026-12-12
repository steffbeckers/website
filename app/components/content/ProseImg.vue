<script setup lang="ts">
import dimensions from '~/data/blog-images.json'

const props = defineProps<{ src: string, alt?: string }>()
const sizes: Record<string, number[]> = dimensions
const size = computed(() => sizes[props.src])
</script>

<template>
  <img :src="src" :alt="alt || ''" :width="size?.[0]" :height="size?.[1]" loading="lazy" decoding="async">
</template>
