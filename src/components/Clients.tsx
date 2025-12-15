import { Building2, TrendingUp, Handshake } from 'lucide-react';

export default function Clients() {
  return (
    <section id="clients" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Clientes e Parcerias</h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-8 bg-slate-50 rounded-lg">
            <div className="flex justify-center mb-4">
              <Building2 className="text-blue-600" size={48} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Pequenas Empresas</h3>
            <p className="text-slate-700">
              Atendemos empresas de diversos portes com serviços personalizados e qualidade profissional.
            </p>
          </div>

          <div className="text-center p-8 bg-slate-50 rounded-lg">
            <div className="flex justify-center mb-4">
              <TrendingUp className="text-emerald-600" size={48} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Em Crescimento</h3>
            <p className="text-slate-700">
              Estamos expandindo nossa atuação e buscando novas parcerias estratégicas no mercado.
            </p>
          </div>

          <div className="text-center p-8 bg-slate-50 rounded-lg">
            <div className="flex justify-center mb-4">
              <Handshake className="text-purple-600" size={48} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Parcerias Futuras</h3>
            <p className="text-slate-700">
              Buscamos estabelecer contratos com empresas de logística e operadores portuários.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-6">Nossa Trajetória</h3>
          <p className="text-xl text-slate-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Desde nossa fundação em 2024, temos focado em construir uma base sólida de qualidade e confiança. Realizamos diversos reparos para pequenas empresas, sempre com compromisso e profissionalismo.
          </p>
          <p className="text-xl text-emerald-400 font-semibold mb-8">
            Atualmente, estamos estruturando parcerias para firmar contratos de longo prazo com empresas do setor logístico.
          </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto text-left">
            <div className="bg-slate-700/50 p-6 rounded-lg">
              <h4 className="font-bold text-lg mb-2 text-emerald-400">Nosso Compromisso</h4>
              <p className="text-slate-200">
                Trabalhar com excelência em cada projeto, independentemente do porte, construindo relacionamentos duradouros baseados em confiança e resultados.
              </p>
            </div>
            <div className="bg-slate-700/50 p-6 rounded-lg">
              <h4 className="font-bold text-lg mb-2 text-blue-400">Próximos Passos</h4>
              <p className="text-slate-200">
                Expandir nossa carteira de clientes, firmar parcerias estratégicas e consolidar nossa presença no mercado de manutenção de contêineres.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-2xl text-slate-700 font-semibold mb-4">
            Interessado em uma parceria?
          </p>
          <p className="text-lg text-slate-600 mb-6">
            Entre em contato conosco e descubra como podemos atender às suas necessidades.
          </p>
          <a
            href="#contact"
            className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Fale Conosco
          </a>
        </div>
      </div>
    </section>
  );
}
