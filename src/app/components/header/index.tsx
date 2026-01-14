import React from 'react';
import { LogoutOutlined } from '@ant-design/icons';
import { Layout } from 'antd';

const Header = () => (
  <Layout.Header className="flex justify-end !pe-0">
    <div
      onClick={() => {
        localStorage.removeItem('token');
        window.location.reload();
      }}
      style={{ height: 30, width: 30, borderRadius: 30 }}
      className="flex items-center justify-center bg-gray-700 cursor-pointer fixed right-4 top-4 text-white"
    >
      <LogoutOutlined style={{ fontSize: 10 }} />
    </div>
  </Layout.Header>
);

export default Header;
