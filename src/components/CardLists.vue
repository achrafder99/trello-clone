<script setup lang="ts">
import type { Card } from '@/types.ts/list.types'
import CardBar from '@/components/CardBar.vue'
import CardList from '@/components/CardList.vue'
import Textarea from '@/components/ui/textarea/Textarea.vue'
import Button from '@/components/ui/button/Button.vue'
import { ref, watch } from 'vue'
import draggable from 'vuedraggable'
import { useTrelloStore } from '@/store/trelloStore'

interface IProps {
  cards: Card[]
  cardTitle: string
  listId?: string
  activatedList: string | null
}

const props = defineProps<IProps>()

const emit = defineEmits(['addCard', 'cardMoved'])

const cardTitleModel = defineModel<string>('cardTitle', { required: true })

const showTextArea = ref(false)

const trelloStore = useTrelloStore()

const localCards = ref<Card[]>(props.cards.map((c) => ({ ...c, listId: props.listId })))

function handleButtonClick(listID: string) {
  emit('addCard', listID)
  cardTitleModel.value = ''
  showTextArea.value = false
}

function setActivatedList() {
  cardTitleModel.value = ''
  trelloStore.setActivatedList(props.listId)
}

function handleCardChange(event: any) {
  let card: any

  let newIndex: number

  let fromListId: string | null = null

  if (event.moved) {
    card = event.moved.element
    newIndex = event.moved.newIndex
    fromListId = card.listId
  } else if (event.added) {
    card = event.added.element
    newIndex = event.added?.newIndex ?? event.newIndex
    fromListId = card.listId
  } else {
    return
  }

  card.listId = props.listId

  emit('cardMoved', {
    card,
    toListId: props.listId,
    newIndex,
    fromListId,
  })
}

watch(
  () => props.cards,
  (newCards) => {
    localCards.value = [...newCards]
  },
  { deep: true },
)
</script>

<template>
  <div>
    <div class="overflow-y-auto" style="max-height: calc(100vh - 22rem); height: auto">
      <draggable
        v-model="localCards"
        item-key="id"
        :group="{ name: 'cards', pull: true, put: true }"
        :animation="500"
        :component-data="{
          tag: 'div',
          type: 'transition',
          name: 'fade',
        }"
        @change="handleCardChange"
      >
        <template #item="{ element: card }">
          <div class="cursor-pointer mb-2">
            <CardList
              v-model:checkBox="card.checked"
              v-model:color="card.color"
              :image="card.image ?? undefined"
              :card-title="card.cardTitle"
            />
            <CardBar />
          </div>
        </template>
      </draggable>
    </div>

    <div class="mt-6" v-if="activatedList === listId">
      <div>
        <Textarea v-model="cardTitleModel" placeholder="Enter a title" class="text-white" />
      </div>

      <div class="flex items-center justify-between mt-4">
        <Button
          class="bg-blue-700 text-sm shadow hover:bg-blue-900 w-full p-6"
          @click="handleButtonClick(listId)"
        >
          Add Card
        </Button>
      </div>
    </div>

    <div v-if="activatedList !== listId" class="flex items-center justify-between mt-4">
      <Button
        class="bg-blue-700 text-sm shadow hover:bg-blue-900 w-full p-6 cursor-pointer"
        @click="setActivatedList"
      >
        New card
      </Button>
    </div>
  </div>
</template>
