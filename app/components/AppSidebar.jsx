'use client';
import React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { UserOutlined, VideoCameraOutlined, UploadOutlined } from '@ant-design/icons';
import { Layout, Menu, theme } from 'antd';

const { Sider } = Layout;

const AppSidebar = ({ collapsed }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { token: { colorBgContainer, colorBgBase } } = theme.useToken();

  const pathToKey = {
    '/': '1',
    '/about': '2',
    '/upload': '3',
  };

  const handleClick = (info) => {
    const keyToPath = {
      '1': '/',
      '2': '/about',
      '3': '/upload',
    };
    router.push(keyToPath[info.key]);
  };

  return (
    <Sider width={300} trigger={null} collapsible collapsed={collapsed}
      style={{ background: colorBgContainer }}>
      
      <div style={{
        display: 'flex', 
        background: colorBgBase,
        alignItems: 'center', justifyContent: 'center',
        height: 64, padding: collapsed ? '0' : '0 24px',
        transition: 'all 0.2s', overflow: 'hidden',
      }}>
        {collapsed
          ? <span style={{ color: '#1668dc', fontWeight: 800, fontSize: 20 }}>RA</span>
          : <span style={{ fontWeight: 800, fontSize: 18, whiteSpace: 'nowrap' }}>
              <span style={{ color: '#ff4d4f' }}>Red</span>{' '}
              <span style={{ color: '#1668dc' }}>ANT</span>
            </span>
        }
      </div>

      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[pathToKey[pathname] ?? '1']}
        onClick={handleClick}
        style={{ height: '100vh' }}
        items={[
          { key: '1', icon: <UserOutlined />, label: 'nav 1' },
          { key: '2', icon: <VideoCameraOutlined />, label: 'nav 2' },
          { key: '3', icon: <UploadOutlined />, label: 'nav 3' },
        ]}
      />
    </Sider>
  );
};

export default AppSidebar;