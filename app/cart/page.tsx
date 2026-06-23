'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { getCart, removeFromCart, updateCartQuantity, clearCart } from '@/app/actions/cart'

export default function CartPage() {
  const [cart, setCart] = useState<any>({ items: [], total: 0 })
  const [isLoading, setIsLoading] = useState(true)
  const [isUpdating, setIsUpdating] = useState(false)

  useEffect(() => {
    loadCart()
  }, [])

  const loadCart = async () => {
    try {
      setIsLoading(true)
      const cartData = await getCart()
      setCart(cartData)
    } catch (error) {
      console.error('[v0] Error loading cart:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRemoveItem = async (productId: number) => {
    try {
      setIsUpdating(true)
      const updatedCart = await removeFromCart(productId)
      setCart(updatedCart)
    } catch (error) {
      console.error('[v0] Error removing item:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleUpdateQuantity = async (productId: number, quantity: number) => {
    try {
      setIsUpdating(true)
      const updatedCart = await updateCartQuantity(productId, quantity)
      setCart(updatedCart)
    } catch (error) {
      console.error('[v0] Error updating quantity:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleClearCart = async () => {
    if (confirm('Tem certeza que deseja limpar o carrinho?')) {
      try {
        setIsUpdating(true)
        const updatedCart = await clearCart()
        setCart(updatedCart)
      } catch (error) {
        console.error('[v0] Error clearing cart:', error)
      } finally {
        setIsUpdating(false)
      }
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-pulse">
          <div className="h-8 w-1/4 mb-8 bg-muted rounded" />
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-24 rounded-lg bg-muted" />
            ))}
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl font-bold text-foreground mb-8" style={{ fontFamily: 'var(--font-playfair)' }}>
            Carrinho
          </h1>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              {cart.items.length === 0 ? (
                <div className="bg-card p-12 rounded-lg border border-border text-center">
                  <p className="text-lg text-muted-foreground mb-6">Seu carrinho está vazio</p>
                  <Link
                    href="/shop"
                    className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition"
                  >
                    Continuar Comprando
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.items.map((item: any) => (
                    <div
                      key={item.productId}
                      className="bg-card p-6 rounded-lg border border-border flex gap-6 items-start"
                    >
                      {/* Product Image */}
                      <div className="w-24 h-24 bg-muted rounded-lg flex-shrink-0 flex items-center justify-center">
                        {item.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover rounded"
                          />
                        ) : (
                          <span className="text-2xl">🪑</span>
                        )}
                      </div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <Link href={`/shop/product-${item.productId}`}>
                          <h3 className="font-semibold text-foreground hover:text-primary transition line-clamp-2">
                            {item.name}
                          </h3>
                        </Link>
                        <p className="text-sm text-muted-foreground mt-2">
                          R$ {Number(item.price).toFixed(2)} por unidade
                        </p>

                        {/* Quantity & Remove */}
                        <div className="flex items-center gap-4 mt-4">
                          <div className="flex items-center border border-border rounded-lg">
                            <button
                              onClick={() =>
                                handleUpdateQuantity(
                                  item.productId,
                                  item.quantity - 1
                                )
                              }
                              disabled={isUpdating}
                              className="px-3 py-1 text-muted-foreground hover:text-foreground disabled:opacity-50"
                            >
                              −
                            </button>
                            <span className="px-4 py-1 font-semibold">{item.quantity}</span>
                            <button
                              onClick={() =>
                                handleUpdateQuantity(
                                  item.productId,
                                  item.quantity + 1
                                )
                              }
                              disabled={isUpdating}
                              className="px-3 py-1 text-muted-foreground hover:text-foreground disabled:opacity-50"
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => handleRemoveItem(item.productId)}
                            disabled={isUpdating}
                            className="text-sm text-red-600 hover:text-red-700 disabled:opacity-50"
                          >
                            Remover
                          </button>
                        </div>
                      </div>

                      {/* Total */}
                      <div className="text-right">
                        <p className="font-bold text-lg text-primary">
                          R$ {(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={handleClearCart}
                    disabled={isUpdating}
                    className="text-sm text-red-600 hover:text-red-700 disabled:opacity-50 mt-4"
                  >
                    Limpar Carrinho
                  </button>
                </div>
              )}
            </div>

            {/* Order Summary */}
            {cart.items.length > 0 && (
              <div className="lg:col-span-1">
                <div className="bg-card p-8 rounded-lg border border-border sticky top-24 space-y-6">
                  <h2 className="text-xl font-semibold text-foreground">Resumo do Pedido</h2>

                  <div className="space-y-3 border-t border-b border-border py-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-semibold text-foreground">
                        R$ {Number(cart.total).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Frete</span>
                      <span className="font-semibold text-foreground">A calcular</span>
                    </div>
                  </div>

                  <div className="flex justify-between text-lg">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="font-bold text-primary">
                      R$ {Number(cart.total).toFixed(2)}
                    </span>
                  </div>

                  <Link href="/checkout">
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-secondary py-6 text-base">
                      Prosseguir para Checkout
                    </Button>
                  </Link>

                  <Link href="/shop">
                    <button className="w-full py-2 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-primary-foreground transition">
                      Continuar Comprando
                    </button>
                  </Link>

                  <p className="text-xs text-muted-foreground text-center">
                    ✓ Frete grátis em compras acima de R$ 500
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
