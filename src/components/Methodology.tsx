import { Search, Camera, FileText, Wrench, CheckCircle, Award } from 'lucide-react';

export default function Methodology() {
  const steps = [
    {
      icon: <Search className="text-white" size={32} />,
      title: 'Inspeção Inicial',
      description: 'Avaliação completa do contêiner para identificar todos os pontos que necessitam atenção.',
      color: 'bg-blue-600',
    },
    {
      icon: <Camera className="text-white" size={32} />,
      title: 'Registro Fotográfico',
      description: 'Documentação detalhada com fotos de alta qualidade de todos os aspectos do contêiner.',
      color: 'bg-emerald-600',
    },
    {
      icon: <FileText className="text-white" size={32} />,
      title: 'Elaboração do Checklist',
      description: 'Relatório técnico com descrição de todos os itens verificados e serviços necessários.',
      color: 'bg-purple-600',
    },
    {
      icon: <Wrench className="text-white" size={32} />,
      title: 'Execução dos Reparos',
      description: 'Realização dos serviços de reparo, pintura e reforço estrutural com equipe especializada.',
      color: 'bg-orange-600',
    },
    {
      icon: <CheckCircle className="text-white" size={32} />,
      title: 'Controle de Qualidade',
      description: 'Verificação rigorosa de todos os serviços executados para garantir excelência.',
      color: 'bg-red-600',
    },
    {
      icon: <Award className="text-white" size={32} />,
      title: 'Entrega e Garantia',
      description: 'Entrega do contêiner com relatório final, fotos e certificado de garantia dos serviços.',
      color: 'bg-indigo-600',
    },
  ];

  return (
    <section id="methodology" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Nossa Metodologia</h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mb-6"></div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Seguimos um processo estruturado e eficiente para garantir os melhores resultados em cada projeto
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col items-center text-center">
                <div className={`${step.color} w-20 h-20 rounded-full flex items-center justify-center mb-4 shadow-lg`}>
                  {step.icon}
                </div>
                <div className="absolute -top-2 -left-2 bg-slate-900 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-50 rounded-lg p-8 border-l-4 border-emerald-500">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Comprometimento com a Excelência</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-lg text-slate-900 mb-2">Registro Detalhado</h4>
              <p className="text-slate-700">
                Cada etapa do processo é documentada com fotos e anotações detalhadas, permitindo rastreabilidade completa dos serviços realizados.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg text-slate-900 mb-2">Procedimentos Técnicos</h4>
              <p className="text-slate-700">
                Seguimos normas técnicas rigorosas e utilizamos equipamentos profissionais para garantir reparos duradouros e seguros.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg text-slate-900 mb-2">Materiais de Qualidade</h4>
              <p className="text-slate-700">
                Utilizamos apenas materiais de primeira linha e produtos certificados para pintura, solda e vedação.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg text-slate-900 mb-2">Garantia de Serviços</h4>
              <p className="text-slate-700">
                Oferecemos garantia em todos os serviços executados, demonstrando nossa confiança na qualidade do trabalho realizado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
