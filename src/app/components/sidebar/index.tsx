import React, { useState } from 'react';
import * as R from 'ramda';
import { Layout, Menu } from 'antd';
import {
  ArrowsAltOutlined, CheckSquareOutlined, ClockCircleOutlined,
  ShrinkOutlined, TrophyOutlined,
  WalletOutlined,
} from '@ant-design/icons';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../shared/constants.ts';
import { getKeyByValue } from '../../../shared/utils/objects.ts';
import { getRouteInfo } from '../../../shared/utils/routes.ts';

const { Sider } = Layout;

const getOpenedCollapses = (path: string) => {
  const openedCollapses = [];

  Object.entries(ROUTES).forEach(([key, value]) => {
    if (path.includes(value)) {
      openedCollapses.push(key);
    }
  });

  return openedCollapses;
};

const getMenuItem = (icon: any, key: string, children?: any) => ({
  key,
  icon,
  children,
  label: key.includes('__') ? key.split('__')[1].replace('_', ' ').toLowerCase() : key.replace('_', ' ').toLowerCase(),
  className: 'capitalize',
});

const sidebarMenuItems = [
  getMenuItem(<WalletOutlined />, '1', [
    getMenuItem(<TrophyOutlined />, '1.1', [
      getMenuItem(<CheckSquareOutlined />, '1.1__1'),
      getMenuItem(<ClockCircleOutlined />, '1.1__2'),
    ]),
  ]),
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);

  const { path } = getRouteInfo(location.pathname);

  return (
    <Sider width={isSidebarCollapsed ? 75 : 230} className="p-2" style={{ minHeight: '100vh' }}>
      <Link to={ROUTES.HOME}>
        <div className="text-lg text-center font-extrabold my-3 whitespace-nowrap">LOODY BACKOFFICE</div>
      </Link>

      <Menu
        mode="inline"
        selectedKeys={[getKeyByValue(ROUTES, location.pathname)]}
        theme="dark"
        defaultOpenKeys={getOpenedCollapses(path)}
        onSelect={({ keyPath }) => {
          const keys = [...keyPath];

          keys.forEach((key, index) => {
            if (key.includes('__')) {
              keys[index] = key.split('__')[1];
            }
          });

          navigate(`/${R.reverse(keys).join('/').replaceAll('_', '-').toLowerCase()}`);
        }}
        items={sidebarMenuItems}
      />

      <div
        style={{ width: 50, height: 50, borderRadius: 50 }}
        className="fixed bottom-3 left-3 bg-gray-700 content-center text-center cursor-pointer select-none"
        onClick={() => {
          setSidebarCollapsed(!isSidebarCollapsed);
        }}
      >
        {isSidebarCollapsed
          ? <ArrowsAltOutlined style={{ fontSize: 20 }} />
          : <ShrinkOutlined style={{ fontSize: 20 }} />}
      </div>
    </Sider>
  );
};

export default Sidebar;
