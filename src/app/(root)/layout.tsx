import { ReactNode } from 'react'

import Navbar from '@/app/(root)/Navbar'

interface HomeLayoutProps {
  children: ReactNode
}

export default function HomeLayout({ children }: HomeLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      {children}
    </div>
  )
}
