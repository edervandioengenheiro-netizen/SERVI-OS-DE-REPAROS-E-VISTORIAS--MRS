import { ArrowRight } from 'lucide-react';

export default function Portfolio() {
  const projects = [
    {
      before: 'https://images.pexels.com/photos/163726/belgium-antwerp-shipping-container-163726.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/1117452/pexels-photo-1117452.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Reparo Estrutural Completo',
      description: 'Correção de avarias estruturais, reforço de paredes e pintura completa.',
    },
    {
      before: 'https://images.pexels.com/photos/3935320/pexels-photo-3935320.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/1427107/pexels-photo-1427107.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Restauração de Portas',
      description: 'Substituição de portas danificadas e sistema de travamento renovado.',
    },
    {
      before: 'https://images.pexels.com/photos/8867434/pexels-photo-8867434.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Pintura e Proteção Anticorrosiva',
      description: 'Tratamento completo de superfície e aplicação de pintura industrial.',
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Portfólio Visual</h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Veja a transformação que realizamos: resultados que falam por si
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div key={index} className="bg-slate-800 rounded-lg overflow-hidden shadow-2xl">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative group">
                  <img
                    src={project.before}
                    alt="Antes do reparo"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-red-600/20 flex items-center justify-center">
                    <span className="bg-red-600 text-white px-6 py-2 rounded-full font-bold text-lg">
                      ANTES
                    </span>
                  </div>
                </div>

                <div className="relative group">
                  <img
                    src={project.after}
                    alt="Depois do reparo"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-emerald-600/20 flex items-center justify-center">
                    <span className="bg-emerald-600 text-white px-6 py-2 rounded-full font-bold text-lg">
                      DEPOIS
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-slate-300 text-lg">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-emerald-600 to-blue-600 rounded-lg p-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-3xl font-bold mb-2">Relatórios Técnicos Detalhados</h3>
              <p className="text-lg text-slate-100">
                Cada projeto inclui relatório completo com registro fotográfico, checklist técnico e especificações dos serviços executados.
              </p>
            </div>
            <ArrowRight size={48} className="text-white flex-shrink-0" />
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-slate-800 p-6 rounded-lg">
            <div className="text-4xl font-bold text-emerald-400 mb-2">100%</div>
            <p className="text-slate-300">Qualidade Garantida</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-lg">
            <div className="text-4xl font-bold text-blue-400 mb-2">20+</div>
            <p className="text-slate-300">Projetos Realizados</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-lg">
            <div className="text-4xl font-bold text-purple-400 mb-2">100%</div>
            <p className="text-slate-300">Clientes Satisfeitos</p>
          </div>
        </div>
      </div>
    </section>
  );
}
