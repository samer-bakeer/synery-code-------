import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowLeft, ExternalLink, Github, Monitor, Smartphone, Palette, ShoppingCart, Filter } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Project {
  id: string;
  title: string;
  description: string;
  category: 'web' | 'mobile' | 'design' | 'ecommerce';
  technologies: string[];
  image: string;
  liveDemo?: string;
  sourceCode?: string;
  featured: boolean;
}

interface PortfolioSectionProps {
  onBack: () => void;
}

export function PortfolioSection({ onBack }: PortfolioSectionProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const projects: Project[] = [
    {
      id: '1',
      title: 'EcoShop - E-commerce Platform',
      description: 'A modern e-commerce platform with advanced filtering, payment integration, and inventory management.',
      category: 'ecommerce',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
      image: 'https://images.unsplash.com/photo-1651129525259-a283dc1a66a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlY29tbWVyY2UlMjB3ZWJzaXRlJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1OTY2NTg4MHww&ixlib=rb-4.1.0&q=80&w=1080',
      liveDemo: 'https://example.com',
      sourceCode: 'https://github.com',
      featured: true
    },
    {
      id: '2',
      title: 'HealthTracker Mobile App',
      description: 'Cross-platform mobile application for health monitoring with real-time data synchronization.',
      category: 'mobile',
      technologies: ['React Native', 'Firebase', 'Redux', 'TypeScript'],
      image: 'https://images.unsplash.com/photo-1633613287441-3f72304088ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBoZWFsdGglMjBmaXRuZXNzJTIwdHJhY2tlcnxlbnwxfHx8fDE3NTk2NjU4ODN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      liveDemo: 'https://example.com',
      featured: true
    },
    {
      id: '3',
      title: 'Corporate Dashboard',
      description: 'Analytics dashboard for enterprise clients with real-time data visualization and reporting.',
      category: 'web',
      technologies: ['Vue.js', 'D3.js', 'Python', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1629963918958-1b62cfe3fe92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBhbmFseXRpY3MlMjBkYXNoYm9hcmQlMjBjb21wdXRlcnxlbnwxfHx8fDE3NTk2NjU4ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      liveDemo: 'https://example.com',
      sourceCode: 'https://github.com',
      featured: false
    },
    {
      id: '4',
      title: 'Restaurant Brand Identity',
      description: 'Complete brand identity design including logo, menu design, and digital presence.',
      category: 'design',
      technologies: ['Figma', 'Adobe Illustrator', 'Photoshop'],
      image: 'https://images.unsplash.com/photo-1557499305-bd68d0ad468d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwYnJhbmQlMjBkZXNpZ24lMjBpZGVudGl0eSUyMG1lbnV8ZW58MXx8fHwxNzU5NjY1ODkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      featured: false
    },
    {
      id: '5',
      title: 'Learning Management System',
      description: 'Educational platform with course management, video streaming, and progress tracking.',
      category: 'web',
      technologies: ['Next.js', 'Prisma', 'Tailwind', 'Vercel'],
      image: 'https://images.unsplash.com/photo-1588912914078-2fe5224fd8b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMGVkdWNhdGlvbiUyMHBsYXRmb3JtJTIwbGFwdG9wfGVufDF8fHx8MTc1OTY2NTg5NHww&ixlib=rb-4.1.0&q=80&w=1080',
      liveDemo: 'https://example.com',
      featured: true
    },
    {
      id: '6',
      title: 'Travel Booking App',
      description: 'Mobile app for booking flights, hotels, and vacation packages with integrated payment system.',
      category: 'mobile',
      technologies: ['Flutter', 'Firebase', 'Google Maps API'],
      image: 'https://images.unsplash.com/photo-1673515335048-ace62cf73a26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBib29raW5nJTIwYXBwJTIwbW9iaWxlJTIwcGhvbmUlMjB2YWNhdGlvbnxlbnwxfHx8fDE3NTk2NjU4OTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      liveDemo: 'https://example.com',
      featured: false
    }
  ];

  const categories = [
    { key: 'all', icon: Filter },
    { key: 'web', icon: Monitor },
    { key: 'mobile', icon: Smartphone },
    { key: 'design', icon: Palette },
    { key: 'ecommerce', icon: ShoppingCart }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    const categoryData = categories.find(cat => cat.key === category);
    return categoryData?.icon || Monitor;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0A1A2F] to-[#6EC1E4] text-white">
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`flex items-center gap-4 mb-8 ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            <Button
              onClick={onBack}
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20 p-2"
            >
              <ArrowLeft className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
            </Button>
            <div>
              <h1 className="text-3xl sm:text-4xl mb-2">
                {t('portfolio.title')}
              </h1>
              <p className="text-lg opacity-90 max-w-2xl">
                {t('portfolio.subtitle')}
              </p>
            </div>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`flex flex-wrap gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.key;
              return (
                <motion.button
                  key={category.key}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category.key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                    isActive
                      ? 'bg-white text-[#0A1A2F] shadow-lg'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  } ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{t(`portfolio.categories.${category.key}`)}</span>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="container mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
          >
            {filteredProjects.map((project, index) => {
              const CategoryIcon = getCategoryIcon(project.category);
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group flex"
                >
                  <Card className="w-full overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white flex flex-col">
                    <div className="relative overflow-hidden">
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {project.featured && (
                        <Badge className="absolute top-4 left-4 bg-[#6EC1E4] text-white">
                          Featured
                        </Badge>
                      )}

                      <div className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'}`}>
                        <div className="bg-white/90 backdrop-blur-sm rounded-full p-2">
                          <CategoryIcon className="w-4 h-4 text-[#0A1A2F]" />
                        </div>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex justify-center">
                          {project.sourceCode && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="bg-white/90 border-white text-[#0A1A2F] hover:bg-white"
                              onClick={() => window.open(project.sourceCode, '_blank')}
                            >
                              <Github className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>

                    <CardContent className="p-6 flex-1 flex flex-col">
                      <h3 className={`text-xl text-[#0A1A2F] mb-3 group-hover:text-[#6EC1E4] transition-colors duration-300 ${isRTL ? 'rtl:text-right' : ''}`}>
                        {project.title}
                      </h3>
                      <p className={`text-gray-600 mb-4 line-clamp-2 ${isRTL ? 'rtl:text-right' : ''}`}>
                        {project.description}
                      </p>

                      <div className="mb-4 flex-1">
                        <p className={`text-sm text-gray-500 mb-2 ${isRTL ? 'rtl:text-right' : ''}`}>
                          {t('portfolio.technologies')}:
                        </p>
                        <div className={`flex flex-wrap gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          {project.technologies.map((tech) => (
                            <Badge
                              key={tech}
                              variant="secondary"
                              className="text-xs bg-gray-100 text-gray-700 hover:bg-[#6EC1E4] hover:text-white transition-colors duration-300"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-center mt-auto">
                        {project.sourceCode && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-[#0A1A2F] text-[#0A1A2F] hover:bg-[#0A1A2F] hover:text-white px-6"
                            onClick={() => window.open(project.sourceCode, '_blank')}
                          >
                            <Github className="w-4 h-4 mr-2" />
                              {t('portfolio.liveDemo')}
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-gray-400 mb-4">
              <Filter className="w-16 h-16 mx-auto" />
            </div>
            <p className="text-gray-600 text-lg">
              {t('portfolio.noProjects')}
            </p>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-[#0A1A2F] to-[#6EC1E4] rounded-2xl p-8 sm:p-12 text-white">
            <h3 className="text-2xl sm:text-3xl mb-4">
              {t('portfolio.cta.title')}
            </h3>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              {t('portfolio.cta.subtitle')}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBack}
              className="bg-white text-[#0A1A2F] px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg"
            >
              {t('portfolio.cta.button')}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}