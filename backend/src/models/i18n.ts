/**
 * 国际化字典模型
 */
export interface I18nEntry {
  id: number;
  msgKey: string;
  locale: string;
  content: string;
}

/**
 * 量纲与单位换算模型
 */
export interface Dimension {
  id: number;
  category: string;
  unitCode: string;
  isBase: boolean;
  factorA: number;
  factorB: number;
}