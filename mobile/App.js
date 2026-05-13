/**
 * Main App Component
 * Entry point for the React Native application
 */

import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import * as Notifications from 'expo-notifications';

import store from './src/redux/store';
import RootNavigator from './src/navigation/RootNavigator';
import { setupNotifications } from './src/services/notificationService';
import { PaperProvider } from 'react-native-paper';
import theme from './src/theme/theme';

// Configure notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export default function App() {
  const [isAppReady, setIsAppReady] = useState(false);

  useEffect(() => {
    // Initialize notifications
    setupNotifications();
    setIsAppReady(true);
  }, []);

  if (!isAppReady) {
    return null;
  }

  return (
    <Provider store={store}>
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </PaperProvider>
    </Provider>
  );
}
