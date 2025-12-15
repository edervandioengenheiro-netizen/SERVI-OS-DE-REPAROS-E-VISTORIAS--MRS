import { ClipboardCheck, Wrench, Camera, Shield, Paintbrush, DoorOpen } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <ClipboardCheck className="text-blue-500" size={40} />,
      title: 'Vistorias Técnicas',
      description: 'Inspeção completa estrutural, análise de pintura, vedação, portas e piso com relatório detalhado.',
    },
    {
      icon: <Wrench className="text-emerald-500" size={40} />,
      title: 'Reparos Estruturais',
      description: 'Solda especializada, substituição de peças danificadas e reforço estrutural para maior durabilidade.',
    },
    {
      icon: <Paintbrush className="text-purple-500" size={40} />,
      title: 'Pintura Profissional',
      description: 'Tratamento anticorrosivo, pintura de proteção e acabamento com qualidade industrial.',
    },
    {
      icon: <Shield className="text-red-500" size={40} />,
      title: 'Vedação e Impermeabilização',
      description: 'Aplicação de sistemas de vedação para garantir proteção contra intempéries e infiltrações.',
    },
    {
      icon: <DoorOpen className="text-yellow-600" size={40} />,
      title: 'Manutenção de Portas',
      description: 'Ajuste, reparo e substituição de portas, dobradiças e sistemas de travamento.',
    },
    {
      icon: <Camera className="text-indigo-500" size={40} />,
      title: 'Relatórios Fotográficos',
      description: 'Documentação completa antes e depois dos serviços com registro fotográfico detalhado.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Nossos Serviços</h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Oferecemos uma gama completa de serviços especializados para manutenção e recuperação de contêineres
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all transform hover:-translate-y-2 border-t-4 border-emerald-500"
            >
              <div className="flex justify-center mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 text-center">{service.title}</h3>
              <p className="text-slate-600 text-center leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-lg p-8 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Garantia de Qualidade</h3>
          <p className="text-lg mb-6 max-w-3xl mx-auto">
            Todos os nossos serviços incluem garantia de qualidade e acompanhamento pós-serviço. Utilizamos materiais de primeira linha e seguimos rigorosos padrões técnicos.
          </p>
        </div>
      </div>
    </section>
  );
}
