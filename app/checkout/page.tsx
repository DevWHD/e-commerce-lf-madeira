'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { getCart, clearCart } from '@/app/actions/cart'
import { authClient } from '@/lib/auth-client'

export default function CheckoutPage() {
  const [cart, setCart] = useState<any>({ items: [], total: 0 })
  const [session, setSession] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  // Form states
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [street, setStreet] = useState('')
  const [number, setNumber] = useState('')
  const [complement, setComplement] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('SP')
  const [zipCode, setZipCode] = useState('')
  const [notes, setNotes] = useState('')

  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true)
        const [cartData, sessionData] = await Promise.all([
          getCart(),
          authClient.getSession(),
        ])

        if (cartData.items.length === 0) {
          router.push('/cart')
          return
        }

        setCart(cartData)
        if (sessionData?.data?.user) {
          setSession(sessionData.data)
          setEmail(sessionData.data.user.email)
          setFullName(sessionData.data.user.name || '')
        }
      } catch (error) {
        console.error('[v0] Error loading checkout data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      // Validate form
      if (!fullName || !email || !phone || !street || !number || !city || !zipCode) {
        throw new Error('Por favor, preencha todos os campos obrigatórios')
      }

      // Prepare order data
      const orderData = {
        fullName,
        email,
        phone,
        shippingAddress: {
          street,
          number,
          complement,
          city,
          state,
          zipCode,
        },
        notes,
        items: cart.items,
        total: cart.total,
      }

      // In production, this would:
      // 1. Create order in database
      // 2. Generate Mercado Pago preference
      // 3. Redirect to Mercado Pago checkout
      
      console.log('[v0] Order data:', orderData)

      // For now, show success message and redirect
      alert(
        'Pedido preparado com sucesso!\n\nEm breve você será redirecionado para o Mercado Pago para completar o pagamento.\n\nNota: Configure a chave MERCADOPAGO_ACCESS_TOKEN para ativar os pagamentos reais.'
      )

      await clearCart()
      router.push('/')
    } catch (err: any) {
      setError(err.message || 'Erro ao processar o pedido')
      console.error('[v0] Checkout error:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Carregando...</p>
        </main>
        <Footer />
      </div>
    )
  }

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">Carrinho vazio</p>
            <Link href="/shop" className="text-primary hover:text-secondary">
              Continuar comprando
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
          <h1 className="text-4xl font-bold text-foreground mb-8" style={{ fontFamily: 'var(--font-playfair)' }}>
            Finalizar Compra
          </h1>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-8">
                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                    {error}
                  </div>
                )}

                {!session?.user && (
                  <div className="p-4 bg-blue-50 border border-blue-200 text-blue-700 rounded-lg text-sm">
                    <p className="mb-2">
                      <strong>Dica:</strong> Faça login para uma experiência melhor e acompanhar seus pedidos.
                    </p>
                    <Link href="/sign-in" className="font-semibold hover:underline">
                      Fazer login →
                    </Link>
                  </div>
                )}

                {/* Personal Information */}
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold text-foreground">Informações Pessoais</h2>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Nome Completo *</Label>
                      <Input
                        id="fullName"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone/WhatsApp *</Label>
                    <Input
                      id="phone"
                      type="tel"
placeholder="21974958868"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold text-foreground">Endereço de Entrega</h2>

                  <div className="space-y-2">
                    <Label htmlFor="street">Rua *</Label>
                    <Input
                      id="street"
                      type="text"
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="number">Número *</Label>
                      <Input
                        id="number"
                        type="text"
                        value={number}
                        onChange={(e) => setNumber(e.target.value)}
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="complement">Complemento</Label>
                      <Input
                        id="complement"
                        type="text"
                        placeholder="Apto, bloco, etc"
                        value={complement}
                        onChange={(e) => setComplement(e.target.value)}
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">Cidade *</Label>
                      <Input
                        id="city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">Estado *</Label>
                      <Select value={state} onValueChange={setState} disabled={isSubmitting}>
                        <option value="AC">AC</option>
                        <option value="AL">AL</option>
                        <option value="AP">AP</option>
                        <option value="AM">AM</option>
                        <option value="BA">BA</option>
                        <option value="CE">CE</option>
                        <option value="DF">DF</option>
                        <option value="ES">ES</option>
                        <option value="GO">GO</option>
                        <option value="MA">MA</option>
                        <option value="MT">MT</option>
                        <option value="MS">MS</option>
                        <option value="MG">MG</option>
                        <option value="PA">PA</option>
                        <option value="PB">PB</option>
                        <option value="PR">PR</option>
                        <option value="PE">PE</option>
                        <option value="PI">PI</option>
                        <option value="RJ">RJ</option>
                        <option value="RN">RN</option>
                        <option value="RS">RS</option>
                        <option value="RO">RO</option>
                        <option value="RR">RR</option>
                        <option value="SC">SC</option>
                        <option value="SP">SP</option>
                        <option value="SE">SE</option>
                        <option value="TO">TO</option>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="zipCode">CEP *</Label>
                    <Input
                      id="zipCode"
                      type="text"
                      placeholder="12345-678"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold text-foreground">Observações (Opcional)</h2>
                  <Textarea
                    placeholder="Dúvidas sobre customizações, cores, ou qualquer outra informação..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    disabled={isSubmitting}
                    rows={4}
                  />
                </div>

                {/* Submit */}
                <div className="flex gap-4 pt-8">
                  <Link href="/cart" className="flex-1">
                    <button className="w-full py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-primary-foreground transition disabled:opacity-50">
                      Voltar
                    </button>
                  </Link>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-secondary transition disabled:opacity-50"
                  >
                    {isSubmitting ? 'Processando...' : 'Ir para Pagamento'}
                  </button>
                </div>
              </form>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card p-8 rounded-lg border border-border sticky top-24 space-y-6">
                <h2 className="text-xl font-semibold text-foreground">Resumo do Pedido</h2>

                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {cart.items.map((item: any) => (
                    <div key={item.productId} className="flex justify-between text-sm py-2 border-b border-border">
                      <div>
                        <p className="font-medium text-foreground line-clamp-1">{item.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.quantity}x R$ {Number(item.price).toFixed(2)}
                        </p>
                      </div>
                      <p className="font-semibold text-foreground">
                        R$ {(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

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

                <p className="text-xs text-muted-foreground text-center bg-muted p-3 rounded">
                  Você será redirecionado para o Mercado Pago para completar o pagamento de forma segura.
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
