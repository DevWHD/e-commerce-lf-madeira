import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function Privacy() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
              Política de Privacidade
            </h1>
            <p className="text-lg opacity-90">
              Como protegemos seus dados pessoais
            </p>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-card p-8 rounded-lg border-2 border-border">
              <div className="space-y-6 text-sm text-muted-foreground">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">1. Coleta de Dados</h3>
                  <p>
                    Coletamos informações pessoais necessárias para processar seus pedidos, como nome, e-mail, telefone e endereço. Todos esses dados são utilizados apenas para finalidades comerciais e de atendimento ao cliente.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">2. Segurança de Dados</h3>
                  <p>
                    Utilizamos criptografia SSL e outras medidas de segurança padrão da indústria para proteger seus dados contra acesso não autorizado, alteração, divulgação ou destruição.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">3. Uso de Dados</h3>
                  <p>
                    Seus dados serão utilizados para:
                  </p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Processar e entregar seus pedidos</li>
                    <li>Enviar confirmações e atualizações de pedidos</li>
                    <li>Responder suas dúvidas e solicitações</li>
                    <li>Enviar comunicações de marketing (com sua permissão)</li>
                    <li>Melhorar nossos serviços</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">4. Compartilhamento de Dados</h3>
                  <p>
                    Não vendemos, alugamos ou compartilhamos seus dados pessoais com terceiros, exceto quando necessário para:
                  </p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Transportadoras (para entrega de pedidos)</li>
                    <li>Processadores de pagamento (para transações seguras)</li>
                    <li>Requisições legais ou ordem judicial</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">5. Cookies</h3>
                  <p>
                    Utilizamos cookies para melhorar sua experiência de navegação, armazenar preferências e analisar o uso do site. Você pode desabilitar cookies em seu navegador, mas isso pode afetar sua experiência.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">6. Seus Direitos</h3>
                  <p>
                    Você tem o direito de:
                  </p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Acessar seus dados pessoais</li>
                    <li>Corrigir informações incorretas</li>
                    <li>Solicitar exclusão de seus dados</li>
                    <li>Optar por não receber comunicações de marketing</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">7. Contato</h3>
                  <p>
entre em contato: lfmadeirareal14@gmail.com
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">8. Alterações na Política</h3>
                  <p>
                    Podemos atualizar esta política a qualquer momento. Notificaremos você sobre mudanças importantes via e-mail ou publicação no site.
                  </p>
                </div>

                <div>
                  <p className="text-xs">
                    <strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-BR')}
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
