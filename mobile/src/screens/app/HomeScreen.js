/**
 * Home Screen
 * Main app home screen showing available chefs and bookings
 */

import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, ScrollView } from 'react-native';
import { Text, Card, Button, ActivityIndicator } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';

import { fetchUserBookings } from '../../redux/slices/bookingSlice';

const HomeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { bookings, loading } = useSelector((state) => state.bookings);
  const [nearbyChefs, setNearbyChefs] = useState([]);

  useEffect(() => {
    loadBookings();
    loadNearbyChefs();
  }, []);

  const loadBookings = () => {
    dispatch(fetchUserBookings({ page: 1, limit: 5 }));
  };

  const loadNearbyChefs = async () => {
    // TODO: Implement nearby chefs fetching with location
    setNearbyChefs([]);
  };

  const renderBookingCard = ({ item }) => (
    <Card style={styles.card}>
      <Card.Content>
        <Text style={styles.cardTitle}>{item.chefId?.name || 'Chef'}</Text>
        <Text style={styles.cardDate}>{new Date(item.bookingDate).toLocaleDateString()}</Text>
        <Text style={styles.cardStatus}>{item.bookingStatus}</Text>
      </Card.Content>
      <Card.Actions>
        <Button onPress={() => navigation.navigate('BookingDetails', { bookingId: item._id })}>
          View Details
        </Button>
      </Card.Actions>
    </Card>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome!</Text>
        <Text style={styles.subGreeting}>Find chefs near you</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Your Recent Bookings</Text>
        {loading ? (
          <ActivityIndicator size="large" color="#FF6B6B" />
        ) : bookings.length > 0 ? (
          <FlatList
            data={bookings}
            renderItem={renderBookingCard}
            keyExtractor={(item) => item._id}
            scrollEnabled={false}
          />
        ) : (
          <Text style={styles.emptyText}>No bookings yet. Book a chef now!</Text>
        )}
      </View>

      <Button
        mode="contained"
        onPress={() => navigation.navigate('Map')}
        style={styles.bookButton}
      >
        Book a Chef
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#FF6B6B',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  subGreeting: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  card: {
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  cardDate: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  cardStatus: {
    fontSize: 12,
    color: '#FF6B6B',
    marginTop: 4,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    padding: 20,
  },
  bookButton: {
    margin: 16,
    backgroundColor: '#FF6B6B',
  },
});

export default HomeScreen;
