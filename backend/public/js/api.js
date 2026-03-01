/**
 * QDrillOps API 客户端
 * 封装所有API调用
 */

class QDrillOpsAPI {
    constructor() {
        this.baseURL = '/api/v1';
        this.token = localStorage.getItem('qdrill_token') || null;
    }

    // 设置认证令牌
    setToken(token) {
        this.token = token;
        localStorage.setItem('qdrill_token', token);
    }

    // 清除认证令牌
    clearToken() {
        this.token = null;
        localStorage.removeItem('qdrill_token');
    }

    // 获取请求头
    getHeaders() {
        const headers = {
            'Content-Type': 'application/json',
        };
        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }
        return headers;
    }

    // 通用请求方法
    async request(url, options = {}) {
        const fullUrl = this.baseURL + url;
        const config = {
            method: 'GET',
            headers: this.getHeaders(),
            ...options
        };

        try {
            const response = await fetch(fullUrl, config);
            const data = await response.json();
            
            if (data.code === 200) {
                return data.data;
            } else {
                throw new Error(data.message || 'API请求失败');
            }
        } catch (error) {
            console.error('API请求错误:', error);
            throw error;
        }
    }

    // 身份认证相关
    async login(username, password) {
        const response = await fetch('/api/v1/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();
        if (data.code === 200) {
            this.setToken(data.data.token);
            return data.data;
        } else {
            throw new Error(data.message || '登录失败');
        }
    }

    async getCurrentUser() {
        return this.request('/auth/me');
    }

    // 国际化相关
    async getI18n(locale) {
        return this.request(`/i18n/${locale}`);
    }

    async getDimensions() {
        return this.request('/dimensions');
    }

    // 业务字典相关
    async getDict(dictType) {
        return this.request(`/dicts/${dictType}`);
    }

    // 审计日志相关
    async getAuditLogs(params = {}) {
        const queryParams = new URLSearchParams(params).toString();
        const url = `/audit-logs${queryParams ? '?' + queryParams : ''}`;
        return this.request(url);
    }

    // 钻井数据相关（预留）
    async getWells() {
        // 这里可以添加钻井数据相关的API调用
        return [];
    }

    async getDrillingData(wellId, limit = 100) {
        // 这里可以添加实时钻井数据API调用
        return [];
    }
}

// 创建全局API实例
const api = new QDrillOpsAPI();