import { MapPin, Phone, Instagram, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Entre em Contato</h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Estamos prontos para atender suas necessidades. Fale conosco!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Informações de Contato</h3>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <MapPin className="text-emerald-600" size={28} />
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-slate-900 mb-1">Endereço</h4>
                    <p className="text-slate-700">
                      Av. Presidente Kennedy nº 1220<br />
                      Colônia Oliveira Machado<br />
                      Manaus - AM
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <Phone className="text-blue-600" size={28} />
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-slate-900 mb-1">Telefone</h4>
                    <a href="tel:+5592982550072" className="text-slate-700 hover:text-emerald-600 transition-colors text-lg">
                      (92) 98255-0072
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <Instagram className="text-pink-600" size={28} />
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-slate-900 mb-1">Instagram</h4>
                    <p className="text-slate-700">
                      Em breve disponível
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <Mail className="text-purple-600" size={28} />
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-slate-900 mb-1">E-mail</h4>
                    <p className="text-slate-700">
                      contato@mrsvistorias.com.br
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-600 to-blue-600 rounded-lg shadow-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Horário de Atendimento</h3>
              <div className="space-y-2 text-lg">
                <p><span className="font-semibold">Segunda a Sexta:</span> 8h às 18h</p>
                <p><span className="font-semibold">Sábado:</span> 8h às 12h</p>
                <p><span className="font-semibold">Domingo:</span> Fechado</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Solicite um Orçamento</h3>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                  Nome Completo
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">
                  Telefone
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  placeholder="(92) 98888-8888"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-slate-700 mb-2">
                  Serviço de Interesse
                </label>
                <select
                  id="service"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                >
                  <option>Selecione um serviço</option>
                  <option>Vistoria Técnica</option>
                  <option>Reparos Estruturais</option>
                  <option>Pintura</option>
                  <option>Manutenção de Portas</option>
                  <option>Vedação</option>
                  <option>Outro</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none"
                  placeholder="Descreva suas necessidades..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-6 rounded-lg transition-colors shadow-lg"
              >
                Enviar Solicitação
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
