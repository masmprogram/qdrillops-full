/**
 * QDrillOps 单位换算模块
 * 支持公制/英制实时切换
 */

class UnitConverter {
    constructor() {
        this.unitSystem = 'Metric'; // 默认公制
        this.conversionFactors = {
            // 长度
            length: {
                'm': { name: '米', factor: 1 },
                'ft': { name: '英尺', factor: 3.28084 }
            },
            // 压力
            pressure: {
                'MPa': { name: '兆帕', factor: 1 },
                'psi': { name: '磅/平方英寸', factor: 145.038 }
            },
            // 扭矩
            torque: {
                'kN·m': { name: '千牛·米', factor: 1 },
                'lbf·ft': { name: '磅·英尺', factor: 737.562 }
            },
            // 钻速
            rop: {
                'm/h': { name: '米/小时', factor: 1 },
                'ft/hr': { name: '英尺/小时', factor: 3.28084 }
            },
            // 密度
            density: {
                'g/cm³': { name: '克/立方厘米', factor: 1 },
                'ppg': { name: '磅/加仑', factor: 8.3454 }
            }
        };
    }

    /**
     * 设置单位系统
     */
    setUnitSystem(system) {
        this.unitSystem = system;
        // 触发全局事件，通知所有组件更新显示
        window.dispatchEvent(new CustomEvent('unitSystemChanged', { 
            detail: { system: system } 
        }));
    }

    /**
     * 获取当前单位系统
     */
    getUnitSystem() {
        return this.unitSystem;
    }

    /**
     * 转换单位显示
     * @param {number} value - 原始值（公制）
     * @param {string} category - 类别（length, pressure等）
     * @returns {object} { value: 转换后的值, unit: 单位名称 }
     */
    convert(value, category) {
        if (!this.conversionFactors[category]) {
            return { value: value, unit: '' };
        }

        let targetUnit;
        if (this.unitSystem === 'Metric') {
            // 公制使用第一个单位
            targetUnit = Object.keys(this.conversionFactors[category])[0];
        } else {
            // 英制使用第二个单位
            const units = Object.keys(this.conversionFactors[category]);
            targetUnit = units.length > 1 ? units[1] : units[0];
        }

        const factor = this.conversionFactors[category][targetUnit].factor;
        const convertedValue = value * factor;
        
        return {
            value: parseFloat(convertedValue.toFixed(2)),
            unit: this.conversionFactors[category][targetUnit].name,
            symbol: targetUnit
        };
    }

    /**
     * 格式化数值显示
     */
    formatValue(value, category) {
        const converted = this.convert(value, category);
        return `${converted.value} ${converted.unit}`;
    }

    /**
     * 获取所有可用的单位类别
     */
    getCategories() {
        return Object.keys(this.conversionFactors);
    }
}

// 创建全局实例
const unitConverter = new UnitConverter();

// 监听存储变化
window.addEventListener('storage', (e) => {
    if (e.key === 'Current_Unit_System') {
        unitConverter.setUnitSystem(e.newValue || 'Metric');
    }
});

// 初始化从localStorage读取
const savedUnitSystem = localStorage.getItem('Current_Unit_System');
if (savedUnitSystem) {
    unitConverter.setUnitSystem(savedUnitSystem);
}

// 导出供其他模块使用
window.unitConverter = unitConverter;