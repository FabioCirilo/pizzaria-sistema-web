'use client'

import { OrderProps } from '@/lib/order.type'
import { RefreshCcw } from 'lucide-react'
import { ModalOrder } from '../modal'
import { use } from 'react'
import { OrderContext } from '@/providers/order'

interface Props {
  orders: OrderProps[]
}

export function Orders({ orders }: Props) {
  const { isOpen, onRequestOpen } = use(OrderContext)

  async function handleDetailOrder(order_id: string) {
    await onRequestOpen(order_id)
  }

  return (
    <>
      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        <section className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            Ultimos Pedidos
          </h1>

          <button
            type="button"
            aria-label="Atualizar pedidos"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-green-900 transition-colors hover:border-green-900 hover:bg-green-900/10"
          >
            <RefreshCcw size={18} />
          </button>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {orders.map(order => (
            <button
              key={order.id}
              type="button"
              onClick={() => handleDetailOrder(order.id)}
              className="flex h-16 items-center gap-4 overflow-hidden rounded-xl border border-white/10 bg-white/5 pr-4 text-left transition-colors hover:border-green-900/50 hover:bg-white/10"
            >
              <div className="h-full w-2 shrink-0 bg-green-900" />
              <span className="font-semibold text-white">
                Mesa {order.table}
              </span>
            </button>
          ))}
        </section>
      </main>

      {isOpen && <ModalOrder />}
    </>
  )
}
