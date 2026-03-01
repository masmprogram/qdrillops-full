/**
 * QDrillOps 前端路由管理
 */
class Router {
  constructor() {
    this.routes = new Map();
    this.currentRoute = null;
    this.init();
  }

  init() {
    // 监听浏览器前进后退
    window.addEventListener('popstate', (event) => {
      this.handleRoute();
    });
    
    // 初始化当前路由
    this.handleRoute();
  }

  addRoute(path, handler) {
    this.routes.set(path, handler);
  }

  navigate(path) {
    history.pushState({}, '', path);
    this.handleRoute();
  }

  handleRoute() {
    const path = window.location.pathname;
    const routeHandler = this.routes.get(path) || this.routes.get('/dashboard');
    
    if (routeHandler) {
      routeHandler();
      this.currentRoute = path;
    } else {
      // 404处理
      this.showNotFound();
    }
  }

  showNotFound() {
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
      mainContent.innerHTML = `
        <div class="not-found">
          <h2>404 - 页面未找到</h2>
          <p>您访问的页面不存在。</p>
          <button onclick="router.navigate('/dashboard')">返回首页</button>
        </div>
      `;
    }
  }
}

// 全局路由实例
const router = new Router();

// 注册路由
document.addEventListener('DOMContentLoaded', () => {
  // 登录页面
  router.addRoute('/login', () => {
    // 登录页面不需要特殊处理，HTML已包含
  });

  // 仪表板
  router.addRoute('/dashboard', () => {
    loadDashboard();
  });

  // 钻井工程
  router.addRoute('/drilling', () => {
    loadDrillingPage();
  });

  // 测录井
  router.addRoute('/logging', () => {
    loadLoggingPage();
  });

  // 井控安全
  router.addRoute('/well-control', () => {
    loadWellControlPage();
  });

  // 系统设置
  router.addRoute('/system', () => {
    loadSystemPage();
  });

  // 默认路由
  if (!window.location.pathname || window.location.pathname === '/') {
    router.navigate('/dashboard');
  }
});

// 页面加载函数
function loadDashboard() {
  const mainContent = document.getElementById('main-content');
  if (mainContent) {
    mainContent.innerHTML = `
      <div class="dashboard">
        <h2>${i18n.t('dashboard.title')}</h2>
        <div class="dashboard-grid">
          <div class="card">
            <h3>${i18n.t('dashboard.drillingStatus')}</h3>
            <p>${i18n.t('dashboard.normal')}</p>
          </div>
          <div class="card">
            <h3>${i18n.t('dashboard.depth')}</h3>
            <p id="current-depth">0 ${units.getCurrentUnit('length')}</p>
          </div>
          <div class="card">
            <h3>${i18n.t('dashboard.rop')}</h3>
            <p id="current-rop">0 ${units.getCurrentUnit('rop')}</p>
          </div>
          <div class="card">
            <h3>${i18n.t('dashboard.wob')}</h3>
            <p id="current-wob">0 ${units.getCurrentUnit('force')}</p>
          </div>
        </div>
      </div>
    `;
    
    // 加载实时数据
    loadRealTimeData();
  }
}

function loadDrillingPage() {
  const mainContent = document.getElementById('main-content');
  if (mainContent) {
    mainContent.innerHTML = `
      <div class="page-content">
        <h2>${i18n.t('drilling.title')}</h2>
        <div class="drilling-controls">
          <div class="control-group">
            <label>${i18n.t('drilling.wob')}:</label>
            <input type="range" id="wob-slider" min="0" max="500" value="200">
            <span id="wob-value">200 ${units.getCurrentUnit('force')}</span>
          </div>
          <div class="control-group">
            <label>${i18n.t('drilling.rpm')}:</label>
            <input type="range" id="rpm-slider" min="0" max="200" value="100">
            <span id="rpm-value">100 rpm</span>
          </div>
          <div class="control-group">
            <label>${i18n.t('drilling.pumpPressure')}:</label>
            <input type="range" id="pump-pressure-slider" min="0" max="50" value="25">
            <span id="pump-pressure-value">25 ${units.getCurrentUnit('pressure')}</span>
          </div>
        </div>
      </div>
    `;
    
    // 添加控制事件
    setupDrillingControls();
  }
}

function loadLoggingPage() {
  const mainContent = document.getElementById('main-content');
  if (mainContent) {
    mainContent.innerHTML = `
      <div class="page-content">
        <h2>${i18n.t('logging.title')}</h2>
        <div class="logging-data">
          <canvas id="logging-chart" width="800" height="400"></canvas>
        </div>
      </div>
    `;
    
    // 初始化图表（简化版本）
    initLoggingChart();
  }
}

