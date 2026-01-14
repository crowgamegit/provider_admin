import React, { useEffect } from 'react';

import { Layout } from 'antd';
import { useRoutes } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import styles from './app.module.scss';
import routes from '../pages/routes.tsx';
import { authStore } from '../features/auth/stores/auth-store.ts';
import Login from '../features/auth/components/login/index.tsx';
import Sidebar from './components/sidebar/index.tsx';
import Header from './components/header/index.tsx';

import './app.scss';

const { Content } = Layout;

const App = observer(() => {
  const router = useRoutes(routes);

  useEffect(() => {
    if (localStorage.getItem('token')) {
      authStore.setLoggedIn(true);
    }
  }, []);

  if (!authStore.isLoggedIn) {
    return <Login />;
  }

  return (
    <div
      className={styles.app}
    >
      <Layout>
        <Sidebar />
        <Layout>
          <Header />
          <Content style={{ margin: 8 }}>
            {router}
          </Content>
        </Layout>
      </Layout>
    </div>
  );
});

export default App;
