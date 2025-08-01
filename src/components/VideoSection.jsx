import { useState } from 'react';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

const VideoSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  // Placeholder para imagens da escola
  const schoolImages = [
    {
      src: '/api/placeholder/800/450',
      alt: 'Fachada da Escola Amadeus',
      title: 'Nossa Estrutura Moderna'
    },
    {
      src: '/api/placeholder/800/450',
      alt: 'Salas de aula equipadas',
      title: 'Salas de Aula Tecnológicas'
    },
    {
      src: '/api/placeholder/800/450',
      alt: 'Laboratório de ciências',
      title: 'Laboratórios Completos'
    },
    {
      src: '/api/placeholder/800/450',
      alt: 'Área de recreação',
      title: 'Espaços de Lazer'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % schoolImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + schoolImages.length) % schoolImages.length);
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Conheça a Escola Amadeus
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Uma instituição comprometida com a excelência educacional e o desenvolvimento integral dos nossos alunos.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Área de Vídeo/Carrossel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <Card className="overflow-hidden shadow-2xl">
              <CardContent className="p-0">
                {showVideo ? (
                  <div className="relative aspect-video bg-gray-900 flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Play className="w-8 h-8 text-white ml-1" />
                      </div>
                      <p className="text-lg">Vídeo Institucional</p>
                      <p className="text-sm text-gray-300 mt-2">
                        Placeholder para vídeo do YouTube/Vimeo
                      </p>
                      <Button
                        variant="outline"
                        className="mt-4 text-white border-white hover:bg-white hover:text-gray-900"
                        onClick={() => setShowVideo(false)}
                      >
                        Ver Galeria de Fotos
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-video">
                    <img
                      src={schoolImages[currentSlide].src}
                      alt={schoolImages[currentSlide].alt}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Overlay com título */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                      <h3 className="text-white text-xl font-semibold">
                        {schoolImages[currentSlide].title}
                      </h3>
                    </div>

                    {/* Controles do carrossel */}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white"
                      onClick={prevSlide}
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white"
                      onClick={nextSlide}
                    >
                      <ChevronRight className="w-6 h-6" />
                    </Button>

                    {/* Indicadores */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                      {schoolImages.map((_, index) => (
                        <button
                          key={index}
                          className={`w-3 h-3 rounded-full transition-colors ${
                            index === currentSlide ? 'bg-white' : 'bg-white/50'
                          }`}
                          onClick={() => setCurrentSlide(index)}
                        />
                      ))}
                    </div>

                    {/* Botão de play para vídeo */}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-4 right-4 bg-red-600 hover:bg-red-700 text-white rounded-full w-12 h-12"
                      onClick={() => setShowVideo(true)}
                    >
                      <Play className="w-6 h-6 ml-1" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Conteúdo de texto */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Educação de Excelência há mais de 20 anos
              </h3>
              <p className="text-gray-600 leading-relaxed">
                A Escola Amadeus é reconhecida pela qualidade do ensino e pelo cuidado com cada aluno. 
                Nossa metodologia inovadora combina tradição e modernidade, preparando nossos estudantes 
                para os desafios do futuro.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">500+</div>
                <div className="text-sm text-gray-600">Alunos Matriculados</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">98%</div>
                <div className="text-sm text-gray-600">Aprovação ENEM</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">15</div>
                <div className="text-sm text-gray-600">Atividades Extras</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">24h</div>
                <div className="text-sm text-gray-600">Suporte Pedagógico</div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900">Nossos Diferenciais:</h4>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  Metodologia bilíngue (Português/Inglês)
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  Laboratórios de última geração
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  Acompanhamento psicopedagógico
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  Atividades esportivas e culturais
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;

