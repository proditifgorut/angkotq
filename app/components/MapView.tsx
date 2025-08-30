import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import MapView, { Marker, Polyline, Callout } from 'react-native-maps';
import { Truck } from 'lucide-react-native';

interface Vehicle {
  id: string;
  position: { latitude: number; longitude: number };
  status: 'active' | 'idle' | 'off-route';
  speed: number;
  driver: string;
  route: string;
}

interface MapViewComponentProps {
  vehicles: Vehicle[];
  onVehicleSelect?: (vehicle: Vehicle) => void;
}

// Coordinates for Gorontalo area
const GORONTALO_REGION = {
  latitude: 0.68,
  longitude: 122.99,
  latitudeDelta: 0.5,
  longitudeDelta: 0.5,
};

// Sample route from Gorontalo to Gorontalo Utara
const GORONTALO_ROUTE = [
  { latitude: 0.5401, longitude: 123.0645 }, // Gorontalo City
  { latitude: 0.5894, longitude: 123.0408 },
  { latitude: 0.6521, longitude: 122.9987 },
  { latitude: 0.7583, longitude: 122.9511 },
  { latitude: 0.8315, longitude: 122.9224 }, // Kwandang, Gorontalo Utara
];

export default function MapViewComponent({ vehicles, onVehicleSelect }: MapViewComponentProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#10b981';
      case 'idle': return '#f59e0b';
      case 'off-route': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <MapView
      style={styles.map}
      initialRegion={GORONTALO_REGION}
      provider="google"
    >
      <Polyline
        coordinates={GORONTALO_ROUTE}
        strokeColor="#3b82f6"
        strokeWidth={4}
      />

      {vehicles.map((vehicle) => (
        <Marker
          key={vehicle.id}
          coordinate={vehicle.position}
          onPress={() => onVehicleSelect?.(vehicle)}
        >
          <View style={[styles.markerContainer, { backgroundColor: getStatusColor(vehicle.status) }]}>
            <Truck size={16} color="#ffffff" />
          </View>
          <Callout tooltip>
            <View style={styles.calloutContainer}>
              <Text style={styles.calloutTitle}>{vehicle.route}</Text>
              <Text style={styles.calloutText}>Driver: {vehicle.driver}</Text>
              <Text style={styles.calloutText}>Kecepatan: {vehicle.speed} km/h</Text>
            </View>
          </Callout>
        </Marker>
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  markerContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ffffff',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  calloutContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    width: 200,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  calloutTitle: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#1f2937',
    marginBottom: 4,
  },
  calloutText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
});
