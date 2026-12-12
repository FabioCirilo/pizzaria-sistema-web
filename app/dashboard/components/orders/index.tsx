'use client'

import { OrderProps } from '@/lib/order.type'
import { ClipboardList, Plus, RefreshCcw } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { ModalOrder } from '../modal'
import { use } from 'react'
import { OrderContext } from '@/providers/order'
import Link from 'next/link'

interface Props {
  orders: OrderProps[]
}

export function Orders({ orders }: Props) {
  const router = useRouter()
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

          <div className="flex items-center gap-3">
            {orders.length > 0 && (
              <Link
                href="/dashboard/order"
                aria-label="Criar pedido"
                className="flex h-10 items-center gap-2 rounded-lg bg-green-900 px-3 text-sm font-semibold text-dark-900 transition-colors hover:bg-green-900/90 sm:px-4"
              >
                <Plus size={18} />
                <span className="hidden sm:inline">Novo pedido</span>
              </Link>
            )}

            <button
              type="button"
              aria-label="Atualizar pedidos"
              onClick={() => router.refresh()}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-green-900 transition-colors hover:border-green-900 hover:bg-green-900/10"
            >
              <RefreshCcw size={18} />
            </button>
          </div>
        </section>

        {orders.length === 0 ? (
          <section className="flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-white/20 px-4 py-16 text-center">
            <ClipboardList size={40} className="text-gray-100" />
            <p className="text-lg font-semibold text-white">
              Nenhum pedido aberto
            </p>
            <p className="max-w-xs text-sm text-gray-100">
              Os novos pedidos vão aparecer aqui. Use o botão de atualizar para
              verificar.
            </p>
            <Link
              href="/dashboard/order"
              className="mt-2 flex h-12 items-center gap-2 rounded-lg bg-green-900 px-6 font-semibold text-dark-900 transition-colors hover:bg-green-900/90"
            >
              <Plus size={18} />
              Criar pedido
            </Link>
          </section>
        ) : (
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
        )}
      </main>

      {isOpen && <ModalOrder />}
    </>
  )
}
