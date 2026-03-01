/**
 * QDrillOps - 数据格式化工具
 * 提供钻井工程参数的格式化显示
 */

class Formatters {
    constructor() {
        this.unitSystem = 'Metric'; // 默认公制
        this.locale = 'zh-CN'; // 默认中文
    }

    /**
     * 设置单位系统
     */
    setUnitSystem(unitSystem) {
        this.unitSystem = unitSystem;
    }

    /**
     * 设置语言环境
     */
    setLocale(locale) {
        this.locale = locale;
    }

    /**
     * 格式化深度（米/英尺）
     */
    formatDepth(value) {
        if (value === null || value === undefined) return '--';
        
        if (this.unitSystem === 'Imperial') {
            // 转换为英尺
            const feet = value * 3.28084;
            return `${feet.toFixed(2)} ft`;
        } else {
            // 公制，米
            return `${value.toFixed(2)} m`;
        }
    }

    /**
     * 格式化压力（MPa/psi）
     */
    formatPressure(value) {
        if (value === null || value === undefined) return '--';
        
        if (this.unitSystem === 'Imperial') {
            // 转换为psi
            const psi = value * 145.038;
            return `${psi.toFixed(1)} psi`;
        } else {
            // 公制，MPa
            return `${value.toFixed(2)} MPa`;
        }
    }

    /**
     * 格式化扭矩（kN·m/lb·ft）
     */
    formatTorque(value) {
        if (value === null || value === undefined) return '--';
        
        if (this.unitSystem === 'Imperial') {
            // 转换为lb·ft
            const lbft = value * 737.562;
            return `${lbft.toFixed(0)} lb·ft`;
        } else {
            // 公制，kN·m
            return `${value.toFixed(2)} kN·m`;
        }
    }

    /**
     * 格式化机械钻速（m/h/ft/hr）
     */
    formatROP(value) {
        if (value === null || value === undefined) return '--';
        
        if (this.unitSystem === 'Imperial') {
            // 转换为ft/hr
            const fthr = value * 3.28084;
            return `${fthr.toFixed(1)} ft/hr`;
        } else {
            // 公制，m/h
            return `${value.toFixed(1)} m/h`;
        }
    }

    /**
     * 格式化泥浆密度（g/cm³/ppg）
     */
    formatMudDensity(value) {
        if (value === null || value === undefined) return '--';
        
        if (this.unitSystem === 'Imperial') {
            // 转换为ppg
            const ppg = value * 8.3454;
            return `${ppg.toFixed(2)} ppg`;
        } else {
            // 公制，g/cm³
            return `${value.toFixed(3)} g/cm³`;
        }
    }

    /**
     * 格式化时间戳
     */
    formatTimestamp(timestamp) {
        if (!timestamp) return '--';
        
        const date = new Date(timestamp);
        if (this.locale === 'en-US') {
            return date.toLocaleString('en-US', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
        } else {
            return date.toLocaleString('zh-CN', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
        }
    }

    /**
     * 格式化状态
     */
    formatStatus(status) {
        const statusMap = {
            'normal': this.locale === 'en-US' ? 'Normal' : '正常',
            'warning': this.locale === 'en-US' ? 'Warning' : '警告',
            'critical': this.locale === 'en-US' ? 'Critical' : '严重'
        };
        
        return statusMap[status] || status;
    }
}

// 全局实例
const formatters = new Formatters();