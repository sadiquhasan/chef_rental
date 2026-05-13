/**
 * Map Screen
 * Search and select chef location
 */

import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, Card } from 'react-native-paper';
import MapView, { Marker } from 'react-native-maps';

const MapScreen = ({ navigation }) => {
  const [selectedLocation, setSelectedLocation] = useState(null);

  const handleMapPress = (e) => {
    setSelectedLocation(e.nativeEvent.coordinate);
  };

  const handleConfirmLocation = () => {
    if (selectedLocation) {
      // Navigate to booking form with selected location
      navigation.navigate('HomeTab');
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        onPress={handleMapPress}
        initialRegion={{
          latitude: 28.7041,
          longitude: 77.1025,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        {selectedLocation && (
          <Marker coordinate={selectedLocation} title="Selected Location" />
        )}
      </MapView>

      {selectedLocation && (
        <Card style={styles.infoCard}>
          <Card.Content>
            <Text style={styles.title}>Location Selected</Text>
            <Text>Latitude: {selectedLocation.latitude.toFixed(4)}</Text>
            <Text>Longitude: {selectedLocation.longitude.toFixed(4)}</Text>
          </Card.Content>
          <Card.Actions>
            <Button onPress={handleConfirmLocation}>Confirm</Button>
            <Button onPress={() => navigation.goBack()}>Cancel</Button>
          </Card.Actions>
        </Card>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  infoCard: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
});

export default MapScreen;
