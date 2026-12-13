<script setup lang="ts">
import logoUrl from '../assets/brand-logo.png'

withDefaults(
  defineProps<{
    size?: number
  }>(),
  { size: 34 },
)
</script>

<template>
  <span class="brand-mark" :style="{ width: `${size}px`, height: `${size}px` }" aria-hidden="true">
    <img :src="logoUrl" alt="" :width="size" :height="size" decoding="async" draggable="false" />
  </span>
</template>

<style scoped>
.brand-mark {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
}

.brand-mark img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>
