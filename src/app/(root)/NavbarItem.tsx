import Link from 'next/link'
import { ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavbarItemProps {
  href: string
  children: ReactNode
  isActive?: boolean
}

export default function NavbarItem(props: NavbarItemProps) {
  const { children, href, isActive } = props

  return (
    <Button
      asChild
      variant="outline"
      className={cn(
        'rounded-full border-transparent bg-transparent px-3.5 text-lg hover:border-primary hover:bg-transparent motion-safe:transition-all',
        isActive && 'bg-black text-white hover:bg-black hover:text-white',
      )}
    >
      <Link href={href}>{children}</Link>
    </Button>
  )
}
