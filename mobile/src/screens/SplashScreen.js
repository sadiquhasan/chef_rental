/**
 * Splash Screen
 * Loading screen shown while checking authentication
 */

import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { ActivityIndicator, Text } from 'react-native-paper';

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chef Booking</Text>
      <ActivityIndicator size="large" color="#FF6B6B" style={styles.loader} />
      <Text style={styles.subtitle}>Loading...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#FF6B6B',
  },
  loader: {
    marginVertical: 20,
  },
  subtitle: {
    marginTop: 20,
    fontSize: 14,
    color: '#666',
  },
});

export default SplashScreen;
