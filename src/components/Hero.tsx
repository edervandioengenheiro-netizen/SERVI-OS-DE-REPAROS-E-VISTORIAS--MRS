import { Container, ShieldCheck, Wrench } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-800/80"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="flex justify-center gap-4 mb-6">
          <Container className="text-emerald-400" size={48} />
          <ShieldCheck className="text-blue-400" size={48} />
          <Wrench className="text-slate-300" size={48} />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
          MRS VISTORIAS E SERVIÇOS
        </h1>

        <h2 className="text-3xl md:text-4xl text-emerald-400 font-semibold mb-8">
          Vistorias, Serviços, Reparos e Cursos
        </h2>

        <p className="text-xl md:text-2xl text-slate-200 mb-12 max-w-3xl mx-auto">
          Especialistas em manutenção, vistoria e reparo de contêineres com qualidade e excelência
        </p>

        <a
          href="#contact"
          className="inline-block bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 shadow-lg"
        >
          Entre em Contato
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
}
