'use client'
import {
  finishOrder,
  getOrderDetail
} from '@/app/dashboard/service/actions/order'
import { useRouter } from 'next/navigation'
import { createContext, ReactNode, useState } from 'react'
import { toast } from 'sonner'

interface OrderItemProps {
  id: string
  amount: number
  createdAt: string
  order_id: string
  product_id: string
  product: {
    id: string
    name: string
    price: number
    description: string
    image: string | null
    category_id: string
  }
  order: {
    id: string
    table: number
    status: boolean
    draft: boolean
    name: string
  }
}

type OrderContextData = {
  isOpen: boolean
  onRequestOpen: (order_id: string) => Promise<void>
  onRequestClose: () => void
  order: OrderItemProps[]
  onFinishOrder: (order_id: string) => Promise<void>
}

type OrderProviderProps = {
  children: ReactNode
}

export const OrderContext = createContext({} as OrderContextData)

export function OrderProvider({ children }: OrderProviderProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [order, setOrder] = useState<OrderItemProps[]>([])
  const router = useRouter()

  async function onRequestOpen(order_id: string) {
    // console.log(order_id)

    const response = await getOrderDetail(order_id)

    if (response.error || !response.data) {
      toast.error(response.error ?? 'Erro ao carregar o pedido')
      return
    }

    setOrder(response.data)
    setIsOpen(true)
  }

  function onRequestClose() {
    setIsOpen(false)
  }

  async function onFinishOrder(order_id: string) {
    const result = await finishOrder(order_id)

    if (result.error) {
      toast.error(result.error)
      return
    }

    toast.success('Pedido concluído com sucesso')
    setIsOpen(false)
    router.refresh()
  }

  return (
    <OrderContext.Provider
      value={{ isOpen, onRequestOpen, onRequestClose, order, onFinishOrder }}
    >
      {children}
    </OrderContext.Provider>
  )
}
