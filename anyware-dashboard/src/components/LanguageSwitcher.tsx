import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Box } from '@mui/material';

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <Box sx={{ display: 'flex', gap: 1 }}>
      <Button
        variant={i18n.language === 'en' ? 'contained' : 'outlined'}
        size="small"
        onClick={() => changeLanguage('en')}
      >
        EN
      </Button>
      <Button
        variant={i18n.language === 'ar' ? 'contained' : 'outlined'}
        size="small"
        onClick={() => changeLanguage('ar')}
      >
        AR
      </Button>
    </Box>
  );
};

export default LanguageSwitcher;


