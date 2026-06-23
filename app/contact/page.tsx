'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { useState } from 'react'
import Link from 'next/link'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      // Simulando envio de email
      console.log('[v0] Form data:', formData)
      await new Promise(resolve => setTimeout(resolve, 500))
      setSubmitted(true)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      setTimeout(() => setSubmitted(false), 5000)
    } catch (error) {
      console.error('[v0] Error submitting form:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
              Entre em Contato
            </h1>
            <p className="text-lg opacity-90">
              Estamos prontos para ajudar com dúvidas, pedidos customizados ou visitas ao atelier
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {/* Phone */}
              <div className="bg-card p-8 rounded-lg border-2 border-border text-center">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="text-xl font-bold text-foreground mb-2">Telefone</h3>
                <p className="text-muted-foreground mb-4">21974958868</p>
                <p className="text-sm text-muted-foreground">De seg. a sex. 8h às 17h</p>
              </div>

              {/* Email */}
              <div className="bg-card p-8 rounded-lg border-2 border-border text-center">
                <div className="text-4xl mb-4">📧</div>
                <h3 className="text-xl font-bold text-foreground mb-2">Email</h3>
                <p className="text-muted-foreground mb-4">lfmadeirareal14@gmail.com</p>
                <p className="text-sm text-muted-foreground">Responderemos em até 24h</p>
              </div>

              {/* WhatsApp */}
              <div className="bg-card p-8 rounded-lg border-2 border-border text-center">
                <div className="text-4xl mb-4">💬</div>
                <h3 className="text-xl font-bold text-foreground mb-2">WhatsApp</h3>
                <a
                  href="https://wa.me/5521974958868"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:text-secondary transition"
                >
                  Clique aqui
                </a>
                <p className="text-sm text-muted-foreground mt-4">Atendimento instantâneo</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Form */}
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
                  Envie sua Mensagem
                </h2>

                {submitted && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-700 font-semibold">✓ Mensagem enviada com sucesso!</p>
                    <p className="text-sm text-green-600">Em breve entraremos em contato.</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Nome</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Seu nome"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="seu@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Telefone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="(21) 97495-8868"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Assunto</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Selecione um assunto</option>
                      <option value="duvida">Dúvida sobre Produtos</option>
                      <option value="pedido">Pedido Personalizado</option>
                      <option value="visita">Agendar Visita</option>
                      <option value="outro">Outro</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Mensagem</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      placeholder="Sua mensagem aqui..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-secondary transition disabled:opacity-50"
                  >
                    {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
                  </button>
                </form>
              </div>

              {/* Info */}
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
                  Informações
                </h2>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-foreground mb-2">Localização</h4>
                    <p className="text-muted-foreground">
                      R. Edgard Barbosa, 137<br />
                      Cidade Jardim Guapimirim, Guapimirim<br />
                      CEP: 25940-000, Brasil
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-foreground mb-2">Horário de Funcionamento</h4>
                    <ul className="text-muted-foreground space-y-1">
                      <li>Segunda a Sexta: 8h às 17h</li>
                      <li>Sábado: Fechado</li>
                      <li>Domingo: Fechado</li>
                    </ul>
                  </div>

                  <div className="bg-card p-6 rounded-lg border-2 border-border">
                    <h4 className="font-bold text-foreground mb-2">Pedidos Personalizados</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      Oferecemos consultoria gratuita para projetos customizados. Agende uma visita ao nosso atelier!
                    </p>
                    <a
                      href="https://wa.me/5521974958868?text=Gostaria%20de%20agendar%20uma%20visita%20para%20discutir%20um%20projeto%20personalizado"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-secondary transition"
                    >
                      Agendar Visita
                    </a>
                  </div>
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
