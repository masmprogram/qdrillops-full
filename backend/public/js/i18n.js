/**
 * QDrillOps 国际化模块
 */
class I18nManager {
  constructor() {
    this.translations = {};
    this.currentLocale = 'zh-CN';
    this.defaultLocale = 'zh-CN';
  }

  /**
   * 加载语言包
   */
  async loadTranslations(locale) {
    try {
      const response = await fetch(`/api/v1/i18n/${locale}`);
      const result = await response.json();
      
      if (result.code === 200) {
        // 转换为键值对格式
        this.translations[locale] = {};
        result.data.forEach(item => {
          this.translations[locale][item.msgKey] = item.content;
        });
        
        this.currentLocale = locale;
        localStorage.setItem('qdrill_locale', locale);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Failed to load translations:', error);
      return false;
    }
  }

  /**
   * 获取翻译文本
   */
  t(key, fallback = key) {
    const translation = this.translations[this.currentLocale]?.[key];
    return translation || this.translations[this.defaultLocale]?.[key] || fallback;
  }

  /**
   * 切换语言
   */
  async switchLanguage(locale) {
    const loaded = await this.loadTranslations(locale);
    if (loaded) {
      // 触发全局重绘事件
      window.dispatchEvent(new CustomEvent('languageChanged', { 
        detail: { locale: locale } 
      }));
      return true;
    }
    return false;
  }

  /**
   * 初始化默认语言
   */
  async init() {
    const savedLocale = localStorage.getItem('qdrill_locale') || this.defaultLocale;
    await this.loadTranslations(savedLocale);
  }
}

// 全局实例
const i18n = new I18nManager();