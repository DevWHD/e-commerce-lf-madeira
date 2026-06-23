import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
              Sobre LF Madeira Real
            </h1>
            <p className="text-lg opacity-90">
              Conheça a história e a missão por trás de cada móvel artesanal
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
                Nossa História
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                A LF Madeira Real nasceu da paixão pelo trabalho artesanal em madeira maciça. Desde o início, nosso compromisso é criar móveis que transcendem o funcional, tornando-se peças que carregam a história e o amor colocado em cada detalhe.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                Cada móvel que sai de nosso atelier é resultado de horas de trabalho dedicado, seleção cuidadosa de madeiras nobres e técnicas que combinam tradição com inovação. Acreditamos que um bom móvel não apenas complementa um ambiente, ele transforma vidas.
              </p>

            </div>

            <div className="grid md:grid-cols-2 gap-8 py-8">
              <div className="bg-card p-8 rounded-lg border-2 border-border">
                <h3 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
                  Nossa Missão
                </h3>
                <p className="text-muted-foreground">
                  Criar móveis artesanais de qualidade excepcional que combinem beleza, funcionalidade e sustentabilidade, transformando espaços em ambientes acolhedores onde memórias são criadas e relações se fortalecem.
                </p>
              </div>

              <div className="bg-card p-8 rounded-lg border-2 border-border">
                <h3 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
                  Nossa Visão
                </h3>
                <p className="text-muted-foreground">
                  Ser a marca mais confiável em móveis artesanais em madeira maciça, reconhecida por excelência, inovação e compromisso com a sustentabilidade, inspirando gerações a valorizar o artesanato e a qualidade verdadeira.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
                Nossos Valores
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: 'Qualidade',
                    description: 'Nada é compromisso. Utilizamos apenas madeiras nobres e técnicas comprovadas.',
                  },
                  {
                    title: 'Autenticidade',
                    description: 'Cada peça é única, refletindo a maestria e personalidade do artesão.',
                  },
                  {
                    title: 'Sustentabilidade',
                    description: 'Respeitamos o meio ambiente através de práticas responsáveis e madeiras certificadas.',
                  },
                  {
                    title: 'Inovação',
                    description: 'Combinamos técnicas tradicionais com design contemporâneo.',
                  },
                  {
                    title: 'Transparência',
                    description: 'Você conhece cada etapa da produção de seu móvel.',
                  },
                  {
                    title: 'Durabilidade',
                    description: 'Móveis feitos para durar gerações, com manutenção mínima.',
                  },
                ].map((value, idx) => (
                  <div key={idx} className="bg-card p-6 rounded-lg border border-border hover:border-primary transition">
                    <h4 className="font-bold text-foreground mb-2">{value.title}</h4>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary text-primary-foreground p-8 rounded-lg text-center">
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
                Quer Conhecer Melhor?
              </h3>
              <p className="mb-6 opacity-90">
                Visite nosso atelier ou fale conosco para uma consultoria personalizada.
              </p>
              <Link
                href="/contact"
                className="inline-block px-8 py-3 bg-primary-foreground text-primary font-semibold rounded-lg hover:opacity-90 transition"
              >
                Entre em Contato
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
