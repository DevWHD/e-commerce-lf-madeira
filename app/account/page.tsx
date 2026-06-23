import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import Link from 'next/link'
import { auth } from '@/lib/auth'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'

export const metadata = {
  title: 'Minha Conta - LF Madeira Real',
  description: 'Gerencie sua conta e pedidos',
}

async function UserAccountContent() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    redirect('/sign-in')
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl font-bold text-foreground mb-8" style={{ fontFamily: 'var(--font-playfair)' }}>
            Minha Conta
          </h1>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Sidebar */}
            <div className="md:col-span-1">
              <div className="bg-card p-6 rounded-lg border border-border sticky top-24 space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Perfil</h3>
                  <p className="text-sm text-muted-foreground">{session.user.name}</p>
                  <p className="text-xs text-muted-foreground">{session.user.email}</p>
                </div>

                <nav className="space-y-2">
                  <Link
                    href="/account"
                    className="block p-2 text-sm rounded transition bg-primary text-primary-foreground"
                  >
                    Dados Pessoais
                  </Link>
                  <Link
                    href="/account/orders"
                    className="block p-2 text-sm rounded transition text-muted-foreground hover:text-foreground hover:bg-muted"
                  >
                    Meus Pedidos
                  </Link>
                  <Link
                    href="/account/addresses"
                    className="block p-2 text-sm rounded transition text-muted-foreground hover:text-foreground hover:bg-muted"
                  >
                    Endereços
                  </Link>
                </nav>
              </div>
            </div>

            {/* Content */}
            <div className="md:col-span-2 space-y-8">
              {/* Personal Information */}
              <div className="bg-card p-8 rounded-lg border border-border">
                <h2 className="text-2xl font-semibold text-foreground mb-6">Dados Pessoais</h2>

                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-semibold text-foreground">Nome</label>
                    <p className="mt-2 text-foreground">{session.user.name}</p>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground">Email</label>
                    <p className="mt-2 text-foreground">{session.user.email}</p>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground">Status de Email</label>
                    <p className="mt-2">
                      {session.user.emailVerified ? (
                        <span className="text-green-600">✓ Verificado</span>
                      ) : (
                        <span className="text-orange-600">⚠ Não verificado</span>
                      )}
                    </p>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground">Membro desde</label>
                    <p className="mt-2 text-foreground">
                      {new Date(session.user.createdAt).toLocaleDateString('pt-BR')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-4">
                      Para editar seus dados ou alterar sua senha, entre em contato conosco.
                    </p>
                    <Link href="/contact">
                      <Button className="bg-primary text-primary-foreground hover:bg-secondary">
                        Fale Conosco
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card p-6 rounded-lg border border-border">
                  <h3 className="text-sm font-semibold text-muted-foreground">Total de Pedidos</h3>
                  <p className="text-3xl font-bold text-primary mt-2">0</p>
                </div>
                <div className="bg-card p-6 rounded-lg border border-border">
                  <h3 className="text-sm font-semibold text-muted-foreground">Total Gasto</h3>
                  <p className="text-3xl font-bold text-primary mt-2">R$ 0,00</p>
                </div>
              </div>

              {/* Actions */}
              <div className="bg-muted p-6 rounded-lg space-y-4">
                <h3 className="font-semibold text-foreground">Ações</h3>
                <div className="flex gap-3 flex-col">
                  <Link href="/shop">
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-secondary">
                      Continuar Comprando
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default UserAccountContent
