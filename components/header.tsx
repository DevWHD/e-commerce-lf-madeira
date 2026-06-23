'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { authClient } from '@/lib/auth-client'
import { ThemeToggle } from './theme-toggle'

export function Header() {
  const [session, setSession] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    async function checkSession() {
      try {
        const { data } = await authClient.getSession()
        setSession(data)
      } catch (error) {
        console.error('[v0] Error checking session:', error)
      } finally {
        setIsLoading(false)
      }
    }
    checkSession()
  }, [])

  const handleLogout = async () => {
    await authClient.signOut()
    setSession(null)
    router.push('/')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary">
              <Image
                src="/images/lf-madeira-logo.jpeg"
                alt="LF Madeira Real"
                fill
                className="object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-foreground leading-tight">LF Madeira</h1>
              <p className="text-xs text-muted-foreground">Real Artesanal</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/shop" className="text-sm font-medium text-foreground hover:text-primary transition">
              Catálogo
            </Link>
            <Link href="/about" className="text-sm font-medium text-foreground hover:text-primary transition">
              Sobre
            </Link>
            <Link href="/contact" className="text-sm font-medium text-foreground hover:text-primary transition">
              Contato
            </Link>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-4">
            <ThemeToggle />

            <Link href="/cart" className="text-sm font-medium text-foreground hover:text-primary transition">
              🛒 Carrinho
            </Link>

            {!isLoading && (
              <>
                {session?.user ? (
                  <div className="flex items-center gap-4">
                    <Link href="/account" className="text-sm font-medium text-foreground hover:text-primary transition">
                      Conta
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="px-3 py-2 text-xs font-medium rounded-md bg-muted text-foreground hover:bg-primary hover:text-primary-foreground transition"
                    >
                      Sair
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Link
                      href="/sign-in"
                      className="px-3 py-2 text-xs font-medium text-foreground hover:text-primary transition"
                    >
                      Entrar
                    </Link>
                    <Link
                      href="/sign-up"
                      className="px-3 py-2 text-xs font-medium rounded-md bg-primary text-primary-foreground hover:bg-secondary transition"
                    >
                      Cadastro
                    </Link>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
