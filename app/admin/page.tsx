import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import Link from 'next/link'
import { auth } from '@/lib/auth'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { getAdminStats } from '@/app/actions/admin'

export const metadata = {
  title: 'Painel Admin - LF Madeira Real',
  description: 'Gerenciar loja',
}

async function AdminDashboard() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    redirect('/sign-in')
  }

  // Simple role check - in production, implement proper RBAC
  // For now, only allow the user who created the system
  let stats = null
  let isAdmin = false

  try {
    stats = await getAdminStats()
    isAdmin = true
  } catch (error) {
    console.error('[v0] Admin access denied:', error)
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Acesso Negado</h1>
            <p className="text-muted-foreground mb-6">Você não tem permissão para acessar o painel admin</p>
            <Link href="/" className="text-primary hover:text-secondary">
              Voltar para home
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
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>
              Painel Admin
            </h1>
            <p className="text-muted-foreground">Gerenciar produtos, pedidos e usuários da loja</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {/* Stats Cards */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground">Total de Produtos</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{stats?.totalProducts || 0}</p>
                </div>
                <span className="text-2xl">📦</span>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground">Total de Pedidos</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{stats?.totalOrders || 0}</p>
                </div>
                <span className="text-2xl">📋</span>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground">Total de Usuários</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{stats?.totalUsers || 0}</p>
                </div>
                <span className="text-2xl">👥</span>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground">Receita Total</p>
                  <p className="text-3xl font-bold text-primary mt-2">
                    R$ {(stats?.totalRevenue || 0).toFixed(2)}
                  </p>
                </div>
                <span className="text-2xl">💰</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Products Section */}
            <div className="bg-card p-8 rounded-lg border border-border">
              <h2 className="text-2xl font-semibold text-foreground mb-6">Produtos</h2>

              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Gerencie o catálogo de produtos, adicione, edite ou remova itens.
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <Link href="/admin/products">
                    <button className="w-full py-2 px-4 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition font-medium text-sm">
                      Ver Produtos
                    </button>
                  </Link>
                  <Link href="/admin/products/new">
                    <button className="w-full py-2 px-4 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition font-medium text-sm">
                      Novo Produto
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Orders Section */}
            <div className="bg-card p-8 rounded-lg border border-border">
              <h2 className="text-2xl font-semibold text-foreground mb-6">Pedidos</h2>

              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Acompanhe todos os pedidos, suas statuses e atualize informações.
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <Link href="/admin/orders">
                    <button className="w-full py-2 px-4 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition font-medium text-sm">
                      Ver Pedidos
                    </button>
                  </Link>
                  <div className="py-2 px-4 bg-muted rounded-lg text-center">
                    <p className="text-xs text-muted-foreground">Pendentes</p>
                    <p className="font-bold text-foreground">{stats?.pendingOrders || 0}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Users Section */}
            <div className="bg-card p-8 rounded-lg border border-border">
              <h2 className="text-2xl font-semibold text-foreground mb-6">Usuários</h2>

              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Visualize e gerencie os usuários cadastrados na plataforma.
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <Link href="/admin/users">
                    <button className="w-full py-2 px-4 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition font-medium text-sm">
                      Ver Usuários
                    </button>
                  </Link>
                  <div className="py-2 px-4 bg-muted rounded-lg text-center">
                    <p className="text-xs text-muted-foreground">Total</p>
                    <p className="font-bold text-foreground">{stats?.totalUsers || 0}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Settings Section */}
            <div className="bg-card p-8 rounded-lg border border-border">
              <h2 className="text-2xl font-semibold text-foreground mb-6">Configurações</h2>

              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Configure opções gerais da loja, frete, impostos e mais.
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <Link href="/admin/settings">
                    <button className="w-full py-2 px-4 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition font-medium text-sm">
                      Configurações
                    </button>
                  </Link>
                  <Link href="/">
                    <button className="w-full py-2 px-4 border-2 border-muted text-muted-foreground rounded-lg hover:border-primary hover:text-primary transition font-medium text-sm">
                      Voltar
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Help Section */}
          <div className="mt-12 p-6 bg-muted rounded-lg border border-border">
            <h3 className="font-semibold text-foreground mb-2">Precisa de Ajuda?</h3>
            <p className="text-sm text-muted-foreground">
              Entre em contato conosco para suporte com o painel de administração.
            </p>
            <Link href="/contact" className="text-sm text-primary hover:text-secondary font-semibold mt-2 inline-block">
              Fale Conosco →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AdminDashboard
