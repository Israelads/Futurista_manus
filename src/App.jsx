import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Zap, Target, Brain, Rocket, Users, TrendingUp, Star, CheckCircle, ArrowRight } from 'lucide-react'
import './App.css'

function App() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    
    // Create floating particles
    const createParticle = () => {
      const particle = document.createElement('div')
      particle.className = 'particle'
      particle.style.left = Math.random() * 100 + '%'
      particle.style.animationDelay = Math.random() * 6 + 's'
      particle.style.animationDuration = (Math.random() * 3 + 3) + 's'
      
      const container = document.querySelector('.floating-particles')
      if (container) {
        container.appendChild(particle)
        
        setTimeout(() => {
          particle.remove()
        }, 6000)
      }
    }

    const particleInterval = setInterval(createParticle, 200)
    
    return () => clearInterval(particleInterval)
  }, [])

  const features = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Estratégias Personalizadas",
      description: "Desenvolvemos estratégias exclusivas para o seu negócio, garantindo resultados que realmente importam."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Tráfego Pago Eficiente",
      description: "Gerenciamos suas campanhas de tráfego pago para maximizar o ROI e atrair clientes qualificados."
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Tecnologia de IA",
      description: "Utilizamos inteligência artificial para otimizar suas campanhas e prever tendências de mercado."
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Assistência Virtual",
      description: "Tenha um assistente virtual dedicado para suporte e otimização contínua."
    }
  ]

  const steps = [
    {
      number: "01",
      title: "Análise com IA",
      description: "Análise profunda do seu mercado e público-alvo com o poder da inteligência artificial."
    },
    {
      number: "02",
      title: "Estratégia Personalizada",
      description: "Criação de um plano de marketing digital exclusivo para suas necessidades."
    },
    {
      number: "03",
      title: "Execução Otimizada",
      description: "Implementação das campanhas com monitoramento e ajustes em tempo real."
    },
    {
      number: "04",
      title: "Resultados e Relatórios",
      description: "Acompanhamento constante e relatórios detalhados para garantir o sucesso."
    }
  ]

  const testimonials = [
    {
      name: "João Silva",
      text: "Desde que começamos a trabalhar com a Israel Ads, tivemos um salto surpreendente em nosso ROI. Eles são excelentes!",
      rating: 5
    },
    {
      name: "Maria Santos",
      text: "Nunca vi resultados tão consistentes. A transparência e os resultados são impressionantes.",
      rating: 5
    }
  ]

  const services = [
    "Google Ads", "Tráfego Pago", "Landing Pages", "Criativos para campanhas",
    "Desenvolvimento personalizado", "Automações", "CRM", "BI e dashboards"
  ]

  const benefits = [
    "Análise completa do seu Funil Atual",
    "Estratégias personalizadas para seu negócio",
    "Plano de ação detalhado para resultados",
    "Consultoria especializada"
  ]

  return (
    <div className="min-h-screen gradient-bg grid-pattern">
      <div className="floating-particles"></div>
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold cyber-text">PULSE PRO</div>
            <Button className="cyber-button px-6 py-2">
              Consultoria Gratuita
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto text-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 neon-text text-[var(--neon-cyan)]">
              Transforme Seu Negócio
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 cyber-text">
              com o Funil de Vendas "Pulse Pro"
            </h2>
            <p className="text-xl md:text-2xl mb-12 text-gray-300 max-w-4xl mx-auto">
              Estratégias Personalizadas, Calendário Visual e Cliente Ideal. Venda Mais.
            </p>
            <Button className="cyber-button text-lg px-12 py-4 pulse-glow">
              Começar Agora <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Services Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 cyber-text">
              Criamos a estrutura completa para negócio vender mais!
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {services.map((service, index) => (
              <Card key={index} className="glass-card hover-lift text-center p-6">
                <CardContent className="p-0">
                  <Zap className="w-8 h-8 mx-auto mb-4 text-[var(--neon-cyan)]" />
                  <h3 className="font-semibold text-white">{service}</h3>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="glass-card p-8">
            <CardHeader>
              <CardTitle className="text-3xl cyber-text text-center">
                Sua empresa na primeira página do Google!
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-gray-300 mb-8 text-center max-w-4xl mx-auto">
                Alcançamos o topo do Google e atraímos clientes para seu negócio com campanhas sem custos e desempenho. 
                Expanda o alcance online e aumente suas vendas com a publicidade online.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <CheckCircle className="w-8 h-8 mx-auto mb-4 text-[var(--neon-green)]" />
                  <p className="text-white">Campanhas otimizadas e relevantes</p>
                </div>
                <div className="text-center">
                  <CheckCircle className="w-8 h-8 mx-auto mb-4 text-[var(--neon-green)]" />
                  <p className="text-white">Seu resultado por busca paga é melhor</p>
                </div>
                <div className="text-center">
                  <CheckCircle className="w-8 h-8 mx-auto mb-4 text-[var(--neon-green)]" />
                  <p className="text-white">Tenha mais visibilidade e alcance</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 cyber-text">
              Por que Escolher o Pulse Pro?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Descubra como o Pulse Pro pode transformar seu negócio e fazer a diferença em seus resultados.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="glass-card hover-lift">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 text-[var(--neon-cyan)]">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-300 text-center">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Process Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 cyber-text">
              Implementação Inteligente em 4 Etapas
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Tecnologia avançada e metodologia comprovada para acelerar seus lucros com precisão e controle.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <Card key={index} className="glass-card hover-lift relative">
                <CardHeader className="text-center">
                  <div className="text-6xl font-bold cyber-text mb-4">{step.number}</div>
                  <CardTitle className="text-xl text-white">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-300 text-center">
                    {step.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Testimonials Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 cyber-text">
              O Que Nossos Clientes Dizem
            </h2>
            <p className="text-xl text-gray-300">
              Veja como o Pulse Pro tem transformado negócios como o seu.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="glass-card hover-lift">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[var(--neon-cyan)] text-[var(--neon-cyan)]" />
                    ))}
                  </div>
                  <CardTitle className="text-white">{testimonial.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <Card className="glass-card p-12 text-center max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="text-4xl md:text-5xl font-bold mb-6 cyber-text">
                O que você vai receber
              </CardTitle>
              <CardDescription className="text-xl text-gray-300 mb-8">
                Descubra agora o que você vai receber com uma consultoria gratuita para seu Funil de Vendas Pulse Pro 
                e saiba o que esperar do seu negócio.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-[var(--neon-green)] flex-shrink-0" />
                    <span className="text-white text-left">{benefit}</span>
                  </div>
                ))}
              </div>
              <Button className="cyber-button text-xl px-16 py-6 pulse-glow">
                Quero Minha Consultoria Gratuita
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* FAQ Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 cyber-text">
              Suas Dúvidas, Nossas Respostas
            </h2>
            <p className="text-xl text-gray-300">
              Encontre as respostas para as perguntas mais frequentes sobre o Pulse Pro.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-6">
            <Card className="glass-card hover-lift">
              <CardHeader>
                <CardTitle className="text-white">Trabalham com agências que já entregam resultados?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">
                  Sim, nós colaboramos com agências para otimizar campanhas e garantir que seus clientes alcancem o máximo potencial.
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass-card hover-lift">
              <CardHeader>
                <CardTitle className="text-white">Foco em resultados?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">
                  Nosso foco é sempre em resultados. Com uma metodologia baseada em dados, garantimos que cada ação contribua para o crescimento do seu negócio.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-[var(--border)]">
        <div className="container mx-auto text-center">
          <div className="text-2xl font-bold cyber-text mb-4">PULSE PRO</div>
          <p className="text-gray-400">
            Transformando negócios com tecnologia futurista e estratégias personalizadas.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

