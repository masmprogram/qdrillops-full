import React, { useState, useContext } from 'react';
import { GlobalStateContext } from '../store';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Switch,
  Avatar,
  Box,
  Button
} from '@mui/material';
import {
  Menu as MenuIcon,
  Settings as SettingsIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  Language as LanguageIcon
} from '@mui/icons-material';

const Header = ({ onToggleSidebar }) => {
  const { state, dispatch } = useContext(GlobalStateContext);
  const navigate = useNavigate();
  const [languageMenuAnchor, setLanguageMenuAnchor] = useState(null);
  const [userMenuAnchor, setUserMenuAnchor] = useState(null);

  // 语言选项
  const languageOptions = [
    { code: 'zh-CN', name: '中文' },
    { code: 'en-US', name: 'English' }
  ];

  const handleLanguageClick = (event) => {
    setLanguageMenuAnchor(event.currentTarget);
  };

  const handleLanguageSelect = (locale) => {
    dispatch({ type: 'SET_LOCALE', payload: locale });
    setLanguageMenuAnchor(null);
  };

  const handleUserMenuClick = (event) => {
    setUserMenuAnchor(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setUserMenuAnchor(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    dispatch({ type: 'SET_TOKEN', payload: null });
    navigate('/login');
    handleUserMenuClose();
  };

  const toggleTheme = () => {
    const newTheme = state.theme === 'dark' ? 'light' : 'dark';
    dispatch({ type: 'SET_THEME', payload: newTheme });
  };

  const toggleUnitSystem = () => {
    const newUnitSystem = state.unitSystem === 'Metric' ? 'Imperial' : 'Metric';
    dispatch({ type: 'SET_UNIT_SYSTEM', payload: newUnitSystem });
  };

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backgroundColor: state.theme === 'dark' ? '#1a1a1a' : '#ffffff',
        color: state.theme === 'dark' ? '#ffffff' : '#000000'
      }}
    >
      <Toolbar>
        {/* 左侧 - 品牌和菜单按钮 */}
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={onToggleSidebar}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <img 
            src="/logo192.png" 
            alt="QDrillOps" 
            style={{ height: '32px', marginRight: '8px' }} 
          />
          <Typography variant="h6" noWrap component="div">
            QDrillOps
          </Typography>
        </Box>

        {/* 中间 - 一级菜单 */}
        <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center' }}>
          {['综合大屏', '钻井工程', '测录井', '井控安全'].map((item, index) => (
            <Button
              key={index}
              color="inherit"
              onClick={() => {
                dispatch({ type: 'SET_ACTIVE_MODULE', payload: item });
              }}
              sx={{ 
                mx: 1,
                fontWeight: state.activeModule === item ? 'bold' : 'normal'
              }}
            >
              {item}
            </Button>
          ))}
        </Box>

        {/* 右侧 - 全局工具栏 */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {/* 系统管理 */}
          <IconButton 
            color="inherit" 
            onClick={() => navigate('/system')}
          >
            <SettingsIcon />
          </IconButton>

          {/* 多语言切换 */}
          <IconButton 
            color="inherit" 
            onClick={handleLanguageClick}
          >
            <LanguageIcon />
          </IconButton>
          <Menu
            anchorEl={languageMenuAnchor}
            open={Boolean(languageMenuAnchor)}
            onClose={() => setLanguageMenuAnchor(null)}
          >
            {languageOptions.map((lang) => (
              <MenuItem 
                key={lang.code}
                onClick={() => handleLanguageSelect(lang.code)}
              >
                {lang.name}
              </MenuItem>
            ))}
          </Menu>

          {/* 单位制切换 */}
          <Box sx={{ display: 'flex', alignItems: 'center', mx: 1 }}>
            <Typography variant="body2" sx={{ mr: 1 }}>
              {state.unitSystem === 'Metric' ? '公制' : '英制'}
            </Typography>
            <Switch 
              checked={state.unitSystem === 'Imperial'}
              onChange={toggleUnitSystem}
              color="primary"
            />
          </Box>

          {/* 主题切换 */}
          <IconButton 
            color="inherit" 
            onClick={toggleTheme}
          >
            {state.theme === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>

          {/* 用户头像 */}
          <IconButton 
            color="inherit" 
            onClick={handleUserMenuClick}
          >
            <Avatar sx={{ width: 32, height: 32 }}>
              {state.user?.realName?.charAt(0) || 'U'}
            </Avatar>
          </IconButton>
          <Menu
            anchorEl={userMenuAnchor}
            open={Boolean(userMenuAnchor)}
            onClose={handleUserMenuClose}
          >
            <MenuItem onClick={handleLogout}>退出登录</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;