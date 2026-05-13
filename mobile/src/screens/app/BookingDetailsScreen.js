/**
 * Booking Details Screen
 * Display detailed booking information
 */

import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button, ActivityIndicator } from 'react-native-paper';

import bookingAPI from '../../api/bookingAPI';

const BookingDetailsScreen = ({ route, navigation }) => {
  const { bookingId } = route.params;
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookingDetails();
  }, []);

  const loadBookingDetails = async () => {
    try {
      const response = await bookingAPI.getBookingDetails(bookingId);
      setBooking(response.data.data);
    } catch (error) {
      console.error('Error loading booking:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#FF6B6B" />
      </View>
    );
  }

  if (!booking) {
    return (
      <View style={styles.container}>
        <Text>Booking not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Button onPress={() => navigation.goBack()}>Back</Button>
        <Text style={styles.headerTitle}>Booking Details</Text>
      </View>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Chef Information</Text>
          <Text style={styles.value}>{booking.chefId?.name}</Text>
          <Text style={styles.value}>{booking.chefId?.phone}</Text>

          <Text style={[styles.sectionTitle, { marginTop: 16 }]}>Booking Details</Text>
          <Text style={styles.label}>Date & Time</Text>
          <Text style={styles.value}>{new Date(booking.bookingDate).toLocaleDateString()}</Text>

          <Text style={[styles.label, { marginTop: 12 }]}>Duration</Text>
          <Text style={styles.value}>{booking.duration} hours</Text>

          <Text style={[styles.label, { marginTop: 12 }]}>Number of People</Text>
          <Text style={styles.value}>{booking.numberOfPeople}</Text>

          <Text style={[styles.label, { marginTop: 12 }]}>Status</Text>
          <Text style={[styles.value, { color: '#FF6B6B' }]}>{booking.bookingStatus}</Text>

          <Text style={[styles.sectionTitle, { marginTop: 16 }]}>Payment</Text>
          <Text style={styles.label}>Amount</Text>
          <Text style={[styles.value, { color: '#4caf50', fontSize: 18 }]}>
            ₹{booking.totalAmount}
          </Text>

          <Text style={[styles.label, { marginTop: 12 }]}>Payment Status</Text>
          <Text style={styles.value}>{booking.paymentStatus}</Text>
        </Card.Content>
      </Card>

      <View style={styles.actions}>
        <Button mode="contained" style={styles.button}>
          Message Chef
        </Button>
        <Button mode="outlined" style={styles.button}>
          Cancel Booking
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
    backgroundColor: '#FF6B6B',
    padding: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  card: {
    margin: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF6B6B',
  },
  label: {
    fontSize: 12,
    color: '#999',
    marginTop: 12,
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 14,
    color: '#333',
    marginTop: 4,
  },
  actions: {
    padding: 16,
  },
  button: {
    marginBottom: 12,
  },
});

export default BookingDetailsScreen;
