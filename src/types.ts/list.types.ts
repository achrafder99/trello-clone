export interface Card {
  cardTitle: string
  checked?: boolean
  image?: string | null
  id: string
  color?: string
  listId?: string
}

export interface List {
  name: string
  id?: string
  cards: Card[]
}

export interface CardMove {
  cardId: string
  fromListId: string | null
  newIndex: number
  toListId: string
}

export interface DragChangeEvent<T = Card> {
  added?: {
    newIndex: number
    element: T
  }
  removed?: {
    oldIndex: number
    element: T
  }
  moved?: {
    newIndex: number
    oldIndex: number
    element: T
  }
}
