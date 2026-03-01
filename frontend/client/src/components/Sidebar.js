import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setActiveModule } from '../store/slices/appSlice';
import { Menu, Layout } from 'antd';
import {
  DashboardOutlined,
  BuildOutlined,
  DatabaseOutlined,
  SafetyCertificateOutlined,
  SettingOutlined
} from '@ant-design/icons';

const { Sider } = Layout;
const { SubMenu } = Menu;

const Sidebar = ({ collapsed }) => {
  const dispatch = useDispatch();
  const activeModule = useSelector(state => state.app.activeModule);
  
  // 模拟菜单数据，实际应该从API获取
  const menuData = {
    'dashboard': [
      { key: 'overview', label: '综合概览' },
      { key: 'realtime', label: '实时监控' },
      { key: 'alerts', label: '告警中心' }
    ],
    'drilling': [
      { key: 'bha', label: '钻具组合(BHA)' },
      { key: 'hydraulics', label: '水力学计算' },
      { key: 'rop', label: '机械钻速' },
      { key: 'trajectory', label: '井眼轨迹' }
    ],
    'logging': [
      { key: 'wireline', label: '电缆测井' },
      { key: 'lwd', label: '随钻测井' },
      { key: 'mudlogging', label: '泥浆录井' },
      { key: 'formation', label: '地层评价' }
    ],
    'wellcontrol': [
      { key: 'kick', label: '溢流监测' },
      { key: 'pressure', label: '压力控制' },
      { key: 'barrier', label: '井屏障' },
      { key: 'emergency', label: '应急预案' }
    ]
  };

  const getSelectedKeys = () => {
    // 根据当前路由返回选中的菜单项
    const path = window.location.pathname;
    if (path.includes('/dashboard')) return ['overview'];
    if (path.includes('/drilling/bha')) return ['bha'];
    if (path.includes('/drilling/hydraulics')) return ['hydraulics'];
    if (path.includes('/drilling/rop')) return ['rop'];
    if (path.includes('/drilling/trajectory')) return ['trajectory'];
    if (path.includes('/logging')) return ['wireline'];
    if (path.includes('/wellcontrol')) return ['kick'];
    return [];
  };

  const handleMenuClick = (e) => {
    // 处理菜单点击事件
    console.log('Menu clicked:', e.key);
  };

  const renderMenuItems = (module) => {
    const items = menuData[module] || [];
    return items.map(item => (
      <Menu.Item key={item.key} icon={<DatabaseOutlined />}>
        {item.label}
      </Menu.Item>
    ));
  };

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={(collapsed) => {
        // 这里可以添加折叠状态的处理逻辑
        console.log('Sidebar collapsed:', collapsed);
      }}
      width={240}
      style={{
        overflow: 'auto',
        height: 'calc(100vh - 64px)',
        position: 'fixed',
        left: 0,
        top: 64,
        bottom: 0,
        background: '#0f172a'
      }}
    >
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={getSelectedKeys()}
        onClick={handleMenuClick}
        style={{ background: '#0f172a' }}
      >
        <Menu.Item key="dashboard" icon={<DashboardOutlined />} onClick={() => dispatch(setActiveModule('dashboard'))}>
          综合大屏 (Dashboard)
        </Menu.Item>
        
        <SubMenu key="drilling" icon={<BuildOutlined />} title="钻井工程 (Drilling)">
          {renderMenuItems('drilling')}
        </SubMenu>
        
        <SubMenu key="logging" icon={<DatabaseOutlined />} title="测录井 (Logging)">
          {renderMenuItems('logging')}
        </SubMenu>
        
        <SubMenu key="wellcontrol" icon={<SafetyCertificateOutlined />} title="井控安全 (Well Control)">
          {renderMenuItems('wellcontrol')}
        </SubMenu>
        
        <Menu.Item key="system" icon={<SettingOutlined />} onClick={() => {
          window.location.href = '/system';
        }}>
          系统管理
        </Menu.Item>
      </Menu>
    </Sider>
  );
};

export default Sidebar;