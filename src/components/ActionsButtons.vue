<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps({
  showInput: {
    type: Boolean,
    required: true,
  },
  modelValue: {
    type: String,
    required: true,
  },
})

const addButtonWrapper = ref<HTMLElement | null>(null)

const emit = defineEmits(['showInput', 'addList', 'update:modelValue'])

function handleInput(e: Event) {
  const value = (e.target as HTMLInputElement).value

  emit('update:modelValue', value)
}

defineExpose({
  addButtonWrapper,
})
</script>

<template>
  <div ref="addButtonWrapper" class="shrink-0 min-w-50 h-full">
    <button
      v-if="!props.showInput"
      @click="emit('showInput', true)"
      class="w-full h-full p-4 rounded-2xl border border-dashed border-slate-700/50 hover:border-slate-600/50 hover:bg-slate-900/30 transition-all duration-200 flex flex-col justify-center items-center gap-2 text-slate-400 hover:text-slate-300 cursor-pointer"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="w-5 h-5"
      >
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
      </svg>
      <span class="text-sm font-medium">Add another list</span>
    </button>

    <div
      v-else
      class="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-800/50 h-full flex flex-col justify-start cursor-pointer"
    >
      <input
        :value="props.modelValue"
        @input="handleInput"
        @keypress.enter="emit('addList')"
        type="text"
        placeholder="Enter list title..."
        class="w-full bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all mb-3"
        ref="listInput"
      />
      <div class="flex gap-2">
        <button
          @click="emit('addList')"
          class="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors duration-200"
        >
          Add list
        </button>
        <button
          @click="emit('showInput', false)"
          class="p-2 hover:bg-slate-800/60 rounded-lg transition-colors duration-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="w-4 h-4 text-slate-400"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>
