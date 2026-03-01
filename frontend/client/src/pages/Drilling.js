import React from 'react';
import { useTranslation } from 'react-i18next';

const Drilling = () => {
  const { t } = useTranslation();
  
  return (
    <div className="drilling-page">
      <h2>{t('drilling.title')}</h2>
      <p>{t('drilling.description')}</p>
      {/* 钻井工程内容 */}
    </div>
  );
};

export default Drilling;