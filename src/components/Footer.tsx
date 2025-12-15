import { Container } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Container className="text-emerald-400" size={32} />
              <h3 className="text-xl font-bold">MRS VISTORIAS</h3>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Especialistas em vistorias, reparos e manutenção de contêineres com qualidade e profissionalismo.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-emerald-400">Serviços</h4>
            <ul className="space-y-2 text-slate-400">
              <li>Vistorias Técnicas</li>
              <li>Reparos Estruturais</li>
              <li>Pintura e Proteção</li>
              <li>Manutenção de Portas</li>
              <li>Vedação</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-emerald-400">Contato</h4>
            <ul className="space-y-2 text-slate-400">
              <li>Av. Presidente Kennedy, 1220</li>
              <li>Colônia Oliveira Machado</li>
              <li>Manaus - AM</li>
              <li className="pt-2">
                <a href="tel:+5592982550072" className="hover:text-emerald-400 transition-colors">
                  (92) 98255-0072
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>&copy; {new Date().getFullYear()} MRS Vistorias e Serviços. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
