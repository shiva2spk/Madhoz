'use client'

import Link from 'next/link'
import { Home, ShoppingBag, Heart, User, Grid } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export function MobileBottomNav() {
  const pathname = usePathname()
  const { getCartCount, wishlist, setCartOpen } = useStore()

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Shop', href: '/shop', icon: Grid },
    { name: 'Cart', href: '#', icon: ShoppingBag, onClick: () => setCartOpen(true), count: getCartCount() },
    { name: 'Wishlist', href: '/wishlist', icon: Heart, count: wishlist.length },
    { name: 'Account', href: '/account', icon: User },
  ]

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-background border-t z-40 safe-area-bottom">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          if (item.onClick) {
            return (
              <button
                key={item.name}
                onClick={item.onClick}
                className={cn(
                  'flex flex-col items-center justify-center gap-1 flex-1 h-full relative',
                  isActive ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                <Icon size={20} />
                <span className="text-xs">{item.name}</span>
                {item.count && item.count > 0 ? (
                  <span className="absolute top-2 right-1/2 translate-x-4 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center">
                    {item.count}
                  </span>
                ) : null}
              </button>
            )
          }

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center gap-1 flex-1 h-full relative',
                isActive ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <Icon size={20} />
              <span className="text-xs">{item.name}</span>
              {item.count && item.count > 0 ? (
                <span className="absolute top-2 right-1/2 translate-x-4 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center">
                  {item.count}
                </span>
              ) : null}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
