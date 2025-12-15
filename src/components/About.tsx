import { Target, Eye, Heart } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Sobre a MRS Vistorias</h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://images.pexels.com/photos/1427107/pexels-photo-1427107.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Contêineres em operação"
              className="rounded-lg shadow-xl w-full h-auto"
            />
          </div>

          <div>
            <h3 className="text-3xl font-bold text-slate-900 mb-6">Nossa História</h3>
            <p className="text-lg text-slate-700 mb-4 leading-relaxed">
              A MRS Vistorias e Serviços surgiu em 2024, fruto de conversas entre amigos de trabalho que identificaram uma oportunidade no mercado de manutenção e vistoria de contêineres.
            </p>
            <p className="text-lg text-slate-700 mb-4 leading-relaxed">
              Com experiência acumulada no setor de logística e manutenção, nossa equipe decidiu unir forças para oferecer serviços especializados e de alta qualidade.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              Hoje, atuamos com profissionalismo e dedicação, garantindo que cada contêiner receba a atenção necessária para operar com segurança e eficiência.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="flex justify-center mb-4">
              <Target className="text-blue-600" size={48} />
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-4 text-center">Missão</h4>
            <p className="text-slate-700 text-center leading-relaxed">
              Oferecer serviços especializados em vistoria e reparo de contêineres com excelência, garantindo segurança e qualidade em cada projeto.
            </p>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="flex justify-center mb-4">
              <Eye className="text-emerald-600" size={48} />
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-4 text-center">Visão</h4>
            <p className="text-slate-700 text-center leading-relaxed">
              Ser referência no segmento de manutenção de contêineres na região Norte, expandindo nossa atuação e firmando parcerias estratégicas.
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="flex justify-center mb-4">
              <Heart className="text-slate-600" size={48} />
            </div>
            <h4 className="text-2xl font-bold text-slate-900 mb-4 text-center">Valores</h4>
            <p className="text-slate-700 text-center leading-relaxed">
              Compromisso, qualidade, transparência, segurança e respeito ao cliente. Trabalhamos com ética e responsabilidade em cada serviço.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
