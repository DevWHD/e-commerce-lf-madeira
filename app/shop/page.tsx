import { Suspense } from 'react'
import ShopClient from './shop-client'

import Link from 'next/link'
import Image from 'next/image'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { getProducts, getCategories } from '@/app/actions/products'

function ProductGrid({ products, isLoading }: { products: any[], isLoading: boolean }) {
  if (isLoading) {
    return (
      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="space-y-4 animate-pulse">
            <div className="w-full h-64 rounded-lg bg-muted" />
            <div className="w-3/4 h-4 bg-muted rounded" />
            <div className="w-1/2 h-4 bg-muted rounded" />
          </div>
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">Nenhum produto encontrado</p>
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product: any) => (
        <Link key={product.id} href={`/shop/${product.slug}`}>
          <div className="group cursor-pointer">
            <div className="relative h-64 bg-card rounded-lg overflow-hidden border border-border group-hover:border-primary transition mb-4">
              {product.images?.[0] ? (
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-muted">
                  <span className="text-4xl">🪑</span>
                </div>
              )}
            </div>
            <h3 className="font-semibold text-foreground group-hover:text-primary transition line-clamp-2">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {product.description || 'Móvel artesanal em madeira maciça'}
            </p>
            <div className="flex items-center justify-between mt-3">
              <span className="font-bold text-lg text-primary">
                R$ {Number(product.price).toFixed(2)}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  R$ {Number(product.compareAtPrice).toFixed(2)}
                </span>
              )}
            </div>
            {product.stock > 0 ? (
              <p className="text-xs text-green-600 mt-2">Em estoque</p>
            ) : (
              <p className="text-xs text-red-600 mt-2">Fora de estoque</p>
            )}
          </div>
        </Link>
      ))}
    </div>
  )
}

function ShopContentInner() {
  const searchParams = useSearchParams()
  const category = searchParams.get('category') || 'all'
  const search = searchParams.get('search') || ''

  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true)
        const [productsData, categoriesData] = await Promise.all([
          getProducts(category === 'all' ? undefined : category, search || undefined),
          getCategories(),
        ])
        setProducts(productsData)
        setCategories(categoriesData)
      } catch (error) {
        console.error('[v0] Error loading shop data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [category, search])

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
              Nosso Catálogo
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Explore nossa coleção completa de móveis artesanais em madeira maciça
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-card p-6 rounded-lg border border-border sticky top-24">
                <h3 className="font-semibold text-foreground mb-4">Categorias</h3>
                <div className="space-y-3">
                  <Link
                    href="/shop"
                    className={`block text-sm p-2 rounded transition ${
                      category === 'all'
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    Todos os Produtos
                  </Link>

                  {categories.map((cat: any) => (
                    <Link
                      key={cat.id}
                      href={`/shop?category=${cat.slug}`}
                      className={`block text-sm p-2 rounded transition ${
                        category === cat.slug
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Products */}
            <div className="lg:col-span-3">
              <ProductGrid products={products} isLoading={isLoading} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default function ShopPage() {
  return (
    <Suspense fallback={null}>
      <ShopContentInner />
    </Suspense>
  )
}

