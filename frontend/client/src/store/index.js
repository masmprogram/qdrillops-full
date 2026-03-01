import { createContext, useContext, useReducer } from 'react';

// 初始状态
const initialState = {
  token: localStorage.getItem('qdrillops_token') || null,
  currentLocale: 'zh-CN',
  currentUnitSystem: 'Metric',
  currentTheme: 'Dark',
  activeModule: 'dashboard',
  user: JSON.parse(localStorage.getItem('qdrillops_user') || 'null')
};

// 状态操作类型
const actionTypes = {
  SET_TOKEN: 'SET_TOKEN',
  SET_LOCALE: 'SET_LOCALE',
  SET_UNIT_SYSTEM: 'SET_UNIT_SYSTEM',
  SET_THEME: 'SET_THEME',
  SET_ACTIVE_MODULE: 'SET_ACTIVE_MODULE',
  SET_USER: 'SET_USER',
  LOGOUT: 'LOGOUT'
};

// Reducer函数
const appReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.SET_TOKEN:
      localStorage.setItem('qdrillops_token', action.payload);
      return { ...state, token: action.payload };
    
    case actionTypes.SET_LOCALE:
      return { ...state, currentLocale: action.payload };
    
    case actionTypes.SET_UNIT_SYSTEM:
      return { ...state, currentUnitSystem: action.payload };
    
    case actionTypes.SET_THEME:
      return { ...state, currentTheme: action.payload };
    
    case actionTypes.SET_ACTIVE_MODULE:
      return { ...state, activeModule: action.payload };
    
    case actionTypes.SET_USER:
      localStorage.setItem('qdrillops_user', JSON.stringify(action.payload));
      return { ...state, user: action.payload };
    
    case actionTypes.LOGOUT:
      localStorage.removeItem('qdrillops_token');
      localStorage.removeItem('qdrillops_user');
      return { ...initialState, token: null, user: null };
    
    default:
      return state;
  }
};

// 创建Context
const AppContext = createContext();

// Provider组件
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  
  const actions = {
    setToken: (token) => dispatch({ type: actionTypes.SET_TOKEN, payload: token }),
    setLocale: (locale) => dispatch({ type: actionTypes.SET_LOCALE, payload: locale }),
    setUnitSystem: (unitSystem) => dispatch({ type: actionTypes.SET_UNIT_SYSTEM, payload: unitSystem }),
    setTheme: (theme) => dispatch({ type: actionTypes.SET_THEME, payload: theme }),
    setActiveModule: (module) => dispatch({ type: actionTypes.SET_ACTIVE_MODULE, payload: module }),
    setUser: (user) => dispatch({ type: actionTypes.SET_USER, payload: user }),
    logout: () => dispatch({ type: actionTypes.LOGOUT })
  };
  
  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  );
};

// 自定义Hook
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};