import { useTranslation } from 'react-i18next';

export const useTranslations = () => {
  const { t, i18n } = useTranslation();
  
  return {
    t,
    changeLanguage: i18n.changeLanguage,
    currentLanguage: i18n.language
  };
};