function loadWellControlPage() {
  const mainContent = document.getElementById('main-content');
  if (mainContent) {
    mainContent.innerHTML = `
      <div class="page-content">
        <h2>${i18n.t('wellControl.title')}</h2>
        <div class="well-control-panel">
          <div class="alert-panel">
            <h3>${i18n.t('wellControl.alerts')}</h3>
            <ul id="alerts-list">
              <li>${i18n.t('wellControl.noAlerts')}</li>
            </ul>
          </div>
          <div class="control-panel">
            <h3>${i18n.t('wellControl.controls')}</h3>
            <button class="btn btn-primary">${i18n.t('wellControl.emergencyStop')}</button>
            <button class="btn btn-secondary">${i18n.t('wellControl.adjustParameters')}</button>
          </div>
        </div>
      </div>
    `;
  }
}

function loadSystemPage() {
  const mainContent = document.getElementById('main-content');
  if (mainContent) {
    mainContent.innerHTML = `
      <div class="page-content">
        <h2>${i18n.t('system.title')}</h2>
        <div class="system-settings">
          <div class="setting-group">
            <label>${i18n.t('system.language')}:</label>
            <select id="language-select">
              <option value="zh-CN">中文</option>
              <option value="en-US">English</option>
            </select>
          </div>
          <div class="setting-group">
            <label>${i18n.t('system.unitSystem')}:</label>
            <select id="unit-system-select">
              <option value="Metric">${i18n.t('system.metric')}</option>
              <option value="Imperial">${i18n.t('system.imperial')}</option>
            </select>
          </div>
          <div class="setting-group">
            <label>${i18n.t('system.theme')}:</label>
            <select id="theme-select">
              <option value="Dark">${i18n.t('system.dark')}</option>
              <option value="Light">${i18n.t('system.light')}</option>
            </select>
          </div>
        </div>
      </div>
    `;
    
    // 初始化系统设置
    initSystemSettings();
  }
}

// 辅助函数
function loadRealTimeData() {
  // 模拟实时数据更新
  setInterval(() => {
    const depth = Math.random() * 5000;
    const rop = Math.random() * 50;
    const wob = Math.random() * 300;
    
    document.getElementById('current-depth').textContent = 
      `${units.convert(depth, 'm', units.getCurrentUnit('length'))} ${units.getCurrentUnit('length')}`;
    document.getElementById('current-rop').textContent = 
      `${units.convert(rop, 'm/h', units.getCurrentUnit('rop'))} ${units.getCurrentUnit('rop')}`;
    document.getElementById('current-wob').textContent = 
      `${units.convert(wob, 'kN', units.getCurrentUnit('force'))} ${units.getCurrentUnit('force')}`;
  }, 2000);
}

function setupDrillingControls() {
  const wobSlider = document.getElementById('wob-slider');
  const wobValue = document.getElementById('wob-value');
  const rpmSlider = document.getElementById('rpm-slider');
  const rpmValue = document.getElementById('rpm-value');
  const pumpPressureSlider = document.getElementById('pump-pressure-slider');
  const pumpPressureValue = document.getElementById('pump-pressure-value');
  
  wobSlider.addEventListener('input', () => {
    const value = parseFloat(wobSlider.value);
    wobValue.textContent = `${units.convert(value, 'kN', units.getCurrentUnit('force'))} ${units.getCurrentUnit('force')}`;
  });
  
  rpmSlider.addEventListener('input', () => {
    rpmValue.textContent = `${rpmSlider.value} rpm`;
  });
  
  pumpPressureSlider.addEventListener('input', () => {
    const value = parseFloat(pumpPressureSlider.value);
    pumpPressureValue.textContent = `${units.convert(value, 'MPa', units.getCurrentUnit('pressure'))} ${units.getCurrentUnit('pressure')}`;
  });
}

function initLoggingChart() {
  // 简化的图表初始化
  const canvas = document.getElementById('logging-chart');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#333';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.font = '16px Arial';
    ctx.fillText(i18n.t('logging.chartPlaceholder'), 50, 50);
  }
}

function initSystemSettings() {
  const languageSelect = document.getElementById('language-select');
  const unitSystemSelect = document.getElementById('unit-system-select');
  const themeSelect = document.getElementById('theme-select');
  
  // 设置当前值
  languageSelect.value = i18n.getCurrentLocale();
  unitSystemSelect.value = units.getCurrentUnitSystem();
  themeSelect.value = appState.theme;
  
  // 事件监听
  languageSelect.addEventListener('change', (e) => {
    i18n.setLocale(e.target.value);
    location.reload(); // 重新加载页面以应用新语言
  });
  
  unitSystemSelect.addEventListener('change', (e) => {
    units.setUnitSystem(e.target.value);
    location.reload(); // 重新加载页面以应用新单位
  });
  
  themeSelect.addEventListener('change', (e) => {
    appState.theme = e.target.value;
    document.body.className = e.target.value === 'Dark' ? 'dark-theme' : 'light-theme';
    localStorage.setItem('qdrill-theme', e.target.value);
  });
}