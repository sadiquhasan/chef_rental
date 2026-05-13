/**
 * Booking Screen
 * Display user's bookings history
 */

import React, { useEffect } from 'react';
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { Text, Card, Button, ActivityIndicator } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';

import { fetchUserBookings } from '../../redux/slices/bookingSlice';

const BookingScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { bookings, loading } = useSelector((state) => state.bookings);
  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = () => {
    dispatch(fetchUserBookings({ page: 1, limit: 20 }));
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadBookings();
    setRefreshing(false);
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#ff9800',
      accepted: '#2196f3',
      'in-progress': '#4caf50',
      completed: '#4caf50',
      cancelled: '#d32f2f',
    };
    return colors[status] || '#666';
  };

  const renderBookingItem = ({ item }) => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.bookingHeader}>
          <Text style={styles.chefName}>{item.chefId?.name || 'Chef'}</Text>
          <Text style={[styles.status, { color: getStatusColor(item.bookingStatus) }]}>
            {item.bookingStatus.toUpperCase()}
          </Text>
        </View>
        <Text style={styles.date}>{new Date(item.bookingDate).toLocaleDateString()}</Text>
        <Text style={styles.duration}>Duration: {item.duration} hours</Text>
        <Text style={styles.amount}>₹{item.totalAmount}</Text>
      </Card.Content>
      <Card.Actions>
        <Button onPress={() => navigation.navigate('BookingDetail', { bookingId: item._id })}>
          Details
        </Button>
      </Card.Actions>
    </Card>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Bookings</Text>
      </View>

      {loading && !refreshing ? (
        <ActivityIndicator size="large" color="#FF6B6B" style={styles.loader} />
      ) : bookings.length > 0 ? (
        <FlatList
          data={bookings}
          renderItem={renderBookingItem}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.listContent}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        />
      ) : (
        <Text style={styles.emptyText}>No bookings yet</Text>
      )}
    </View>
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
  listContent: {
    padding: 12,
  },
  card: {
    marginBottom: 12,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  chefName: {
    fontSize: 16,
    fontWeight: '600',
  },
  status: {
    fontSize: 12,
    fontWeight: '600',
  },
  date: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  duration: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  amount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B6B',
    marginTop: 8,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
  },
  emptyText: {
    flex: 1,
    textAlign: 'center',
    color: '#999',
    marginTop: 50,
  },
});

export default BookingScreen;
