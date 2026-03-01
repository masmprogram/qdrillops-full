import React from 'react';
import { useTranslation } from 'react-i18next';

const WellControl = () => {
  const { t } = useTranslation();
  
  return (
    <div className="well-control-page">
      <h2>{t('wellControl.title')}</h2>
      <p>{t('wellControl.description')}</p>
      {/* 井控安全功能组件 */}
    </div>
  );
};

export default WellControl;