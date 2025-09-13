import { ReactNode } from 'react'

import Footer from '@/app/(app)/(root)/Footer'
import Navbar from '@/app/(app)/(root)/Navbar'
import SkipLink from '@/components/SkipLink'

interface HomeLayoutProps {
  children: ReactNode
}

export default function HomeLayout({ children }: HomeLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />

      <Navbar />

      <main
        id="main"
        className="flex-1 bg-[#F4F4F0]"
      >
        {children}
      </main>

      <Footer />
    </div>
  )
}
