export interface OrderRequest {
  username: string
  quantity: number
  platform: string
}

export interface OrderResponse {
  success: boolean
  message?: string
  data?: any
}

export interface ServiceFormProps {
  platform?: string
}
