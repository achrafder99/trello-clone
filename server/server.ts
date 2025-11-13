import express from 'express'
import { WebSocketServer } from 'ws'
import http from 'http'
import cors from 'cors'

export interface Card {
  cardTitle: string
  checked?: boolean
  image?: string | null
  id: string
  color?: string
}

export interface List {
  name: string
  id: string
  cards: Card[]
}

const lists: List[] = []

const app = express()
const server = http.createServer(app)

app.use(
  cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
  }),
)

app.use(express.json())

app.get('/lists', (_req, res) => {
  res.json(lists)
})

app.post('/create-list', (req, res) => {
  const { name } = req.body

  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'List name is required' })
  }

  const newListId = `list-${Date.now()}-${Math.floor(Math.random() * 1000)}`

  const newList: List = {
    id: newListId,
    name: name.trim(),
    cards: [],
  }

  lists.push(newList)

  console.log('Updated lists:', lists)
  res.status(201).json(newList)
})

app.post('/create-list', (req, res) => {
  const { name } = req.body

  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'List name is required' })
  }

  const newListId = `list-${Date.now()}-${Math.floor(Math.random() * 1000)}`

  const newList: List = {
    id: newListId,
    name: name.trim(),
    cards: [],
  }

  lists.push(newList)

  console.log('Updated lists:', lists)
  res.status(201).json(newList)
})

app.post('/create-card', (req, res) => {
  const { listId, title, color } = req.body

  if (!listId || !title || !title.trim()) {
    return res.status(400).json({ error: 'List ID and card title are required' })
  }

  console.log('')

  const targetList = lists.find((list) => list.id === listId)
  if (!targetList) {
    return res.status(404).json({ error: 'List not found' })
  }

  const newCardId = `card-${Date.now()}-${Math.floor(Math.random() * 1000)}`

  const newCard: Card = {
    id: newCardId,
    cardTitle: title.trim(),
    color: color?.trim() || undefined,
  }

  targetList.cards.push(newCard)

  console.log(`Card added to list ${listId}:`, newCard)
  res.status(201).json(newCard)
})

const wss = new WebSocketServer({ server })

wss.on('connection', (ws) => {
  console.log('Client connected')

  ws.send(JSON.stringify({ type: 'init', payload: lists }))

  ws.on('message', (message) => {
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === ws.OPEN) {
        client.send(message.toString())
      }
    })
  })

  ws.on('close', () => console.log('Client disconnected'))
})

const PORT = 8080
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
  console.log(`WebSocket server running on ws://localhost:${PORT}`)
})
