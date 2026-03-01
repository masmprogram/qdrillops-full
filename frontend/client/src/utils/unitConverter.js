// QDrillOps Unit Converter Utility
// Handles conversion between Metric and Imperial units

const UNIT_CONVERSIONS = {
  // Length
  length: {
    metric: { unit: 'm', factor: 1 },
    imperial: { unit: 'ft', factor: 3.28084 }
  },
  // Pressure
  pressure: {
    metric: { unit: 'MPa', factor: 1 },
    imperial: { unit: 'psi', factor: 145.038 }
  },
  // Temperature
  temperature: {
    metric: { unit: '°C', factor: 1, offset: 0 },
    imperial: { unit: '°F', factor: 1.8, offset: 32 }
  },
  // Weight on Bit (WOB)
  wob: {
    metric: { unit: 'kN', factor: 1 },
    imperial: { unit: 'klb', factor: 0.224809 }
  },
  // Rate of Penetration (ROP)
  rop: {
    metric: { unit: 'm/h', factor: 1 },
    imperial: { unit: 'ft/hr', factor: 3.28084 }
  },
  // Torque
  torque: {
    metric: { unit: 'kN·m', factor: 1 },
    imperial: { unit: 'klb·ft', factor: 0.737562 }
  }
};

/**
 * Convert value from metric to current unit system
 * @param {number} value - Value in metric units
 * @param {string} category - Unit category (length, pressure, etc.)
 * @param {string} unitSystem - Current unit system ('Metric' or 'Imperial')
 * @returns {object} - { value: convertedValue, unit: unitSymbol }
 */
export const convertUnit = (value, category, unitSystem) => {
  if (!UNIT_CONVERSIONS[category]) {
    console.warn(`Unknown unit category: ${category}`);
    return { value, unit: '' };
  }

  if (unitSystem === 'Metric' || !unitSystem) {
    return {
      value: value,
      unit: UNIT_CONVERSIONS[category].metric.unit
    };
  } else {
    const conversion = UNIT_CONVERSIONS[category].imperial;
    const convertedValue = value * conversion.factor;
    
    // Handle temperature offset
    if (category === 'temperature') {
      return {
        value: convertedValue + conversion.offset,
        unit: conversion.unit
      };
    }
    
    return {
      value: convertedValue,
      unit: conversion.unit
    };
  }
};

/**
 * Format value with unit
 * @param {number} value - Numeric value
 * @param {string} unit - Unit symbol
 * @param {number} decimals - Number of decimal places
 * @returns {string} - Formatted string "value unit"
 */
export const formatValueWithUnit = (value, unit, decimals = 2) => {
  if (value === null || value === undefined) {
    return '--';
  }
  
  const formattedValue = value.toFixed(decimals);
  return `${formattedValue} ${unit}`;
};

/**
 * Get all available unit categories
 * @returns {string[]} - Array of unit category names
 */
export const getUnitCategories = () => {
  return Object.keys(UNIT_CONVERSIONS);
};

export default {
  convertUnit,
  formatValueWithUnit,
  getUnitCategories
};