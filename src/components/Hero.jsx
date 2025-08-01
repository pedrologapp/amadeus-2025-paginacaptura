import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trophy, Clock, Star, BookOpen, Users, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = ({ onScrollToForm }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 15,
    hours: 10,
    minutes: 32,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const floatingIcons = [
    { Icon: BookOpen, delay: 0, position: 'top-20 left-10' },
    { Icon: Users, delay: 0.5, position: 'top-32 right-16' },
    { Icon: Award, delay: 1, position: 'bottom-32 left-20' },
    { Icon: Star, delay: 1.5, position: 'bottom-20 right-12' },
  ];

  return (
    <section className="relative min-h-screen hero-gradient flex items-center justify-center overflow-hidden">
      {/* Ícones educacionais flutuantes */}
      {floatingIcons.map(({ Icon, delay, position }, index) => (
        <motion.div
          key={index}
          className={`absolute ${position} floating-icons`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.1, y: 0 }}
          transition={{ delay, duration: 1 }}
        >
          <Icon size={48} className="text-white float-animation" />
        </motion.div>
      ))}

      <div className="container mx-auto px-4 py-16 text-center relative z-10">
        {/* Badge Oficial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <Badge className="official-badge px-4 py-2 text-sm">
            <Trophy className="w-4 h-4 mr-2" />
            SORTEIO OFICIAL
          </Badge>
        </motion.div>

        {/* Título Principal */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
        >
          🏆 CONCORRA A 50% DE DESCONTO
          <br />
          <span className="text-yellow-300">NA AMADEUS 2025!</span>
        </motion.h1>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-white/90 mb-8 max-w-4xl mx-auto leading-relaxed"
        >
          Sua família pode ganhar <strong>6 meses de mensalidade pela metade</strong> + 
          material didático + uniforme completo
        </motion.p>

        {/* Contador Regressivo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="countdown-timer rounded-2xl p-6 mb-8 inline-block"
        >
          <div className="flex items-center justify-center mb-4">
            <Clock className="w-6 h-6 text-yellow-300 mr-2" />
            <span className="text-white font-semibold text-lg">
              ⏰ Restam apenas:
            </span>
          </div>
          <div className="grid grid-cols-4 gap-4 text-center">
            <div className="bg-white/20 rounded-lg p-3">
              <div className="text-2xl md:text-3xl font-bold text-yellow-300">
                {timeLeft.days}
              </div>
              <div className="text-sm text-white/80">Dias</div>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <div className="text-2xl md:text-3xl font-bold text-yellow-300">
                {timeLeft.hours}
              </div>
              <div className="text-sm text-white/80">Horas</div>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <div className="text-2xl md:text-3xl font-bold text-yellow-300">
                {timeLeft.minutes}
              </div>
              <div className="text-sm text-white/80">Min</div>
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <div className="text-2xl md:text-3xl font-bold text-yellow-300">
                {timeLeft.seconds}
              </div>
              <div className="text-sm text-white/80">Seg</div>
            </div>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Button
            onClick={onScrollToForm}
            size="lg"
            className="cta-button text-xl px-12 py-6 rounded-full"
          >
            🎁 QUERO PARTICIPAR AGORA!
          </Button>
        </motion.div>

        {/* Indicador de scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-bounce"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

