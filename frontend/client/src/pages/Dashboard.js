import React from 'react';
import { useTranslation } from 'react-i18next';

const Dashboard = () => {
  const { t } = useTranslation();
  
  return (
    <div className="dashboard">
      <h1>{t('dashboard.title')}</h1>
      <div className="dashboard-cards">
        <div className="card">
          <h3>{t('dashboard.drillingStatus')}</h3>
          <p>{t('dashboard.statusActive')}</p>
        </div>
        <div className="card">
          <h3>{t('dashboard.wellDepth')}</h3>
          <p>2,547.8 m</p>
        </div>
        <div className="card">
          <h3>{t('dashboard.rop')}</h3>
          <p>12.3 m/h</p>
        </div>
        <div className="card">
          <h3>{t('dashboard.spp')}</h3>
          <p>18.5 MPa</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;