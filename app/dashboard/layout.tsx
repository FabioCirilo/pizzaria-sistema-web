import { Metadata } from 'next'
import { Header } from './components/header'

export const metadata: Metadata = {
  title: 'Pizzaria - Sistema web',
  description: 'A melhor pizzaria de Angola'
}

export default function DashboardLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className="min-h-full flex flex-col">
      <Header />
      {children}
    </div>
  )
}
