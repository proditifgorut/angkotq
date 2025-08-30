import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Alert } from 'react-native';
import { faker } from '@faker-js/faker';
import ScreenHeader from '../components/ScreenHeader';
import MapViewComponent from '../components/MapView'; // Renamed to avoid conflict with react-native-maps

interface Vehicle {
  id: string;
  position: { latitude: number; longitude: number };
  status: 'active' | 'idle' | 'off-route';
  speed: number;
  driver: string;
  route: string;
}

// Sample route from Gorontalo to Gorontalo Utara
const GORONTALO_ROUTE = [
  { latitude: 0.5401, longitude: 123.0645 },
  { latitude: 0.5894, longitude: 123.0408 },
  { latitude: 0.6521, longitude: 122.9987 },
  { latitude: 0.7583, longitude: 122.9511 },
  { latitude: 0.8315, longitude: 122.9224 },
];

const generateVehicles = (count: number): Vehicle[] => {
  return Array.from({ length: count }, () => {
    // Pick a random point on the route to place the vehicle
    const routePoint = faker.helpers.arrayElement(GORONTALO_ROUTE);
    return {
      id: faker.string.uuid(),
      position: {
        latitude: routePoint.latitude + faker.number.float({ min: -0.01, max: 0.01 }),
        longitude: routePoint.longitude + faker.number.float({ min: -0.01, max: 0.01 }),
      },
      status: faker.helpers.arrayElement(['active', 'idle', 'off-route']),
      speed: faker.number.int({ min: 0, max: 80 }),
      driver: faker.person.fullName(),
      route: `Rute Gorontalo - Kwandang`,
    };
  });
};

export default function LiveMapScreen() {
  const [vehicles, setVehicles] = useState(() => generateVehicles(20));

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate vehicle movement
      setVehicles(prevVehicles => 
        prevVehicles.map(v => ({
          ...v,
          position: {
            latitude: v.position.latitude + faker.number.float({ min: -0.001, max: 0.001 }),
            longitude: v.position.longitude + faker.number.float({ min: -0.001, max: 0.001 }),
          },
          speed: v.status === 'active' ? faker.number.int({ min: 30, max: 60 }) : 0,
        }))
      );
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const handleVehicleSelect = (vehicle: Vehicle) => {
    Alert.alert(
      `Detail Kendaraan`,
      `Driver: ${vehicle.driver}\nRute: ${vehicle.route}\nStatus: ${vehicle.status}\nKecepatan: ${vehicle.speed} km/h`
    );
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Peta Langsung" subtitle="Monitor semua kendaraan di Gorontalo" />
      <View style={styles.mapContainer}>
        <MapViewComponent vehicles={vehicles} onVehicleSelect={handleVehicleSelect} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  mapContainer: {
    flex: 1,
  },
});
