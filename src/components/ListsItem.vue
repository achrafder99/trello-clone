<script setup lang="ts">
import type { List } from '@/types.ts/list.types'
import ListHeader from '@/components/ListHeader.vue'
import CardLists from '@/components/CardLists.vue'

interface IProps {
  list: List
  activatedList: string | null
}

defineProps<IProps>()

const cardTitle = defineModel<string>('cardTitle', { required: true })

const emit = defineEmits(['addCard', 'cardMoved'])
</script>

<template>
  <div
    class="shrink-0 w-[350px] bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 hover:border-slate-700/50 rounded-2xl p-4 transition-all duration-200"
  >
    <ListHeader :has-item="list.cards.length > 0" :name="list.name" />

    <CardLists
      v-model:card-title="cardTitle"
      :cards="list.cards"
      :list-id="list.id"
      :activated-list="activatedList"
      @add-card="emit('addCard', list.id)"
      @card-moved="emit('cardMoved', $event)"
    />
  </div>
</template>
