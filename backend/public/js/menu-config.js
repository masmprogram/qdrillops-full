// 菜单配置
const MENU_CONFIG = {
  'zh-CN': {
    dashboard: {
      title: '综合大屏',
      icon: 'dashboard',
      children: [
        { title: '实时监控', path: '/dashboard/monitoring' },
        { title: '历史数据', path: '/dashboard/history' },
        { title: '报警中心', path: '/dashboard/alerts' }
      ]
    },
    drilling: {
      title: '钻井工程',
      icon: 'drilling',
      children: [
        { title: '钻具组合(BHA)', path: '/drilling/bha' },
        { title: '水力学计算', path: '/drilling/hydraulics' },
        { title: '机械钻速', path: '/drilling/rop' }
      ]
    },
    logging: {
      title: '测录井',
      icon: 'logging',
      children: [
        { title: '实时曲线', path: '/logging/curves' },
        { title: '地层分析', path: '/logging/formation' }
      ]
    },
    wellControl: {
      title: '井控安全',
      icon: 'well-control',
      children: [
        { title: '压力监控', path: '/well-control/pressure' },
        { title: '溢流检测', path: '/well-control/kick' }
      ]
    }
  },
  'en-US': {
    dashboard: {
      title: 'Dashboard',
      icon: 'dashboard',
      children: [
        { title: 'Real-time Monitoring', path: '/dashboard/monitoring' },
        { title: 'Historical Data', path: '/dashboard/history' },
        { title: 'Alert Center', path: '/dashboard/alerts' }
      ]
    },
    drilling: {
      title: 'Drilling Engineering',
      icon: 'drilling',
      children: [
        { title: 'BHA', path: '/drilling/bha' },
        { title: 'Hydraulics', path: '/drilling/hydraulics' },
        { title: 'ROP', path: '/drilling/rop' }
      ]
    },
    logging: {
      title: 'Logging',
      icon: 'logging',
      children: [
        { title: 'Real-time Curves', path: '/logging/curves' },
        { title: 'Formation Analysis', path: '/logging/formation' }
      ]
    },
    wellControl: {
      title: 'Well Control',
      icon: 'well-control',
      children: [
        { title: 'Pressure Monitoring', path: '/well-control/pressure' },
        { title: 'Kick Detection', path: '/well-control/kick' }
      ]
    }
  }
};

// 导出菜单配置
window.MENU_CONFIG = MENU_CONFIG;