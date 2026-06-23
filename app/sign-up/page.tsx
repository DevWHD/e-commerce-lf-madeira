import { redirect } from 'next/navigation'
import Link from 'next/link'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { AuthForm } from '@/components/auth-form'

export const metadata = {
  title: 'Cadastro - LF Madeira Real',
  description: 'Crie uma nova conta em LF Madeira Real',
}

export default async function SignUpPage() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (session?.user) {
    redirect('/')
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>
              Criar Conta
            </h1>
            <p className="text-muted-foreground">
              Junte-se à nossa comunidade de apreciadores de móveis artesanais
            </p>
          </div>

          <div className="bg-card p-8 rounded-lg border border-border">
            <AuthForm mode="sign-up" />

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-center text-sm text-muted-foreground">
                Já tem uma conta?{' '}
                <Link href="/sign-in" className="font-semibold text-primary hover:text-secondary transition">
                  Faça login aqui
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
