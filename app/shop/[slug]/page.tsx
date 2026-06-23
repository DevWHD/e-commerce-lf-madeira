'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { getProductBySlug } from '@/app/actions/products'
import { addToCart } from '@/app/actions/cart'

export default function ProductPage({ params }: { params: { slug: string } }) {
  const [product, setProduct] = useState<any>(null)
  const [quantity, setQuantity] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const router = useRouter()

  useEffect(() => {
    async function loadProduct() {
      try {
        const data = await getProductBySlug(params.slug)
        if (!data) {
          router.push('/shop')
          return
        }
        setProduct(data)
      } catch (error) {
        console.error('[v0] Error loading product:', error)
        router.push('/shop')
      } finally {
        setIsLoading(false)
      }
    }

    loadProduct()
  }, [params.slug, router])

  const handleAddToCart = async () => {
    if (!product) return

    setIsAddingToCart(true)
    try {
      await addToCart(product.id, quantity)
      alert('Produto adicionado ao carrinho!')
    } catch (error) {
      console.error('[v0] Error adding to cart:', error)
      alert('Erro ao adicionar produto ao carrinho')
    } finally {
      setIsAddingToCart(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 gap-12 animate-pulse">
            <div className="h-96 rounded-lg bg-muted" />
            <div className="space-y-6">
              <div className="h-8 w-3/4 bg-muted rounded" />
              <div className="h-6 w-1/2 bg-muted rounded" />
              <div className="h-32 bg-muted rounded" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Produto não encontrado</h1>
            <Link href="/shop" className="text-primary hover:text-secondary">
              Voltar para o catálogo
            </Link>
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
          {/* Breadcrumb */}
          <div className="mb-8 text-sm">
            <Link href="/shop" className="text-muted-foreground hover:text-foreground">
              Catálogo
            </Link>
            <span className="text-muted-foreground mx-2">/</span>
            <span className="text-foreground font-medium">{product.name}</span>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Images */}
            <div className="space-y-4">
              <div className="relative h-96 md:h-96 bg-card rounded-lg overflow-hidden border border-border">
                {product.images?.[0] ? (
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-6xl">🪑</span>
                  </div>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {product.images && product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.slice(0, 4).map((image: string, idx: number) => (
                    <div
                      key={idx}
                      className="relative h-20 bg-card rounded-lg overflow-hidden border border-border cursor-pointer hover:border-primary transition"
                    >
                      <Image
                        src={image}
                        alt={`${product.name} - imagem ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>
                  {product.name}
                </h1>
                <p className="text-muted-foreground">{product.material || 'Madeira artesanal'}</p>
              </div>

              {/* Price */}
              <div className="space-y-2">
                <div className="flex items-baseline gap-4">
                  <span className="text-4xl font-bold text-primary">
                    R$ {Number(product.price).toFixed(2)}
                  </span>
                  {product.compareAtPrice && (
                    <span className="text-lg text-muted-foreground line-through">
                      R$ {Number(product.compareAtPrice).toFixed(2)}
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              {product.description && (
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Descrição</h3>
                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                </div>
              )}

              {/* Details */}
              <div className="bg-card p-6 rounded-lg border border-border space-y-4">
                {product.dimensions && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Dimensões</h4>
                    <p className="text-sm text-muted-foreground">
                      {typeof product.dimensions === 'object'
                        ? JSON.stringify(product.dimensions)
                        : product.dimensions}
                    </p>
                  </div>
                )}

                {product.material && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Material</h4>
                    <p className="text-sm text-muted-foreground">{product.material}</p>
                  </div>
                )}

                {product.wood && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Tipo de Madeira</h4>
                    <p className="text-sm text-muted-foreground">{product.wood}</p>
                  </div>
                )}

                {product.finish && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Acabamento</h4>
                    <p className="text-sm text-muted-foreground">{product.finish}</p>
                  </div>
                )}
              </div>

              {/* Stock & Actions */}
              <div className="space-y-4 pt-6 border-t border-border">
                {product.stock > 0 ? (
                  <>
                    <div className="flex items-center gap-4">
                      <label htmlFor="quantity" className="font-semibold text-foreground">
                        Quantidade:
                      </label>
                      <input
                        id="quantity"
                        type="number"
                        min="1"
                        max={product.stock}
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-20 px-3 py-2 border border-border rounded-lg bg-card text-foreground"
                      />
                    </div>

                    <Button
                      onClick={handleAddToCart}
                      disabled={isAddingToCart}
                      className="w-full bg-primary text-primary-foreground hover:bg-secondary py-6 text-lg"
                    >
                      {isAddingToCart ? 'Adicionando...' : 'Adicionar ao Carrinho'}
                    </Button>
                  </>
                ) : (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-700 font-semibold">Fora de estoque</p>
                    <p className="text-sm text-red-600 mt-1">
                      Este produto atualmente não está disponível. Entre em contato conosco para mais informações.
                    </p>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Dúvidas?</strong> Entre em contato conosco para mais informações sobre este produto, customizações ou tempo de entrega.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
