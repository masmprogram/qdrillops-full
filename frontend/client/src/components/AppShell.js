import React, { useState, useEffect } from 'react';
import { Layout, Menu, Dropdown, Avatar, Switch, Button } from 'antd';
import { 
  MenuUnfoldOutlined, 
  MenuFoldOutlined, 
  SettingOutlined, 
  UserOutlined,
  GlobalOutlined,
  SwapOutlined,
  SunOutlined,
  MoonOutlined
} from '@ant-design/icons';
import { useGlobalState } from '../store';
import { Outlet, useNavigate } from 'react-router-dom';

const { Header, Sider, Content } = Layout;

// 顶部导航栏组件
const TopHeader = ({ collapsed, toggleCollapsed }) => {
  const [globalState, setGlobalState] = useGlobalState();
  const navigate = useNavigate();

  // 顶级菜单项
  const topMenuItems = [
    { key: 'dashboard', label: '综合大屏 (Dashboard)' },
    { key: 'drilling', label: '钻井工程 (Drilling)' },
    { key: 'logging', label: '测录井 (Logging)' },
    { key: 'well-control', label: '井控安全 (Well Control)' }
  ];

  const handleMenuClick = (e) => {
    setGlobalState(prev => ({ ...prev, activeModule: e.key }));
    navigate(`/${e.key}`);
  };

  // 多语言选项
  const languageOptions = [
    { key: 'zh-CN', label: '中文' },
    { key: 'en-US', label: 'English' }
  ];

  const handleLanguageChange = (value) => {
    setGlobalState(prev => ({ ...prev, currentLocale: value }));
  };

  // 单位制切换
  const handleUnitSystemChange = (checked) => {
    const unitSystem = checked ? 'Imperial' : 'Metric';
    setGlobalState(prev => ({ ...prev, currentUnitSystem: unitSystem }));
  };

  // 主题切换
  const handleThemeChange = (checked) => {
    const theme = checked ? 'Light' : 'Dark';
    setGlobalState(prev => ({ ...prev, currentTheme: theme }));
    // 应用主题到body
    document.body.className = checked ? 'light-theme' : 'dark-theme';
  };

  return (
    <Header style={{ padding: 0, background: '#1f1f1f' }}>
      <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
        {/* 左侧品牌区 */}
        <div style={{ display: 'flex', alignItems: 'center', paddingLeft: 24 }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={toggleCollapsed}
            style={{ color: '#fff' }}
          />
          <img 
            src="/logo192.png" 
            alt="QDrillOps" 
            style={{ height: 32, marginLeft: 16, marginRight: 8 }}
          />
          <span style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>QDrillOps</span>
        </div>

        {/* 中侧一级菜单 */}
        <Menu
          theme="dark"
          mode="horizontal"
          items={topMenuItems}
          onClick={handleMenuClick}
          style={{ flex: 1, minWidth: 0, background: 'transparent' }}
        />

        {/* 右侧全局工具栏 */}
        <div style={{ display: 'flex', alignItems: 'center', paddingRight: 24 }}>
          {/* 系统管理 */}
          <Button
            type="text"
            icon={<SettingOutlined />}
            onClick={() => navigate('/system')}
            style={{ color: '#fff', marginRight: 16 }}
          />
          
          {/* 多语言切换 */}
          <Dropdown
            menu={{
              items: languageOptions,
              onClick: ({ key }) => handleLanguageChange(key)
            }}
            placement="bottomRight"
          >
            <Button type="text" icon={<GlobalOutlined />} style={{ color: '#fff', marginRight: 16 }}>
              {globalState.currentLocale === 'zh-CN' ? '中文' : 'English'}
            </Button>
          </Dropdown>

          {/* 单位制切换 */}
          <div style={{ display: 'flex', alignItems: 'center', marginRight: 16 }}>
            <span style={{ color: '#fff', marginRight: 8 }}>
              {globalState.currentUnitSystem === 'Metric' ? '公制' : '英制'}
            </span>
            <Switch
              checked={globalState.currentUnitSystem === 'Imperial'}
              onChange={handleUnitSystemChange}
              checkedChildren="英制"
              unCheckedChildren="公制"
            />
          </div>

          {/* 主题切换 */}
          <div style={{ display: 'flex', alignItems: 'center', marginRight: 16 }}>
            <span style={{ color: '#fff', marginRight: 8 }}>
              {globalState.currentTheme === 'Dark' ? '暗色' : '亮色'}
            </span>
            <Switch
              checked={globalState.currentTheme === 'Light'}
              onChange={handleThemeChange}
              checkedChildren={<SunOutlined />}
              unCheckedChildren={<MoonOutlined />}
            />
          </div>

          {/* 用户头像 */}
          <Avatar 
            icon={<UserOutlined />} 
            style={{ backgroundColor: '#1890ff' }}
          />
        </div>
      </div>
    </Header>
  );
};

// 左侧二级导航
const LeftSider = ({ collapsed }) => {
  const [globalState] = useGlobalState();
  
  // 根据当前激活模块动态生成子菜单
  const getSubMenuItems = () => {
    const submenuMap = {
      'dashboard': [
        { key: 'overview', label: '概览' },
        { key: 'realtime', label: '实时监控' }
      ],
      'drilling': [
        { key: 'bha', label: '钻具组合(BHA)' },
        { key: 'hydraulics', label: '水力学计算' },
        { key: 'rop', label: '机械钻速监控' }
      ],
      'logging': [
        { key: 'wireline', label: '电缆测井' },
        { key: 'mwd', label: '随钻测量' },
        { key: 'formation', label: '地层评价' }
      ],
      'well-control': [
        { key: 'pressure', label: '压力控制' },
        { key: 'kick', label: '溢流监测' },
        { key: 'barrier', label: '井屏障管理' }
      ]
    };
    
    return submenuMap[globalState.activeModule] || [];
  };

  return (
    <Sider 
      trigger={null} 
      collapsible 
      collapsed={collapsed}
      style={{ background: '#001529' }}
    >
      <Menu
        theme="dark"
        mode="inline"
        items={getSubMenuItems()}
        style={{ background: '#001529' }}
      />
    </Sider>
  );
};

// 主应用壳
const AppShell = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [globalState] = useGlobalState();

  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };

  // 应用主题
  useEffect(() => {
    document.body.className = globalState.currentTheme === 'Light' ? 'light-theme' : 'dark-theme';
  }, [globalState.currentTheme]);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <LeftSider collapsed={collapsed} />
      <Layout>
        <TopHeader collapsed={collapsed} toggleCollapsed={toggleCollapsed} />
        <Content style={{ 
          margin: '16px', 
          padding: 16, 
          background: globalState.currentTheme === 'Light' ? '#fff' : '#1a1a1a',
          borderRadius: 8,
          minHeight: 280 
        }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default AppShell;