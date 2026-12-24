
import type { ReactNode } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'

type AppLayoutProps = {
  children: ReactNode
}

function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex min-h-screen bg-[#11253c]">
      {/* Боковое меню */}
      <Sidebar />

      {/* Правая часть */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Верхняя панель */}
        <Header />

        {/* Содержимое страницы */}
        <main className="flex-1 p-[24px]">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AppLayout
