'use client'

import { createOrder } from '@/app/dashboard/service/actions/order'
import { Plus, Trash2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { toast } from 'sonner'

interface ProductProps {
  id: string
  name: string
  price: number
}

interface Props {
  products: ProductProps[]
}

interface CartItem {
  product: ProductProps
  amount: number
}

const currency = new Intl.NumberFormat('pt-AO', {
  style: 'currency',
  currency: 'AOA'
})

const inputClass =
  'h-12 rounded-lg border border-white/10 bg-dark-900 px-4 text-white placeholder:text-gray-100 focus:border-green-900'

export function Form({ products }: Props) {
  const router = useRouter()
  const [items, setItems] = useState<CartItem[]>([])
  const [productId, setProductId] = useState(products[0]?.id ?? '')
  const [amount, setAmount] = useState(1)
  const [loading, setLoading] = useState(false)

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.amount,
    0
  )

  function handleAddItem() {
    const product = products.find(p => p.id === productId)

    if (!product || amount < 1) return

    setItems(prev => {
      const exists = prev.find(i => i.product.id === product.id)

      if (exists) {
        return prev.map(i =>
          i.product.id === product.id ? { ...i, amount: i.amount + amount } : i
        )
      }

      return [...prev, { product, amount }]
    })

    setAmount(1)
  }

  function handleRemoveItem(id: string) {
    setItems(prev => prev.filter(i => i.product.id !== id))
  }

  async function handleCreateOrder(formData: FormData) {
    const table = Number(formData.get('table'))
    const name = String(formData.get('name') ?? '')

    if (!Number.isInteger(table) || table < 1) {
      toast.error('Indique um número de mesa válido')
      return
    }

    if (items.length === 0) {
      toast.error('Adicione pelo menos um produto')
      return
    }

    setLoading(true)

    const result = await createOrder({
      table,
      name,
      items: items.map(i => ({ product_id: i.product.id, amount: i.amount }))
    })

    setLoading(false)

    if (result?.error) {
      toast.error(result.error)
      return
    }

    toast.success('Pedido criado com sucesso')
    router.push('/dashboard')
    router.refresh()
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-8">
      <h1 className="mb-6 text-center text-2xl font-bold text-white sm:text-3xl">
        Novo Pedido
      </h1>

      <form
        action={handleCreateOrder}
        className="flex w-full max-w-md flex-col gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="table" className="text-sm font-medium text-white">
            Mesa
          </label>
          <input
            id="table"
            name="table"
            type="number"
            min={1}
            required
            placeholder="Número da mesa"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium text-white">
            Cliente (opcional)
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Nome do cliente"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="product" className="text-sm font-medium text-white">
            Produto
          </label>

          <div className="flex gap-2">
            <select
              id="product"
              value={productId}
              onChange={e => setProductId(e.target.value)}
              className={`${inputClass} min-w-0 flex-1`}
            >
              {products.map(product => (
                <option
                  key={product.id}
                  value={product.id}
                  className="bg-dark-900"
                >
                  {product.name}
                </option>
              ))}
            </select>

            <input
              type="number"
              min={1}
              value={amount}
              onChange={e => setAmount(Number(e.target.value))}
              aria-label="Quantidade"
              className={`${inputClass} w-20 px-2 text-center`}
            />

            <button
              type="button"
              onClick={handleAddItem}
              aria-label="Adicionar produto"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-green-900 text-green-900 transition-colors hover:bg-green-900/10"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>

        {items.length > 0 && (
          <ul className="flex flex-col gap-2">
            {items.map(item => (
              <li
                key={item.product.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-dark-900 p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    {item.amount}x {item.product.name}
                  </p>
                  <p className="text-xs text-gray-100">
                    {currency.format(item.product.price * item.amount)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemoveItem(item.product.id)}
                  aria-label={`Remover ${item.product.name}`}
                  className="text-gray-100 transition-colors hover:text-red-900"
                >
                  <Trash2 size={18} />
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-gray-100">Total</span>
          <strong className="text-lg text-white">
            {currency.format(total)}
          </strong>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="h-12 rounded-lg bg-green-900 font-semibold text-dark-900 transition-colors hover:bg-green-900/90"
        >
          {loading ? 'A criar...' : 'Criar pedido'}
        </button>
      </form>
    </main>
  )
}
