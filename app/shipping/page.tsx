import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function Shipping() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
              Frete e Entrega
            </h1>
            <p className="text-lg opacity-90">
              Conheça nossas políticas de envio e prazos de entrega
            </p>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-card p-8 rounded-lg border-2 border-border">
              <h2 className="text-3xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
                Informações de Envio
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Área de Cobertura</h3>
                  <p className="text-muted-foreground">
                    Realizamos entregas em todo o Brasil através de transportadoras especializadas. Móveis grandes e customizados podem ter restrições de entrega em algumas regiões.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Prazos de Entrega</h3>
                  <ul className="text-muted-foreground space-y-2">
                    <li>• <strong>São Paulo (Capital):</strong> 5 a 10 dias úteis</li>
                    <li>• <strong>Grande São Paulo:</strong> 7 a 12 dias úteis</li>
                    <li>• <strong>Interior de SP:</strong> 10 a 15 dias úteis</li>
                    <li>• <strong>Outros Estados:</strong> 15 a 25 dias úteis</li>
                    <li>• <strong>Regiões remotas:</strong> consulte prazo específico</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Cálculo de Frete</h3>
                  <p className="text-muted-foreground mb-4">
                    O valor do frete é calculado automaticamente no carrinho com base em:
                  </p>
                  <ul className="text-muted-foreground space-y-2">
                    <li>• Localização de entrega (CEP)</li>
                    <li>• Peso e dimensões do produto</li>
                    <li>• Modalidade de transporte (PAC/SEDEX)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Móveis Customizados</h3>
                  <p className="text-muted-foreground">
                    Para móveis sob encomenda, o prazo de entrega inclui o tempo de fabricação (normalmente 30 a 45 dias) + prazo de envio. Você receberá um e-mail confirmando as datas exatas após a aprovação do projeto.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Rastreamento</h3>
                  <p className="text-muted-foreground">
                    Todos os pedidos podem ser rastreados em tempo real. Você receberá um código de rastreamento assim que o produto sair de nosso atelier.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Logística e Segurança</h3>
                  <p className="text-muted-foreground mb-3">
                    Nossos móveis são embalados com cuidado especial para garantir chegada segura:
                  </p>
                  <ul className="text-muted-foreground space-y-2">
                    <li>• Embalagem reforçada com proteção extra</li>
                    <li>• Seguro de transporte incluído</li>
                    <li>• Equipe preparada para móveis grandes</li>
                    <li>• Desembalagem e disposição de lixo inclusos</li>
                  </ul>
                </div>

                <div className="bg-primary text-primary-foreground p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-2">Dúvidas sobre Frete?</h3>
                  <p className="opacity-90">
                    Entre em contato conosco para uma cotação personalizad ou mais informações sobre prazos específicos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
