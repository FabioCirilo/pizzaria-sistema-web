'use client'

import { OrderContext } from '@/providers/order'
import { ImageOff, X } from 'lucide-react'
import Image from 'next/image'
import { use } from 'react'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3333'

const currency = new Intl.NumberFormat('pt-AO', {
  style: 'currency',
  currency: 'AOA'
})

export function ModalOrder() {
  const { onRequestClose, order, onFinishOrder } = use(OrderContext)

  const items = order ?? []
  const table = items[0]?.order.table
  const clientName = items[0]?.order.name
  const orderId = items[0]?.order.id

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.amount,
    0
  )

  return (
    <dialog
      open
      className="fixed inset-0 z-50 m-0 flex h-full max-h-none w-full max-w-none items-center justify-center bg-black/70 px-4 text-white backdrop-blur-sm"
    >
      <section className="relative flex max-h-[90vh] w-full max-w-lg flex-col rounded-2xl border border-white/10 bg-dark-900 p-6 sm:p-8">
        <button
          type="button"
          aria-label="Fechar"
          onClick={onRequestClose}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg text-gray-100 transition-colors hover:text-red-900"
        >
          <X size={40} />
        </button>

        <article className="flex min-h-0 flex-col gap-5">
          <h2 className="pr-12 text-xl font-bold text-white sm:text-2xl">
            Detalhes do pedido
          </h2>

          <span className="text-gray-100">
            Mesa <b className="text-lg text-white">{table ?? '-'}</b>
            {clientName && <span> · {clientName}</span>}
          </span>

          <div className="flex min-h-0 flex-col gap-3 overflow-y-auto">
            {items.length === 0 ? (
              <p className="text-center text-gray-100">
                Este pedido ainda não tem itens.
              </p>
            ) : (
              items.map(item => (
                <section
                  key={item.id}
                  className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-dark-900">
                    {item.product.image ? (
                      <Image
                        src={`${API_URL}/files/${item.product.image}`}
                        alt={item.product.name}
                        fill
                        sizes="64px"
                        unoptimized
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-gray-100">
                        <ImageOff size={20} />
                      </div>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="text-white">
                      {item.amount} -{' '}
                      <b className="font-semibold text-green-900">
                        {item.product.name}
                      </b>
                    </span>
                    <span className="text-sm text-gray-100">
                      {item.product.description}
                    </span>
                    <span className="text-sm text-white">
                      {currency.format(item.product.price * item.amount)}
                    </span>
                  </div>
                </section>
              ))
            )}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-gray-100">Total</span>
            <strong className="text-lg text-white">
              {currency.format(total)}
            </strong>
          </div>

          <button
            type="button"
            onClick={() => orderId && onFinishOrder(orderId)}
            className="h-12 rounded-lg bg-green-900 font-semibold text-dark-900 transition-colors hover:bg-green-900/90"
          >
            Concluir Pedido
          </button>
        </article>
      </section>
    </dialog>
  )
}
