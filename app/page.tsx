"use client"

import { Button } from "@/components/ui/button"
import { Coffee, MapPin, Phone } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Coffee className="w-6 h-6 text-amber-700" />
            <span className="text-xl font-bold text-amber-900">CaféPremium</span>
          </div>
          <div className="hidden md:flex gap-6">
            <a href="#about" className="text-gray-700 hover:text-amber-700 font-medium">
              Sobre
            </a>
            <a href="#menu" className="text-gray-700 hover:text-amber-700 font-medium">
              Menu
            </a>
            <a href="#contato" className="text-gray-700 hover:text-amber-700 font-medium">
              Contato
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-12 md:py-20 grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-900 leading-tight">
            Café da Melhor Qualidade em Cada Xícara
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            Especializado em grãos premium importados, Nossa cafeteria oferece uma experiência única de degustação. Cada
            xícara é preparada com dedicação e paixão para você.
          </p>

          {/* Features */}
          <div className="space-y-3 pt-4">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-amber-700 rounded-full"></div>
              <span className="text-gray-700">Grãos 100% arábica importados</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-amber-700 rounded-full"></div>
              <span className="text-gray-700">Baristas profissionais experientes</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-amber-700 rounded-full"></div>
              <span className="text-gray-700">Ambiente aconchegante e moderno</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row gap-4 pt-4">
            <Button size="lg" className="bg-amber-700 hover:bg-amber-800 text-white font-semibold">
              Fazer Pedido
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-amber-700 text-amber-700 hover:bg-amber-50 font-semibold bg-transparent"
            >
              Ver Menu
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative">
          <div className="absolute inset-0 bg-amber-100 rounded-3xl -z-10 blur-2xl"></div>
          <img
            src="/premium-coffee-cup-latte-art-brown.jpg"
            alt="Café premium com latte art"
            className="w-full h-auto rounded-2xl shadow-xl object-cover"
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4 text-center">Sobre CaféPremium</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-lg">
            Desde 2015, nos dedicamos a trazer os melhores sabores do mundo para sua xícara. Nossa missão é proporcionar
            momentos especiais através de um café excepcional.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-amber-50 p-8 rounded-xl text-center space-y-4">
              <div className="w-12 h-12 bg-amber-700 rounded-lg flex items-center justify-center mx-auto">
                <Coffee className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-amber-900">Café Premium</h3>
              <p className="text-gray-700">Selecionamos os melhores grãos de cafeterias renomadas ao redor do mundo.</p>
            </div>

            {/* Card 2 */}
            <div className="bg-amber-50 p-8 rounded-xl text-center space-y-4">
              <div className="w-12 h-12 bg-amber-700 rounded-lg flex items-center justify-center mx-auto">
                <span className="text-white font-bold">👨‍🍳</span>
              </div>
              <h3 className="text-xl font-bold text-amber-900">Maestria</h3>
              <p className="text-gray-700">
                Nossos baristas possuem certificações internacionais em preparação de café.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-amber-50 p-8 rounded-xl text-center space-y-4">
              <div className="w-12 h-12 bg-amber-700 rounded-lg flex items-center justify-center mx-auto">
                <span className="text-white font-bold">🏆</span>
              </div>
              <h3 className="text-xl font-bold text-amber-900">Premiado</h3>
              <p className="text-gray-700">Vencedor de múltiplos prêmios de qualidade em competições nacionais.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-12 text-center">Entre em Contato</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-amber-700 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Endereço</h3>
                <p className="text-gray-700">
                  Av. Paulista, 1000
                  <br />
                  São Paulo, SP - Brasil
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 text-amber-700 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Telefone</h3>
                <p className="text-gray-700">
                  +55 (11) 3333-4444
                  <br />
                  +55 (11) 99999-8888
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="w-6 h-6 text-amber-700 mt-1 flex-shrink-0">📧</span>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Email</h3>
                <p className="text-gray-700">
                  contato@cafepremium.com.br
                  <br />
                  pedidos@cafepremium.com.br
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-amber-50 p-8 rounded-xl">
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Seu Nome</label>
                <input
                  type="text"
                  placeholder="João Silva"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Email</label>
                <input
                  type="email"
                  placeholder="seu@email.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Mensagem</label>
                <textarea
                  placeholder="Sua mensagem aqui..."
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700 resize-none"
                ></textarea>
              </div>

              <Button className="w-full bg-amber-700 hover:bg-amber-800 text-white font-semibold">
                Enviar Mensagem
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="mb-2">© 2025 CaféPremium. Todos os direitos reservados.</p>
          <p className="text-amber-100">Feito com ☕ para os amantes de café</p>
        </div>
      </footer>
    </div>
  )
}
