'use client'
import { LogOut } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { logout } from '../../service/actions/auth'
import { toast } from 'sonner'

export function Header() {
  const router = useRouter()

  async function handleLogout() {
    await logout()
    router.replace('/')
    toast.success('Sessão terminada')
    router.refresh()
  }

  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-dark-900/90 backdrop-blur">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-4">
        <Link href="/dashboard">
          <Image
            src="/logo-pizzaria.svg"
            alt="Logo Pizzaria"
            width={168}
            height={48}
            loading="eager"
          />
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/dashboard/category"
            className="text-sm font-medium text-white transition-colors hover:text-green-900"
          >
            Nova categoria
          </Link>

          <Link
            href="/dashboard/product"
            className="text-sm font-medium text-white transition-colors hover:text-green-900"
          >
            Produto
          </Link>

          <form action={handleLogout}>
            <button
              type="submit"
              aria-label="Sair"
              className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm font-medium text-white transition-colors hover:border-red-900 hover:text-red-900"
            >
              <LogOut size={24} />
            </button>
          </form>
        </nav>
      </div>
    </header>
  )
}
