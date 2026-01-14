import React from 'react';
import { useTranslation } from 'react-i18next';
import { localeKeys } from '../../app/locales/locale-keys.ts';

import styles from './home.module.scss';

const Home = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.home}>
      {/* Используем h1 для семантики и новый класс для стиля */}
      <h1 className={styles.title}>
        {t(localeKeys.userWelcome)}
      </h1>
    </div>
  );
};

export default Home;
