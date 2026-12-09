import { api } from '@/services/api'
import { Button } from '../components/button'
import { getCookieServer } from '@/lib/cookieServer'
import { redirect } from 'next/navigation'

export default function Category() {
  async function handleRegister(formData: FormData) {
    'use server'

    const name = formData.get('name')

    if (!name) return

    const data = {
      name
    }

    const token = await getCookieServer()

    try {
      await api.post('/category', data, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
    } catch (err) {
      console.log(err)
      return
    }

    redirect('/dashboard')
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-8">
      <h1 className="mb-6 text-center text-2xl font-bold text-white sm:text-3xl">
        Nova Categoria
      </h1>

      <form
        action={handleRegister}
        className="flex w-full max-w-md flex-col gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium text-white">
            Nome
          </label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Nome da categoria"
            required
            className="h-12 rounded-lg border border-white/10 bg-dark-900 px-4 text-white placeholder:text-gray-100 focus:border-green-900"
          />
        </div>

        <Button name="Cadastrar" />
      </form>
    </main>
  )
}
