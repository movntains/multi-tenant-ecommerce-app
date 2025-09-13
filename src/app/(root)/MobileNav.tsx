import Link from 'next/link'
import { ReactNode } from 'react'

import { ScrollArea } from '@/components/ui/scroll-area'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'

interface NavbarItem {
  href: string
  children: ReactNode
}

interface MobileNavProps {
  items: NavbarItem[]
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}

export default function MobileNav(props: MobileNavProps) {
  const { items, isOpen, setIsOpen } = props

  return (
    <Sheet
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <SheetContent
        side="left"
        className="p-0 transition-none"
      >
        <SheetHeader className="border-b p-4">
          <SheetTitle>Navigation Menu</SheetTitle>
        </SheetHeader>

        <ScrollArea className="flex h-full flex-col overflow-y-auto pb-2">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex w-full items-center p-4 text-left text-base font-medium hover:bg-black hover:text-white focus-visible:ring-0 focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-black"
              onClick={() => {
                setIsOpen(false)
              }}
            >
              {item.children}
            </Link>
          ))}

          <div className="border-t">
            <Link
              href="/login"
              className="flex w-full items-center p-4 text-left text-base font-medium hover:bg-black hover:text-white focus-visible:ring-0 focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-black"
              onClick={() => {
                setIsOpen(false)
              }}
            >
              Log In
            </Link>

            <Link
              href="/register"
              className="flex w-full items-center p-4 text-left text-base font-medium hover:bg-black hover:text-white focus-visible:ring-0 focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-black"
              onClick={() => {
                setIsOpen(false)
              }}
            >
              Start Selling
            </Link>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  )
}
