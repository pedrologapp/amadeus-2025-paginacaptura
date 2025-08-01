import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Shield, Users, Star, FileText, Clock, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const TrustSection = () => {
  const [participantCount, setParticipantCount] = useState(1247);

  useEffect(() => {
    // Simular incremento de participantes
    const interval = setInterval(() => {
      setParticipantCount(prev => prev + Math.floor(Math.random() * 3));
    }, 30000); // A cada 30 segundos

    return () => clearInterval(interval);
  }, []);

  const testimonials = [
    {
      name: "Maria Silva",
      role: "Mãe do João - 8º ano",
      content: "A Amadeus transformou o futuro do meu filho. O ensino é excepcional e o cuidado com cada aluno é notável.",
      rating: 5,
      image: "/api/placeholder/60/60"
    },
    {
      name: "Carlos Santos",
      role: "Pai da Ana - 1º médio",
      content: "Melhor decisão que tomamos! Nossa filha desenvolveu muito além do que esperávamos. Recomendo de olhos fechados.",
      rating: 5,
      image: "/api/placeholder/60/60"
    },
    {
      name: "Fernanda Costa",
      role: "Mãe do Pedro - 5º ano",
      content: "Estrutura incrível, professores dedicados e metodologia inovadora. O Pedro ama estudar na Amadeus!",
      rating: 5,
      image: "/api/placeholder/60/60"
    }
  ];

  const trustElements = [
    {
      icon: Shield,
      title: "Sorteio Supervisionado",
      description: "Processo transparente supervisionado por advogado registrado na OAB"
    },
    {
      icon: FileText,
      title: "Regulamento Completo",
      description: "Todas as regras disponíveis para consulta pública"
    },
    {
      icon: Award,
      title: "Escola Certificada",
      description: "Reconhecida pelo MEC e com certificações de qualidade"
    },
    {
      icon: Clock,
      title: "Prazo Definido",
      description: "Sorteio válido até 15 de dezembro de 2024"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Contador de Participantes */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center bg-green-50 border border-green-200 rounded-full px-6 py-3 mb-6">
            <Users className="w-5 h-5 text-green-600 mr-2" />
            <span className="text-green-800 font-semibold">
              Já são <strong className="text-2xl">{participantCount.toLocaleString()}</strong> famílias participando!
            </span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Confiança e Transparência
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Nosso sorteio segue todas as normas legais e é conduzido com total transparência
          </p>
        </motion.div>

        {/* Elementos de Confiança */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {trustElements.map((element, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="trust-element h-full hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <element.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">{element.title}</h3>
                  <p className="text-sm text-gray-600">{element.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Depoimentos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            O que dizem as famílias Amadeus
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full mr-4"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                        <p className="text-sm text-gray-600">{testimonial.role}</p>
                      </div>
                    </div>
                    
                    <div className="flex mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    
                    <p className="text-gray-700 italic">"{testimonial.content}"</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Regulamento Resumido */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-blue-50 rounded-2xl p-8"
        >
          <div className="text-center mb-6">
            <FileText className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Regulamento Resumido</h3>
            <p className="text-gray-600">Principais informações sobre o sorteio</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">📅 Período de Participação</h4>
              <p className="text-gray-600 text-sm">
                De 1º de novembro a 15 de dezembro de 2024
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">🎁 Prêmio</h4>
              <p className="text-gray-600 text-sm">
                50% de desconto por 6 meses + material + uniforme
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">👨‍⚖️ Supervisão</h4>
              <p className="text-gray-600 text-sm">
                Advogado Dr. João Silva - OAB/SP 123.456
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">📋 Requisitos</h4>
              <p className="text-gray-600 text-sm">
                Alunos de 3 a 18 anos, sem restrições de renda
              </p>
            </div>
          </div>

          <div className="text-center">
            <Button
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-50"
              onClick={() => window.open('/regulamento-completo.pdf', '_blank')}
            >
              <FileText className="w-4 h-4 mr-2" />
              Ver Regulamento Completo
            </Button>
          </div>
        </motion.div>

        {/* Selos de Qualidade */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Certificações e Reconhecimentos</h3>
          
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <Badge variant="outline" className="px-4 py-2">
              <Award className="w-4 h-4 mr-2" />
              MEC Certificado
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              <Shield className="w-4 h-4 mr-2" />
              ISO 9001
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              <Star className="w-4 h-4 mr-2" />
              5 Estrelas ReclameAqui
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              <Users className="w-4 h-4 mr-2" />
              Selo Escola Amiga
            </Badge>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustSection;

