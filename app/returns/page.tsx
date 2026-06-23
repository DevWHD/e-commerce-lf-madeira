import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function Returns() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
              Devoluções e Trocas
            </h1>
            <p className="text-lg opacity-90">
              Politica clara e transparente para sua segurança
            </p>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-card p-8 rounded-lg border-2 border-border">
              <h2 className="text-3xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
                Direito de Devolução
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Prazo de Devolução</h3>
                  <p className="text-muted-foreground">
                    Você tem até <strong>30 dias</strong> após o recebimento para devolver um produto, sem necessidade de justificativa. A devolução deve ser feita dentro deste prazo para garantir reembolso ou troca.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Condições para Devolução</h3>
                  <p className="text-muted-foreground mb-3">O produto deve estar:</p>
                  <ul className="text-muted-foreground space-y-2">
                    <li>• Em estado original (não desmontado ou alterado)</li>
                    <li>• Com todos os acessórios e documentação</li>
                    <li>• Sem sinais de desgaste ou dano</li>
                    <li>• Na embalagem original ou similar</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Processo de Devolução</h3>
                  <ol className="text-muted-foreground space-y-2">
<li>1. Envie um e-mail para lfmadeirareal14@gmail.com com sua solicitação</li>
                    <li>2. Forneceremos um código de retorno e instruções de envio</li>
                    <li>3. Embale o produto com segurança</li>
                    <li>4. Envie conforme as instruções (frete de retorno por nossa conta)</li>
                    <li>5. Após recebermos e inspecionarmos, processaremos seu reembolso</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Reembolso</h3>
                  <p className="text-muted-foreground mb-3">
                    O reembolso será processado em:
                  </p>
                  <ul className="text-muted-foreground space-y-2">
                    <li>• <strong>Até 30 dias</strong> após confirmarmos o recebimento</li>
                    <li>• Valor integral do produto (excluindo frete de ida)</li>
                    <li>• Frete de retorno coberto por nós</li>
                    <li>• Crédito na conta original ou transferência bancária</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Trocas</h3>
                  <p className="text-muted-foreground mb-3">
                    Você também pode optar por trocar o produto. Se o novo produto tem valor superior, você paga a diferença. Se tem valor inferior, processamos reembolso da diferença.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Exceções</h3>
                  <p className="text-muted-foreground mb-3">
                    Não aceitamos devoluções de:
                  </p>
                  <ul className="text-muted-foreground space-y-2">
                    <li>• Móveis customizados ou sob encomenda (após aprovação)</li>
                    <li>• Produtos com danos óbvios causados pelo cliente</li>
                    <li>• Itens sem embalagem original</li>
                    <li>• Produtos devolvidos após 30 dias</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Garantia</h3>
                  <p className="text-muted-foreground mb-3">
                    Todos os nossos móveis incluem <strong>garantia de 2 anos</strong> contra defeitos de fabricação. Essa garantia cobre:
                  </p>
                  <ul className="text-muted-foreground space-y-2">
                    <li>• Defeitos estruturais</li>
                    <li>• Problemas com acabamento</li>
                    <li>• Falhas em encaixes</li>
                    <li>• Qualquer defeito de fabricação</li>
                  </ul>
                </div>

                <div className="bg-primary text-primary-foreground p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-2">Precisa de Ajuda?</h3>
                  <p className="opacity-90">
                    Entre em contato conosco para qualquer dúvida sobre devoluções, trocas ou garantia.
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
