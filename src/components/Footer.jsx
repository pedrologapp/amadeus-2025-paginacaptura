import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo e Informações Principais */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-yellow-400 mb-2">
                Escola Amadeus
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Há mais de 20 anos formando cidadãos preparados para o futuro. 
                Educação de excelência com metodologia inovadora e cuidado humanizado.
              </p>
            </div>

            {/* Informações de Contato */}
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-yellow-400 mr-3 flex-shrink-0" />
                <span className="text-gray-300">
                  Rua das Flores, 123 - Centro, São Paulo - SP, 01234-567
                </span>
              </div>
              
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-yellow-400 mr-3 flex-shrink-0" />
                <span className="text-gray-300">
                  (11) 3456-7890 / (11) 99999-8888
                </span>
              </div>
              
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-yellow-400 mr-3 flex-shrink-0" />
                <span className="text-gray-300">
                  contato@amadeus.edu.br
                </span>
              </div>
              
              <div className="flex items-center">
                <Clock className="w-5 h-5 text-yellow-400 mr-3 flex-shrink-0" />
                <span className="text-gray-300">
                  Seg à Sex: 7h às 18h | Sáb: 8h às 12h
                </span>
              </div>
            </div>
          </div>

          {/* Links Úteis */}
          <div>
            <h4 className="text-lg font-semibold text-yellow-400 mb-4">Links Úteis</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  Sobre a Escola
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  Metodologia
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  Estrutura
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  Atividades Extras
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  Portal do Aluno
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  Trabalhe Conosco
                </a>
              </li>
            </ul>
          </div>

          {/* Informações do Sorteio */}
          <div>
            <h4 className="text-lg font-semibold text-yellow-400 mb-4">Sorteio 2025</h4>
            <div className="space-y-3">
              <div className="bg-yellow-400 text-gray-900 rounded-lg p-3 text-center">
                <div className="font-bold text-sm">SORTEIO VÁLIDO ATÉ</div>
                <div className="text-lg font-bold">15/12/2024</div>
              </div>
              
              <div className="text-gray-300 text-sm">
                <p className="mb-2">
                  <strong>Prêmio:</strong> 50% desconto por 6 meses + material + uniforme
                </p>
                <p className="mb-2">
                  <strong>Resultado:</strong> 16 de dezembro de 2024
                </p>
                <p>
                  <strong>Supervisão:</strong> Dr. João Silva - OAB/SP 123.456
                </p>
              </div>

              <Button
                variant="outline"
                size="sm"
                className="w-full border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-gray-900"
                onClick={() => window.open('/regulamento-completo.pdf', '_blank')}
              >
                Regulamento Completo
              </Button>
            </div>
          </div>
        </div>

        {/* Redes Sociais */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h4 className="text-lg font-semibold text-yellow-400 mb-2">Siga-nos nas redes sociais</h4>
              <div className="flex space-x-4">
                <a
                  href="https://facebook.com/amadeus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 p-2 rounded-full transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com/amadeus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-pink-600 hover:bg-pink-700 p-2 rounded-full transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com/amadeus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-600 hover:bg-red-700 p-2 rounded-full transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <div className="text-center md:text-right">
              <p className="text-gray-300 text-sm mb-2">
                Receba novidades e informações sobre educação
              </p>
              <Button
                variant="outline"
                size="sm"
                className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-gray-900"
                onClick={() => window.open('https://amadeus.edu.br/newsletter', '_blank')}
              >
                Assinar Newsletter
              </Button>
            </div>
          </div>
        </div>

        {/* Copyright e Links Legais */}
        <div className="border-t border-gray-700 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <div className="mb-4 md:mb-0">
              <p>&copy; 2024 Escola Amadeus. Todos os direitos reservados.</p>
              <p>CNPJ: 12.345.678/0001-90 | Autorização de Funcionamento: MEC nº 12345</p>
            </div>
            
            <div className="flex space-x-4">
              <a href="#" className="hover:text-yellow-400 transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-yellow-400 transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="hover:text-yellow-400 transition-colors">
                LGPD
              </a>
            </div>
          </div>
        </div>

        {/* Aviso Legal do Sorteio */}
        <div className="bg-gray-800 rounded-lg p-4 mt-6">
          <p className="text-xs text-gray-400 text-center leading-relaxed">
            <strong>AVISO LEGAL:</strong> Este sorteio é uma promoção comercial da Escola Amadeus, 
            devidamente registrada e supervisionada por advogado. Não há cobrança de taxa de participação. 
            O sorteio segue todas as normas da legislação brasileira. Proibida a venda, troca ou 
            transferência da premiação. Válido apenas para novos alunos. Consulte o regulamento completo.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

