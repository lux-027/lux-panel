// In-memory order storage
export interface Order {
  id: string
  platform: 'instagram' | 'tiktok' | 'facebook' | 'x'
  service: string
  username: string
  quantity: number
  status: 'pending' | 'processing' | 'completed' | 'failed'
  createdAt: string
}

let orders: Order[] = [
  {
    id: '1',
    platform: 'instagram',
    service: 'Takipçi',
    username: 'example_user',
    quantity: 500,
    status: 'completed',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '2',
    platform: 'tiktok',
    service: 'Beğeni',
    username: 'tiktok_user',
    quantity: 250,
    status: 'completed',
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '3',
    platform: 'instagram',
    service: 'Beğeni',
    username: 'insta_pro',
    quantity: 1000,
    status: 'processing',
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString()
  }
]

export function getOrders(): Order[] {
  return orders
}

export function createOrder(order: Omit<Order, 'id' | 'createdAt' | 'status'>): Order {
  const newOrder: Order = {
    ...order,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    status: 'pending'
  }
  orders.unshift(newOrder)
  return newOrder
}

export function getStats() {
  const today = new Date().toDateString()
  const dailyOrders = orders.filter(o => new Date(o.createdAt).toDateString() === today).length
  const completed = orders.filter(o => o.status === 'completed').length
  const total = orders.length

  return {
    dailyOrders,
    totalOrders: total,
    completedOrders: completed
  }
}
