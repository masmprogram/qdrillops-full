// QDrillOps Frontend Application
class QDrillOpsApp {
  constructor() {
    this.token = localStorage.getItem('qdrillops_token') || null;
    this.currentLocale = localStorage.getItem('current_locale') || 'zh-CN';
    this.currentUnitSystem = localStorage.getItem('current_unit_system') || 'Metric';
    this.currentTheme = localStorage.getItem('current_theme') || 'Dark';
    
    this.init();
  }
  
  init() {
    // Initialize the application
    this.setupEventListeners();
    this.loadUserPreferences();
    this.checkAuthStatus();
  }
  
  setupEventListeners() {
    // Language switcher
    const langSwitcher = document.getElementById('lang-switcher');
    if (langSwitcher) {
      langSwitcher.addEventListener('change', (e) => {
        this.switchLanguage(e.target.value);
      });
    }
    
    // Unit system switcher
    const unitSwitcher = document.getElementById('unit-switcher');
    if (unitSwitcher) {
      unitSwitcher.addEventListener('change', (e) => {
        this.switchUnitSystem(e.target.checked ? 'Imperial' : 'Metric');
      });
    }
    
    // Theme switcher
    const themeSwitcher = document.getElementById('theme-switcher');
    if (themeSwitcher) {
      themeSwitcher.addEventListener('click', () => {
        this.switchTheme(this.currentTheme === 'Dark' ? 'Light' : 'Dark');
      });
    }
    
    // Login form submission
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleLogin();
      });
    }
  }
  
  loadUserPreferences() {
    // Apply saved preferences
    this.applyLanguage(this.currentLocale);
    this.applyUnitSystem(this.currentUnitSystem);
    this.applyTheme(this.currentTheme);
  }
  
  checkAuthStatus() {
    const loginPage = document.getElementById('login-page');
    const mainApp = document.getElementById('main-app');
    
    if (this.token && mainApp) {
      if (loginPage) loginPage.style.display = 'none';
      mainApp.style.display = 'block';
    } else if (loginPage) {
      loginPage.style.display = 'block';
      if (mainApp) mainApp.style.display = 'none';
    }
  }
  
  async handleLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    try {
      const response = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });
      
      const data = await response.json();
      
      if (data.code === 200) {
        this.token = data.data.token;
        localStorage.setItem('qdrillops_token', this.token);
        this.checkAuthStatus();
        this.showMessage('登录成功！', 'success');
      } else {
        this.showMessage('登录失败：' + data.message, 'error');
      }
    } catch (error) {
      this.showMessage('网络错误：' + error.message, 'error');
    }
  }
  
  switchLanguage(locale) {
    this.currentLocale = locale;
    localStorage.setItem('current_locale', locale);
    this.applyLanguage(locale);
  }
  
  applyLanguage(locale) {
    // In a real app, this would load language files and update all text
    document.documentElement.lang = locale;
    // TODO: Implement full i18n support
  }
  
  switchUnitSystem(unitSystem) {
    this.currentUnitSystem = unitSystem;
    localStorage.setItem('current_unit_system', unitSystem);
    this.applyUnitSystem(unitSystem);
  }
  
  applyUnitSystem(unitSystem) {
    // Update UI to reflect unit system
    const unitLabels = document.querySelectorAll('[data-unit-metric]');
    unitLabels.forEach(label => {
      if (unitSystem === 'Metric') {
        label.textContent = label.dataset.unitMetric;
      } else {
        label.textContent = label.dataset.unitImperial;
      }
    });
  }
  
  switchTheme(theme) {
    this.currentTheme = theme;
    localStorage.setItem('current_theme', theme);
    this.applyTheme(theme);
  }
  
  applyTheme(theme) {
    document.body.className = theme === 'Dark' ? 'dark-theme' : 'light-theme';
  }
  
  showMessage(message, type = 'info') {
    // Create and show a message notification
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 10px 20px;
      border-radius: 4px;
      color: white;
      background-color: ${type === 'error' ? '#d32f2f' : type === 'success' ? '#388e3c' : '#1976d2'};
      z-index: 1000;
      opacity: 0;
      transition: opacity 0.3s;
    `;
    
    document.body.appendChild(messageDiv);
    
    // Fade in
    setTimeout(() => {
      messageDiv.style.opacity = '1';
    }, 100);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
      messageDiv.style.opacity = '0';
      setTimeout(() => {
        document.body.removeChild(messageDiv);
      }, 300);
    }, 3000);
  }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.qdrillopsApp = new QDrillOpsApp();
});