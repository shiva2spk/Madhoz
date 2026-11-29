'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  User,
  Sun,
  Moon,
  ChevronDown,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useStore } from '@/lib/store'
import { categories } from '@/lib/data/products'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const {
    getCartCount,
    wishlist,
    theme,
    toggleTheme,
    isMobileMenuOpen,
    setMobileMenuOpen,
    setCartOpen,
    searchQuery,
    setSearchQuery,
  } = useStore()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    {
      name: 'Jewellery',
      href: '/categories/artificial-jewellery',
      dropdown: categories.find((c) => c.slug === 'artificial-jewellery')?.subcategories,
    },
    {
      name: 'Flowers',
      href: '/categories/decorative-flowers',
      dropdown: categories.find((c) => c.slug === 'decorative-flowers')?.subcategories,
    },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <>
      <motion.header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-background/95 backdrop-blur-md shadow-sm'
            : 'bg-background'
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Top bar */}
        <div className="bg-primary text-primary-foreground text-center py-2 text-sm">
          <p>Free Shipping on Orders Above ₹999 | Use Code: MADHO10 for 10% Off</p>
        </div>

        {/* Main navbar */}
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <motion.div
                className="font-serif text-xl lg:text-2xl font-bold text-primary"
                whileHover={{ scale: 1.02 }}
              >
                Madho Artificial
              </motion.div>
            </Link>

            {/* Desktop navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className="flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.name}
                    {link.dropdown && <ChevronDown size={14} />}
                  </Link>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {link.dropdown && activeDropdown === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full left-0 mt-2 w-48 bg-card rounded-lg shadow-lg border overflow-hidden"
                      >
                        {link.dropdown.map((sub) => (
                          <Link
                            key={sub.slug}
                            href={`/shop?category=${sub.slug}`}
                            className="block px-4 py-2 text-sm hover:bg-muted transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 lg:gap-4">
              {/* Search toggle */}
              <button
                className="p-2 hover:bg-muted rounded-full transition-colors"
                onClick={() => setShowSearch(!showSearch)}
                aria-label="Search"
              >
                <Search size={20} />
              </button>

              {/* Theme toggle */}
              <button
                className="hidden lg:flex p-2 hover:bg-muted rounded-full transition-colors"
                onClick={toggleTheme}
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="hidden lg:flex p-2 hover:bg-muted rounded-full transition-colors relative"
              >
                <Heart size={20} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Account */}
              <Link
                href="/account"
                className="hidden lg:flex p-2 hover:bg-muted rounded-full transition-colors"
              >
                <User size={20} />
              </Link>

              {/* Cart */}
              <button
                className="p-2 hover:bg-muted rounded-full transition-colors relative"
                onClick={() => setCartOpen(true)}
                aria-label="Cart"
              >
                <ShoppingBag size={20} />
                {getCartCount() > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                    {getCartCount()}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        <AnimatePresence>
          {showSearch && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t overflow-hidden"
            >
              <div className="container mx-auto px-4 py-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (searchQuery.trim()) {
                      window.location.href = `/shop?search=${encodeURIComponent(searchQuery)}`
                    }
                  }}
                  className="flex gap-2"
                >
                  <Input
                    type="search"
                    placeholder="Search for jewellery, flowers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit">Search</Button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'tween' }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-foreground/20"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="absolute left-0 top-0 h-full w-80 bg-background shadow-xl p-6 pt-24 overflow-y-auto">
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <div key={link.name}>
                    <Link
                      href={link.href}
                      className="text-lg font-medium hover:text-primary transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                    {link.dropdown && (
                      <div className="mt-2 pl-4 flex flex-col gap-2">
                        {link.dropdown.map((sub) => (
                          <Link
                            key={sub.slug}
                            href={`/shop?category=${sub.slug}`}
                            className="text-sm text-muted-foreground hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              <div className="mt-8 pt-8 border-t flex flex-col gap-4">
                <Link
                  href="/wishlist"
                  className="flex items-center gap-3 text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Heart size={20} />
                  Wishlist ({wishlist.length})
                </Link>
                <Link
                  href="/account"
                  className="flex items-center gap-3 text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <User size={20} />
                  My Account
                </Link>
                <button
                  className="flex items-center gap-3 text-sm"
                  onClick={toggleTheme}
                >
                  {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                  {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer for fixed header */}
      <div className="h-[104px] lg:h-[112px]" />
    </>
  )
}
