import { motion } from 'motion/react';
import { Code2, Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';

export function Footer() {
  const { isRTL } = useLanguage();
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    { nameKey: 'footer.servicesList.website', href: '#services' },
    { nameKey: 'footer.servicesList.mobile', href: '#services' },
    { nameKey: 'footer.servicesList.uiux', href: '#services' },
    { nameKey: 'footer.servicesList.ecommerce', href: '#services' }
  ];

  const company = [
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.contact'), href: '#contact' },
    { name: t('footer.privacyPolicy'), href: '#' }
  ];

  const socialLinks = [
    { icon: Github, href: '#', labelKey: 'footer.social.github' },
    { icon: Linkedin, href: '#', labelKey: 'footer.social.linkedin' },
    { icon: Twitter, href: '#', labelKey: 'footer.social.twitter' }
  ];

  return (
    <footer className="bg-[#0A1A2F] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#6EC1E4]/20 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className={`flex items-center mb-6 ${isRTL ? 'space-x-reverse space-x-2' : 'space-x-2'}`}>
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6EC1E4] to-[#4A9FD1] flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl">
                  Synery <span className="text-[#6EC1E4]">Code</span>
                </span>
              </div>
              <p className={`text-gray-300 leading-relaxed mb-6 max-w-md ${isRTL ? 'rtl:text-right' : ''}`}>
                {t('footer.description')}
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-3' : 'space-x-3'}`}>
                  <Mail className="w-5 h-5 text-[#6EC1E4]" />
                  <span className="text-gray-300">{t('contact.info.email')}</span>
                </div>
                <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-3' : 'space-x-3'}`}>
                  <Phone className="w-5 h-5 text-[#6EC1E4]" />
                  <span className="text-gray-300">{t('contact.info.phone')}</span>
                </div>
                <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-3' : 'space-x-3'}`}>
                  <MapPin className="w-5 h-5 text-[#6EC1E4]" />
                  <span className="text-gray-300">{t('contact.info.address')}</span>
                </div>
              </div>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className={isRTL ? 'text-right' : 'text-left'}
            >
              <h3 className="text-lg mb-6">{t('footer.services')}</h3>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={service.nameKey}>
                    <motion.button
                      onClick={() => scrollToSection('services')}
                      whileHover={{ x: isRTL ? -5 : 5 }}
                      className="text-gray-300 hover:text-[#6EC1E4] transition-colors duration-200 block w-full"
                      style={{ textAlign: 'inherit' }}
                    >
                      {t(service.nameKey)}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Company Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className={isRTL ? 'text-right' : 'text-left'}
            >
              <h3 className="text-lg mb-6">{t('footer.quickLinks')}</h3>
              <ul className="space-y-3">
                {company.map((item, index) => (
                  <li key={item.name}>
                    <motion.button
                      onClick={() => {
                        if (item.href.startsWith('#')) {
                          scrollToSection(item.href.substring(1));
                        }
                      }}
                      whileHover={{ x: isRTL ? -5 : 5 }}
                      className="text-gray-300 hover:text-[#6EC1E4] transition-colors duration-200 block w-full"
                      style={{ textAlign: 'inherit' }}
                    >
                      {item.name}
                    </motion.button>
                  </li>
                ))}
              </ul>

              {/* Social Links */}
              <div className="mt-6">
                <h4 className="text-sm text-gray-400 mb-3">{t('footer.followUs')}</h4>
                <div className={`flex ${isRTL ? 'space-x-reverse space-x-3 justify-end' : 'space-x-3'}`}>
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.labelKey}
                      href={social.href}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 bg-white/10 hover:bg-[#6EC1E4]/20 rounded-lg flex items-center justify-center transition-colors duration-200 group"
                      aria-label={t(social.labelKey)}
                    >
                      <social.icon className="w-5 h-5 text-gray-400 group-hover:text-[#6EC1E4] transition-colors duration-200" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-white/10 py-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className={`text-gray-400 text-sm ${isRTL ? 'rtl:text-right' : ''}`}>
              {t('footer.copyright')}
            </div>
              <div className="flex flex-wrap items-center space-x-6 text-sm text-gray-400">
              <button 
                onClick={() => scrollToSection('contact')}
                className="hover:text-[#6EC1E4] transition-colors duration-200"
              >
                {t('footer.privacyPolicy')}
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="hover:text-[#6EC1E4] transition-colors duration-200"
              >
                {t('footer.terms')}
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="hover:text-[#6EC1E4] transition-colors duration-200"
              >
                {t('footer.cookies')}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Scroll to Top Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.5 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => scrollToSection('hero')}
          className="fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-r from-[#6EC1E4] to-[#4A9FD1] hover:from-[#5BADD8] hover:to-[#3A8FC5] rounded-full flex items-center justify-center shadow-lg z-50 transition-all duration-300"
        >
          <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-white transform rotate-180"></div>
        </motion.button>
      </div>
    </footer>
  );
}