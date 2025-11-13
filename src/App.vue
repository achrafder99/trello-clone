<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useTrelloStore } from '@/store/trelloStore'

import HeaderSection from '@/components/HeaderSection.vue'
import ListsItem from '@/components/ListsItem.vue'
import ActionsButtons from '@/components/ActionsButtons.vue'
import { useWebSocket } from '@/composables/useWebSocket'
import type { Card } from '@/types.ts/list.types'
import { getJSON, postJSON } from '@/composables/useApi'

const { connect, sendMessage } = useWebSocket()

const addButtonWrapper = ref<{ addButtonWrapper: HTMLElement | null } | null>(null)

const showInput = ref<boolean>(false)

const listName = ref<string>('')
const cardTitle = ref<string>('')
const trelloStore = useTrelloStore()

const { lists, activatedList } = storeToRefs(trelloStore)

connect()

async function handleAddList() {
  const name = listName.value.trim()
  if (!name) return

  const newList = await postJSON('create-list', { name })
  if (!newList) return

  trelloStore.addList(newList)
  listName.value = ''
  activatedList.value = newList.id

  sendMessage(JSON.stringify({ type: 'create-list', payload: newList }))

  nextTick(() => {
    addButtonWrapper.value?.addButtonWrapper?.scrollIntoView({
      behavior: 'smooth',
      inline: 'end',
    })
  })
}

async function handleAddCard(listId: string) {
  const title = cardTitle.value?.trim()
  if (!title) return

  const newCard = await trelloStore.newCard(listId, title, sendMessage)
  if (!newCard) return

  cardTitle.value = ''
}

function handleIput(action: boolean) {
  showInput.value = action
}

function handleCardMoved({
  card,
  toListId,
  newIndex,
}: {
  card: Card
  toListId: string
  newIndex: number
}) {
  trelloStore.handleCardMoved(card, toListId, newIndex, sendMessage)
}

onMounted(async () => {
  const data = await getJSON('lists')
  if (data) lists.value = data
})
</script>

<template>
  <div>
    <div
      class="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 p-6 flex flex-col"
    >
      <HeaderSection />

      <div class="flex gap-4 overflow-x-auto overflow-y-hidden flex-1 items-start pb-4">
        <ListsItem
          v-for="list in lists"
          v-model:card-title="cardTitle"
          :key="list.id"
          :list="list"
          :activated-list="activatedList"
          @add-card="handleAddCard"
          @card-moved="handleCardMoved"
          class="shrink-0 min-w-50 h-full"
        />

        <ActionsButtons
          v-model="listName"
          :show-input="showInput"
          @add-list="handleAddList"
          @show-input="handleIput"
          ref="addButtonWrapper"
        />
      </div>
    </div>
  </div>
</template>
