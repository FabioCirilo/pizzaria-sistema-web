import { api } from '@/services/api'
import { cookies } from 'next/headers'
import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'

export default function Home() {
  async function handleLogin(formData: FormData) {
    'use server'

    const email = formData.get('email')
    const password = formData.get('password')

    if (email === '' && password === '') {
      return
    }

    try {
      const response = await api.post('/session', {
        email,
        password
      })

      if (!response.data.token) {
        return
      }

      console.log(response)

      // * Guardar token do usuario
      const expressTime = 60 * 60 * 24 * 30 * 1000
      const cookieStore = await cookies()

      cookieStore.set('session', response.data.token, {
        maxAge: expressTime,
        path: '/',
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production'
      })
    } catch (err) {
      console.log('Err')
      console.log(err)
      return
    }

    redirect('/dashboard')
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-dark-900 px-4">
      <div className="flex w-full max-w-md flex-col items-center gap-8">
        <Image
          src="/logo-pizzaria.svg"
          alt="Logo Pizzaria"
          width={252}
          height={72}
        />

        <form
          action={handleLogin}
          className="flex w-full flex-col gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8"
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-medium text-white">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              placeholder="Digite o email"
              className="h-12 rounded-lg border border-white/10 bg-dark-900 px-4 text-white placeholder:text-gray-100 focus:border-green-900"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-white"
            >
              Senha
            </label>
            <input
              id="password"
              type="password"
              name="password"
              required
              placeholder="Digite a senha"
              className="h-12 rounded-lg border border-white/10 bg-dark-900 px-4 text-white placeholder:text-gray-100 focus:border-green-900"
            />
          </div>

          <button
            type="submit"
            className="mt-2 h-12 rounded-lg bg-green-900 font-semibold text-dark-900 transition-colors hover:bg-green-900/90"
          >
            Entrar
          </button>
        </form>
        <span className="text-sm text-gray-100">
          Ainda não tem uma conta?{' '}
          <Link
            href="/signup"
            className="font-semibold text-dark-700 underline-offset-4 transition-colors hover:underline"
          >
            Cadastra-se
          </Link>
        </span>
      </div>
    </main>
  )
}
