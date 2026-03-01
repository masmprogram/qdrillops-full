// QDrillOps 前端应用主逻辑
class QDrillOpsApp {
    constructor() {
        this.apiBaseUrl = '/api/v1';
        this.state = {
            token: localStorage.getItem('qdrill_token') || null,
            currentLocale: localStorage.getItem('qdrill_locale') || 'zh-CN',
            currentUnitSystem: localStorage.getItem('qdrill_unit_system') || 'Metric',
            currentTheme: localStorage.getItem('qdrill_theme') || 'Dark',
            user: JSON.parse(localStorage.getItem('qdrill_user')) || null,
            activeModule: 'dashboard'
        };
        
        this.init();
    }

    init() {
        // 初始化应用
        if (this.state.token) {
            this.loadApp();
        } else {
            this.redirectToLogin();
        }
        
        // 绑定事件
        this.bindEvents();
        
        // 加载字典数据
        this.loadDictionaries();
    }

    bindEvents() {
        // 语言切换
        const langSelect = document.getElementById('language-select');
        if (langSelect) {
            langSelect.addEventListener('change', (e) => {
                this.setLocale(e.target.value);
            });
        }

        // 单位制切换
        const unitToggle = document.getElementById('unit-toggle');
        if (unitToggle) {
            unitToggle.addEventListener('change', (e) => {
                this.setUnitSystem(e.target.checked ? 'Imperial' : 'Metric');
            });
        }

        // 主题切换
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }

