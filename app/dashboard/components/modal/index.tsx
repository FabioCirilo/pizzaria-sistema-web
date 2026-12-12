'use client'

import { OrderContext } from '@/providers/order'
import { X } from 'lucide-react'
import { use } from 'react'

export function ModalOrder() {
  const { onRequestClose } = use(OrderContext)

  function handleCloseModal() {
    onRequestClose()
  }

  return (
    <dialog
      open
      className="fixed inset-0 z-50 m-0 flex h-full max-h-none w-full max-w-none items-center justify-center bg-black/70 px-4 text-white backdrop-blur-sm"
    >
      <section className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-dark-900 p-6 sm:p-8">
        <button
          type="button"
          aria-label="Fechar"
          onClick={handleCloseModal}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg text-gray-100 transition-colors hover:text-red-900"
        >
          <X size={40} />
        </button>

        <article className="flex flex-col gap-5">
          <h2 className="pr-12 text-xl font-bold text-white sm:text-2xl">
            Detalhes do pedido
          </h2>

          <span className="text-gray-100">
            Mesa <b className="text-lg text-white">12</b>
          </span>

          <section className="flex flex-col gap-1 rounded-xl border border-white/10 bg-white/5 p-4">
            <span className="text-white">
              1 - <b className="font-semibold text-green-900">Pizza Catupiry</b>
            </span>
            <span className="text-sm text-gray-100">
              Pizza de frango com catupiry, com recheio
            </span>
          </section>

          <button
            type="button"
            className="h-12 rounded-lg bg-green-900 font-semibold text-dark-900 transition-colors hover:bg-green-900/90"
          >
            Concluir Pedido
          </button>
        </article>
      </section>
    </dialog>
  )
}
