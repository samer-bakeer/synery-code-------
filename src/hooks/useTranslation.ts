import { useLanguage } from '../contexts/LanguageContext';
import { translate } from '../translations';

export function useTranslation() {
  const { language } = useLanguage();

  const t = (key: string) => translate(key, language);

  return { t };
}