import { Metadata } from 'next'
import { Header } from './components/header'
import { OrderProvider } from '@/providers/order'

export const metadata: Metadata = {
  title: 'Pizzaria - Sistema web',
  description: 'A melhor pizzaria de Angola'
}

export default function DashboardLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className="min-h-full flex flex-col">
      <Header />
      <OrderProvider>{children}</OrderProvider>
    </div>
  )
}
