import { useTrelloStore } from '@/store/trelloStore'
import { ref, onUnmounted } from 'vue'

const socket = ref<WebSocket | null>(null)

export function useWebSocket() {
  const trelloStore = useTrelloStore()
  function connect() {
    socket.value = new WebSocket('ws://localhost:8080')

    socket.value.onopen = () => console.log('Connected to WebSocket')
    socket.value.onclose = () => console.log('Disconnected')
    socket.value.onerror = (err) => console.error(' WebSocket error:', err)

    socket.value.onmessage = (event) => {
      const data = JSON.parse(event.data)
      if (data.type === 'card-moved') {
        trelloStore.processMovedCard(data.payload)
      }

      if (data.type === 'create-list') {
        trelloStore.setNewList(data.payload)
      }

      if (data.type === 'new-card') {
        trelloStore.setNewCard(data.payload)
      }
    }
  }

  function sendMessage(message: string) {
    if (socket.value && socket.value.readyState === WebSocket.OPEN) {
      socket.value.send(message)
    }
  }

  onUnmounted(() => {
    socket.value?.close()
  })

  return { connect, sendMessage }
}
