import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';

interface HeroSectionProps {
  onViewPortfolio?: () => void;
}

export function HeroSection({ onViewPortfolio }: HeroSectionProps = {}) {
  const { isRTL } = useLanguage();
  const { t } = useTranslation();
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#0A1A2F] via-[#1B2B4A] to-[#6EC1E4]"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#6EC1E4]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#0A1A2F]/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-128 h-128 bg-gradient-to-r from-[#6EC1E4]/10 to-[#0A1A2F]/10 rounded-full blur-3xl"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#6EC1E4]/30 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, -100, null],
              x: [null, Math.random() * 100 - 50, null],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`inline-flex items-center bg-white/10 backdrop-blur-lg rounded-full px-4 py-2 mb-8 border border-white/20 ${isRTL ? 'space-x-reverse space-x-2' : 'space-x-2'}`}
          >
            <Sparkles className="w-4 h-4 text-[#6EC1E4]" />
            <span className="text-white text-sm">Professional Digital Solutions</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-7xl text-white mb-6 leading-tight"
          >
            {t('hero.title')}
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            {t('hero.subtitle')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center ${isRTL ? 'rtl:flex-row-reverse' : ''}`}
          >
            <Button
              onClick={() => scrollToSection('contact')}
              className={`group bg-gradient-to-r from-[#6EC1E4] to-[#0A1A2F] hover:from-[#5BADD8] hover:to-[#0E2142] text-white px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center shadow-xl ${isRTL ? 'space-x-reverse space-x-2' : 'space-x-2'}`}
            >
              <span>{t('hero.cta')}</span>
              <ArrowRight className={`w-5 h-5 group-hover:transition-transform duration-200 ${isRTL ? 'group-hover:-translate-x-1 rotate-180' : 'group-hover:translate-x-1'}`} />
            </Button>
            
            <Button
              onClick={onViewPortfolio || (() => scrollToSection('services'))}
              variant="outline"
              className="px-8 py-4 rounded-lg border-2 border-[#6EC1E4] text-[#6EC1E4] hover:bg-[#6EC1E4] hover:text-[#0A1A2F] transition-all duration-300 transform hover:scale-105 bg-transparent"
            >
              {t('hero.ctaSecondary')}
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/20"
          >
            <div className="text-center">
              <div className="text-2xl sm:text-3xl text-[#6EC1E4] mb-2">100+</div>
              <div className="text-gray-300">{t('hero.projectsDelivered')}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl text-[#6EC1E4] mb-2">50+</div>
              <div className="text-gray-300">{t('hero.happyClients')}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl text-[#6EC1E4] mb-2">24/7</div>
              <div className="text-gray-300">{t('hero.supportAvailable')}</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-[#6EC1E4] rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-[#6EC1E4] rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}