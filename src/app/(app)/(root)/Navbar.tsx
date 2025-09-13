'use client'

import { MenuIcon } from 'lucide-react'
import { Poppins } from 'next/font/google'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import MobileNav from '@/app/(app)/(root)/MobileNav'
import NavbarItem from '@/app/(app)/(root)/NavbarItem'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['700'],
})

const navLinks = [
  { href: '/', children: 'Home' },
  { href: '/about', children: 'About' },
  { href: '/features', children: 'Features' },
  { href: '/pricing', children: 'Pricing' },
  { href: '/contact', children: 'Contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [mobileNavIsOpen, setMobileNavIsOpen] = useState(false)

  return (
    <nav
      aria-label="Main"
      className="flex h-20 justify-between border-b bg-white font-medium"
    >
      <Link
        href="/"
        className="focus-visible:-outline-offset-3 ml-6 flex items-center focus-visible:outline-2 focus-visible:outline-black focus-visible:ring-0"
      >
        <span className={cn('text-5xl font-semibold', poppins.className)}>funroad</span>
      </Link>

      <div className="hidden items-center gap-4 lg:flex">
        {navLinks.map((navLink) => (
          <NavbarItem
            key={navLink.href}
            href={navLink.href}
            isActive={pathname === navLink.href}
          >
            {navLink.children}
          </NavbarItem>
        ))}
      </div>

      <div className="hidden lg:flex">
        <Button
          asChild
          variant="secondary"
          className="h-full rounded-none border-b-0 border-l border-r-0 border-t-0 bg-white px-12 text-lg hover:bg-pink-400 focus-visible:-outline-offset-4 motion-safe:transition-colors"
        >
          <Link href="/login">Login</Link>
        </Button>

        <Button
          asChild
          className="h-full rounded-none border-b-0 border-l border-r-0 border-t-0 bg-black px-12 text-lg text-white hover:bg-pink-400 hover:text-black focus-visible:-outline-offset-4 focus-visible:outline-pink-400 motion-safe:transition-colors"
        >
          <Link href="/register">Start Selling</Link>
        </Button>
      </div>

      <div className="flex items-center justify-center lg:hidden">
        <Button
          aria-labelledby="mobile-nav-trigger"
          variant="ghost"
          className="mr-2 size-12 border-transparent bg-white p-0 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black focus-visible:ring-0"
          onClick={() => {
            setMobileNavIsOpen(true)
          }}
        >
          <span
            id="mobile-nav-trigger"
            className="sr-only"
          >
            Open Navigation
          </span>
          <MenuIcon />
        </Button>
      </div>

      <MobileNav
        items={navLinks}
        isOpen={mobileNavIsOpen}
        setIsOpen={setMobileNavIsOpen}
      />
    </nav>
  )
}
