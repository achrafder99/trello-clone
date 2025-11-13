import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Card, CardMove, List } from '@/types.ts/list.types'
import { postJSON } from '@/composables/useApi'

export const useTrelloStore = defineStore('trelloStore', () => {
  const lists = ref<List[]>([])
  const activatedList = ref<string | null>(null)

  function setActivatedList(listID: string | undefined) {
    if (!listID) return
    activatedList.value = listID
  }

  function addList(list: List) {
    lists.value.push(list)
  }

  function addCard(listId: string, card: Card) {
    const targetList = lists.value.find((list) => list.id === listId)

    if (!targetList) return

    targetList.cards.push({
      cardTitle: card.cardTitle,
      id: card.id,
      checked: card.checked ?? false,
      image: card.image ?? null,
      color: card.color ?? undefined,
    })
  }

  function processMovedCard(payload: CardMove) {
    const { cardId, fromListId, newIndex, toListId } = payload

    const fromList = lists.value.find((list) => list.id === fromListId)
    const toList = lists.value.find((list) => list.id === toListId)

    if (!toList) return

    let currentCard: Card | undefined

    if (fromList) {
      const cardIndex = fromList.cards.findIndex((card) => card.id === cardId)
      if (cardIndex !== -1) {
        currentCard = fromList.cards.splice(cardIndex, 1)[0]
      }
    }

    if (!currentCard) {
      currentCard = { cardTitle: '', id: cardId } as Card
    }

    toList.cards.splice(newIndex, 0, currentCard)
  }

  function setNewList(payload: List) {
    lists.value.push(payload)
  }

  function setNewCard(payload: Card) {
    const targetList = lists.value.find((list) => list.id === payload.listId)

    if (!targetList) {
      console.warn('Target list not found for card:', payload)
      return
    }

    targetList.cards.push({
      ...payload,
      checked: payload.checked ?? false,
      image: payload.image ?? null,
    })
  }
  function handleCardMoved(
    card: Card,
    toListId: string,
    newIndex: number,
    sendMessage: (msg: string) => void,
  ) {
    const fromList = lists.value.find((list) =>
      list.cards.some((currentCard) => currentCard.id === card.id),
    )
    if (fromList) {
      fromList.cards.splice(
        fromList.cards.findIndex((currentCard) => currentCard.id === card.id),
        1,
      )
    }

    const toList = lists.value.find((list) => list.id === toListId)
    if (toList) {
      toList.cards.splice(newIndex, 0, card)
    }

    sendMessage(
      JSON.stringify({
        type: 'card-moved',
        payload: {
          cardId: card.id,
          fromListId: fromList?.id ?? null,
          toListId,
          newIndex,
        },
      }),
    )
  }

  async function newCard(listId: string, title: string, sendMessage: (msg: string) => void) {
    const trimmed = title.trim()
    if (!trimmed) return

    const newCard = await postJSON('create-card', { listId, title: trimmed })
    if (!newCard) return

    const list = lists.value.find((l) => l.id === listId)
    list?.cards.push(newCard)

    sendMessage(JSON.stringify({ type: 'new-card', payload: { ...newCard, listId } }))

    return newCard
  }

  return {
    lists,
    addList,
    addCard,
    activatedList,
    setActivatedList,
    processMovedCard,
    setNewList,
    setNewCard,
    newCard,
    handleCardMoved,
  }
})
