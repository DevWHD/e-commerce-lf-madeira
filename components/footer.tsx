import Link from 'next/link'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">LF Madeira Real</h3>
            <p className="text-sm text-muted-foreground">
              Móveis artesanais em madeira maciça. Qualidade, tradição e sustentabilidade em cada peça.
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Produtos</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/shop?category=mesas" className="text-sm text-muted-foreground hover:text-primary transition">
                  Mesas
                </Link>
              </li>
              <li>
                <Link href="/shop?category=cadeiras" className="text-sm text-muted-foreground hover:text-primary transition">
                  Cadeiras
                </Link>
              </li>
              <li>
                <Link href="/shop?category=armarios" className="text-sm text-muted-foreground hover:text-primary transition">
                  Armários
                </Link>
              </li>
              <li>
                <Link href="/shop?category=camas" className="text-sm text-muted-foreground hover:text-primary transition">
                  Camas
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Empresa</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition">
                  Contato
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-sm text-muted-foreground hover:text-primary transition">
                  Frete e Entrega
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-sm text-muted-foreground hover:text-primary transition">
                  Devoluções
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contato</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>📧 lfmadeirareal14@gmail.com</li>
              <li>📱 21974958868</li>
              <li>📍 Guapimirim - RJ</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} LF Madeira Real. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-primary transition">
              Privacidade
            </Link>
            <Link href="/terms" className="hover:text-primary transition">
              Termos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