        // 用户登出
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.logout();
            });
        }

        // 导航菜单
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const module = e.currentTarget.dataset.module;
                this.setActiveModule(module);
            });
        });
    }

    async loadDictionaries() {
        try {
            // 加载钻井状态字典
            const wellStatusDict = await this.fetchData('/dicts/well_status');
            window.qdrillDicts = window.qdrillDicts || {};
            window.qdrillDicts.well_status = wellStatusDict.data;
            
            // 加载量纲配置
            const dimensions = await this.fetchData('/dimensions');
            window.qdrillDimensions = dimensions.data;
            
            console.log('字典数据加载完成');
        } catch (error) {
            console.error('加载字典数据失败:', error);
        }
    }

    async fetchData(endpoint, options = {}) {
        const url = this.apiBaseUrl + endpoint;
        const config = {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            ...options
        };

        if (this.state.token) {
            config.headers['Authorization'] = `Bearer ${this.state.token}`;
        }

        const response = await fetch(url, config);
        const data = await response.json();

        if (data.code !== 200) {
            throw new Error(data.message || '请求失败');
        }

        return data;
    }

    setLocale(locale) {
        this.state.currentLocale = locale;
        localStorage.setItem('qdrill_locale', locale);
        this.updateUI();
    }

    setUnitSystem(unitSystem) {
        this.state.currentUnitSystem = unitSystem;
        localStorage.setItem('qdrill_unit_system', unitSystem);
        this.updateUI();
    }

    toggleTheme() {
        const newTheme = this.state.currentTheme === 'Dark' ? 'Light' : 'Dark';
        this.state.currentTheme = newTheme;
        localStorage.setItem('qdrill_theme', newTheme);
        this.updateUI();
    }

    setActiveModule(module) {
        this.state.activeModule = module;
        this.updateNavigation();
        this.loadModuleContent(module);
    }

    updateUI() {
        // 更新主题
        document.body.className = this.state.currentTheme === 'Dark' ? 'dark-theme' : 'light-theme';
        
        // 更新单位制显示
        const unitToggle = document.getElementById('unit-toggle');
        if (unitToggle) {
            unitToggle.checked = this.state.currentUnitSystem === 'Imperial';
        }
        
        // 更新语言选择
        const langSelect = document.getElementById('language-select');
        if (langSelect) {
            langSelect.value = this.state.currentLocale;
        }
        
        // 触发自定义事件，让其他组件响应状态变化
        window.dispatchEvent(new CustomEvent('qdrill-state-change', {
            detail: this.state
        }));
    }

    updateNavigation() {
        // 更新导航高亮
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            if (item.dataset.module === this.state.activeModule) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    async loadModuleContent(module) {
        const contentContainer = document.getElementById('main-content');
        if (!contentContainer) return;

        try {
            let content = '';
            switch (module) {
                case 'dashboard':
                    content = await this.loadDashboardContent();
                    break;
                case 'drilling':
                    content = await this.loadDrillingContent();
                    break;
                case 'logging':
                    content = await this.loadLoggingContent();
                    break;
                case 'well-control':
                    content = await this.loadWellControlContent();
                    break;
                default:
                    content = '<div class="module-content">模块内容加载中...</div>';
            }
            
            contentContainer.innerHTML = content;
            this.bindModuleEvents();
        } catch (error) {
            contentContainer.innerHTML = `<div class="error-message">加载模块内容失败: ${error.message}</div>`;
        }
    }

    async loadDashboardContent() {
        // 这里可以加载仪表盘数据
        return `
            <div class="dashboard-grid">
                <div class="card">
                    <h3>井队状态</h3>
                    <div class="status-indicators">
                        <div class="indicator">正常运行</div>
                        <div class="indicator">深度: 1250m</div>
                        <div class="indicator">ROP: 8.5 m/h</div>
                    </div>
                </div>
                <div class="card">
                    <h3>实时参数</h3>
                    <div class="realtime-params">
                        <div class="param">钻压: 120 kN</div>
                        <div class="param">扭矩: 8.2 kN·m</div>
                        <div class="param">泵压: 18 MPa</div>
                    </div>
                </div>
            </div>
        `;
    }

    async loadDrillingContent() {
        return `
            <div class="module-content">
                <h2>钻井工程</h2>
                <div class="drilling-tools">
                    <button class="tool-btn">钻具组合(BHA)</button>
                    <button class="tool-btn">水力学计算</button>
                    <button class="tool-btn">机械钻速分析</button>
                </div>
            </div>
        `;
    }

    async loadLoggingContent() {
        return `
            <div class="module-content">
                <h2>测录井</h2>
                <div class="logging-display">
                    <canvas id="logging-chart" width="800" height="400"></canvas>
                </div>
            </div>
        `;
    }

    async loadWellControlContent() {
        return `
            <div class="module-content">
                <h2>井控安全</h2>
                <div class="safety-alerts">
                    <div class="alert alert-warning">当前无安全警报</div>
                </div>
            </div>
        `;
    }

    bindModuleEvents() {
        // 绑定模块特定的事件
        const toolBtns = document.querySelectorAll('.tool-btn');
        toolBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tool = e.currentTarget.textContent;
                alert(`打开工具: ${tool}`);
            });
        });
    }

    async login(username, password) {
        try {
            const response = await fetch(this.apiBaseUrl + '/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();
            
            if (data.code === 200) {
                this.state.token = data.data.token;
                this.state.user = data.data.user;
                
                localStorage.setItem('qdrill_token', data.data.token);
                localStorage.setItem('qdrill_user', JSON.stringify(data.data.user));
                
                this.loadApp();
                return true;
            } else {
                throw new Error(data.message);
            }
        } catch (error) {
            console.error('登录失败:', error);
            return false;
        }
    }

    logout() {
        this.state.token = null;
        this.state.user = null;
        
        localStorage.removeItem('qdrill_token');
        localStorage.removeItem('qdrill_user');
        
        this.redirectToLogin();
    }

    loadApp() {
        // 如果当前在登录页面，跳转到主应用
        if (window.location.pathname.includes('login.html')) {
            window.location.href = '/';
        }
        
        // 更新UI
        this.updateUI();
        
        // 加载默认模块
        this.loadModuleContent(this.state.activeModule);
    }

    redirectToLogin() {
        if (!window.location.pathname.includes('login.html')) {
            window.location.href = '/login.html';
        }
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    window.qdrillApp = new QDrillOpsApp();
});