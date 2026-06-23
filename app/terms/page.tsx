import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function Terms() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
              Termos de Uso
            </h1>
            <p className="text-lg opacity-90">
              Leia cuidadosamente antes de usar nosso site
            </p>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-card p-8 rounded-lg border-2 border-border">
              <div className="space-y-6 text-sm text-muted-foreground">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">1. Aceitação dos Termos</h3>
                  <p>
                    Ao acessar e usar este site, você concorda em estar legalmente vinculado aos termos e condições apresentados. Se você discordar de qualquer parte, não use este site.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">2. Licença de Uso</h3>
                  <p>
                    Você recebe uma licença pessoal, não transferível e limitada para acessar e usar este site apenas para fins comerciais legítimos. Você não pode reproduzir, vender, revender ou explorar qualquer conteúdo sem permissão explícita.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">3. Responsabilidades do Usuário</h3>
                  <p>
                    Você concorda em:
                  </p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Fornecer informações precisas e completas</li>
                    <li>Não acessar o site de forma fraudulenta</li>
                    <li>Não usar o site para fins ilícitos</li>
                    <li>Respeitar todos os direitos de propriedade intelectual</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">4. Preços e Disponibilidade</h3>
                  <p>
                    Os preços estão sujeitos a alterações sem aviso prévio. Reservamo-nos o direito de limitar quantidades e de recusar pedidos. A disponibilidade de produtos é mostrada em tempo real, mas estão sujeitos a cancelamento se houver erro ou falta de estoque.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">5. Confirmação de Pedido</h3>
                  <p>
                    A confirmação de compra não garante que seu pedido será aceito. Reservamo-nos o direito de cancelar qualquer pedido por qualquer motivo. Você será notificado se isso ocorrer.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">6. Pagamento</h3>
                  <p>
                    O pagamento deve ser realizado através dos métodos indicados no site. Todos os valores incluem impostos aplicáveis. Você é responsável por qualquer taxa de câmbio ou tarifas bancárias adicionais.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">7. Garantia de Produtos</h3>
                  <p>
                    Todos os produtos incluem garantia de 2 anos contra defeitos de fabricação. Esta garantia não cobre danos causados pelo uso inadequado, acidentes ou desgaste natural.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">8. Limitação de Responsabilidade</h3>
                  <p>
                    LF Madeira Real não será responsável por danos indiretos, incidentais, especiais ou consequentes resultantes do uso ou impossibilidade de usar o site ou seus produtos.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">9. Propriedade Intelectual</h3>
                  <p>
                    Todo conteúdo do site, incluindo textos, imagens, logos e designs, é propriedade exclusiva da LF Madeira Real ou está licenciado para uso. Você não pode copiar, modificar ou distribuir sem permissão.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">10. Links Externos</h3>
                  <p>
                    Este site pode conter links para sites de terceiros. Não somos responsáveis pelo conteúdo, precisão ou práticas de sites externos. Seu uso desses sites é por sua conta e risco.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">11. Modificação dos Termos</h3>
                  <p>
                    Reservamo-nos o direito de modificar estes termos a qualquer momento. Continuando a usar o site após as mudanças, você concorda com os novos termos.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">12. Lei Aplicável</h3>
                  <p>
                    Estes termos são regidos pelas leis da República Federativa do Brasil, especificamente pelo Estado de São Paulo.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">13. Contato</h3>
                  <p>
entre em contato: lfmadeirareal14@gmail.com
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
