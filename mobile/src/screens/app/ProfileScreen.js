/**
 * Profile Screen
 * User profile and settings
 */

import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button, ActivityIndicator } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';

import { logout } from '../../redux/slices/authSlice';
import userAPI from '../../api/userAPI';

const ProfileScreen = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await userAPI.getProfile();
      setProfileData(response.data.data);
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#FF6B6B" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
      </View>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>{profileData?.name || user?.name}</Text>

          <Text style={[styles.label, { marginTop: 16 }]}>Email</Text>
          <Text style={styles.value}>{profileData?.email || user?.email}</Text>

          <Text style={[styles.label, { marginTop: 16 }]}>Phone</Text>
          <Text style={styles.value}>{profileData?.phone}</Text>

          <Text style={[styles.label, { marginTop: 16 }]}>Wallet Balance</Text>
          <Text style={[styles.value, { color: '#4caf50' }]}>
            ₹{profileData?.wallet?.balance || 0}
          </Text>

          <Text style={[styles.label, { marginTop: 16 }]}>Total Bookings</Text>
          <Text style={styles.value}>{profileData?.totalBookings || 0}</Text>
        </Card.Content>
      </Card>

      <View style={styles.buttonContainer}>
        <Button
          mode="outlined"
          style={styles.button}
          onPress={() => {}}
        >
          Edit Profile
        </Button>

        <Button
          mode="outlined"
          style={styles.button}
          onPress={() => {}}
        >
          Manage Addresses
        </Button>

        <Button
          mode="contained"
          style={[styles.button, styles.logoutButton]}
          onPress={handleLogout}
        >
          Logout
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 16,
    backgroundColor: '#FF6B6B',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  card: {
    margin: 16,
  },
  label: {
    fontSize: 12,
    color: '#999',
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },
  buttonContainer: {
    padding: 16,
  },
  button: {
    marginBottom: 12,
  },
  logoutButton: {
    backgroundColor: '#FF6B6B',
  },
});

export default ProfileScreen;
