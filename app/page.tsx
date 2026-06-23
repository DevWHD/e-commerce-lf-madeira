import Link from 'next/link'
import Image from 'next/image'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-16 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight" style={{ fontFamily: 'var(--font-playfair)' }}>
                  Móveis Artesanais em Madeira Maciça
                </h1>
                <p className="text-lg text-muted-foreground max-w-md">
                  Qualidade, tradição e sustentabilidade. Cada peça é um trabalho de arte criado com dedicação e maestria.
                </p>
                <div className="flex gap-4 pt-4">
                  <Link
                    href="/shop"
                    className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-secondary transition"
                  >
                    Explorar Catálogo
                  </Link>
                  <Link
                    href="/about"
                    className="px-8 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-primary-foreground transition"
                  >
                    Sobre Nós
                  </Link>
                </div>
              </div>

              <div className="relative h-96 md:h-96 rounded-lg overflow-hidden border-4 border-primary">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-50IfhnEEqI6t0vOMUArarp6Hq5bO0E.png"
                  alt="Móvel artesanal LF Madeira Real"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-center" style={{ fontFamily: 'var(--font-playfair)' }}>
              Categorias
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Conheça nossa variedade de móveis artesanais para cada ambiente da sua casa
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: 'Mesas', slug: 'mesas', icon: '🪑' },
                { name: 'Cadeiras', slug: 'cadeiras', icon: '🪑' },
                { name: 'Armários', slug: 'armarios', icon: '🚪' },
                { name: 'Camas', slug: 'camas', icon: '🛏️' },
                { name: 'Decoração', slug: 'decoracao', icon: '✨' },
                { name: 'Sob Encomenda', slug: 'sob-encomenda', icon: '🎨' },
              ].map((category) => (
                <Link
                  key={category.slug}
                  href={`/shop?category=${category.slug}`}
                  className="group p-6 bg-background border-2 border-border rounded-lg hover:border-primary hover:shadow-lg transition"
                >
                  <div className="text-5xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Explore nossa coleção
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center" style={{ fontFamily: 'var(--font-playfair)' }}>
              Por Que Escolher LF Madeira Real
            </h2>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  title: 'Madeira Maciça',
                  description: 'Utilizamos apenas madeira de alta qualidade, selecionada com cuidado',
                },
                {
                  title: 'Artesanato',
                  description: 'Cada peça é feita à mão com técnicas tradicionais e modernas',
                },
                {
                  title: 'Durável',
                  description: 'Móveis que durão gerações com manutenção adequada',
                },
                {
                  title: 'Sustentável',
                  description: 'Compromisso com práticas ecologicamente responsáveis',
                },
              ].map((feature, idx) => (
                <div key={idx} className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">✓</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
              Pronto para Transformar Seus Ambientes?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Entre em contato conosco para conhecer melhor nossas peças e possibilidades de customização
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/shop"
                className="px-8 py-3 bg-primary-foreground text-primary font-semibold rounded-lg hover:opacity-90 transition"
              >
                Ver Catálogo Completo
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 border-2 border-primary-foreground text-primary-foreground font-semibold rounded-lg hover:bg-primary-foreground hover:text-primary transition"
              >
                Fale Conosco
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
