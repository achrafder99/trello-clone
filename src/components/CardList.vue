<script setup lang="ts">
import { ColorPicker } from 'primevue'
import Checkbox from '@/components/ui/checkbox/Checkbox.vue'

defineProps({
  image: {
    type: String,
    required: false,
  },
  cardTitle: {
    type: String,
    required: true,
  },
  checkBox: Boolean,
  color: String,
})

const emit = defineEmits(['update:checkBox', 'update:color'])

function toggleCheckbox(e: Event) {
  const target = e.target as HTMLInputElement
  emit('update:checkBox', target.checked)
}

function updateColor(value: string) {
  emit('update:color', value)
}

const isHex = (str: string) => /^[0-9A-Fa-f]{3,6}$/.test(str)
</script>

<template>
  <div
    class="group rounded-xl border border-slate-700/50 hover:border-slate-600/50 hover:bg-slate-800/60 transition-all duration-200 overflow-hidden"
  >
    <div
      v-if="color"
      class="w-full h-18 overflow-hidden bg-red"
      :style="
        color
          ? { backgroundColor: color.startsWith('#') ? color : isHex(color) ? `#${color}` : color }
          : {}
      "
    >
      <img
        v-if="image"
        :src="image"
        alt=""
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
      />
    </div>

    <div class="p-3 flex gap-3 justify-between items-center">
      <div class="flex gap-2 items-center">
        <Checkbox class="bg-slate-800" :checked="checkBox" @change="toggleCheckbox" />
        <span :class="['text-sm', checkBox ? 'text-slate-500' : 'text-slate-200']">
          {{ cardTitle }}
        </span>
      </div>
      <span>
        <ColorPicker :value="color" @update:modelValue="updateColor" />
      </span>
    </div>
  </div>
</template>
