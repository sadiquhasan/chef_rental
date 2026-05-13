/**
 * Theme Configuration
 * App-wide theme settings
 */

import { MD3LightTheme } from 'react-native-paper';

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#FF6B6B',
    secondary: '#4ECDC4',
    error: '#d32f2f',
    success: '#4caf50',
    warning: '#ff9800',
    background: '#f5f5f5',
    surface: '#ffffff',
    surfaceVariant: '#efefef',
    text: '#333333',
    textSecondary: '#666666',
  },
};

export default theme;
