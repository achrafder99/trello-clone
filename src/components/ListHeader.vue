<script setup lang="ts">
defineProps({
  name: {
    type: String,
    required: true,
  },
  hasItem: Boolean,
})
</script>

<template>
  <div
    class="flex items-center justify-between"
    :class="{
      'mb-4': hasItem,
    }"
  >
    <h2 class="text-sm font-semibold text-slate-200 uppercase tracking-wide">
      {{ name.length > 16 ? `${name.slice(0, 16)}...` : name }}
    </h2>
  </div>
</template>
