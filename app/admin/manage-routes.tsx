import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { faker } from '@faker-js/faker';
import { MapPin, Plus, Truck } from 'lucide-react-native';
import ScreenHeader from '../components/ScreenHeader';
import MapViewComponent from '../components/MapView';

interface Route {
  id: string;
  name: string;
  start: string;
  end:string;
  stops: number;
  vehiclesAssigned: number;
  status: 'active' | 'inactive';
}

const generateRoutes = (count: number): Route[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: faker.string.uuid(),
    name: i === 0 ? 'Rute Gorontalo - Kwandang' : `Rute ${faker.number.int({ min: 1, max: 50 })}`,
    start: i === 0 ? 'Kota Gorontalo' : faker.location.city(),
    end: i === 0 ? 'Gorontalo Utara' : faker.location.city(),
    stops: faker.number.int({ min: 5, max: 20 }),
    vehiclesAssigned: faker.number.int({ min: 2, max: 10 }),
    status: faker.helpers.arrayElement(['active', 'inactive']),
  }));
};

export default function ManageRoutesScreen() {
  const [routes, setRoutes] = useState(() => generateRoutes(10));
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(routes[0]);

  const renderRouteItem = ({ item }: { item: Route }) => (
    <TouchableOpacity 
      style={[styles.routeCard, selectedRoute?.id === item.id && styles.selectedRouteCard]}
      onPress={() => setSelectedRoute(item)}
    >
      <View style={styles.routeHeader}>
        <Text style={styles.routeName}>{item.name}</Text>
        <View style={[styles.statusBadge, { backgroundColor: item.status === 'active' ? '#dcfce7' : '#f3f4f6' }]}>
          <Text style={[styles.statusText, { color: item.status === 'active' ? '#166534' : '#4b5563' }]}>
            {item.status}
          </Text>
        </View>
      </View>
      <Text style={styles.routeDetails}>{item.start} → {item.end}</Text>
      <View style={styles.routeMeta}>
        <View style={styles.metaItem}>
          <MapPin size={14} color="#6b7280" />
          <Text style={styles.metaText}>{item.stops} pemberhentian</Text>
        </View>
        <View style={styles.metaItem}>
          <Truck size={14} color="#6b7280" />
          <Text style={styles.metaText}>{item.vehiclesAssigned} kendaraan</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const ListHeader = () => (
    <>
      {selectedRoute && (
        <View style={styles.mapContainer}>
          <MapViewComponent vehicles={[]} />
        </View>
      )}
      <View style={styles.listHeader}>
        <Text style={styles.sectionTitle}>Daftar Rute</Text>
        <TouchableOpacity style={styles.addButton}>
          <Plus size={20} color="#ffffff" />
        </TouchableOpacity>
      </View>
    </>
  );

  return (
    <View style={styles.container}>
      <ScreenHeader title="Manajemen Rute" subtitle="Kelola semua rute operasional" />
      <FlatList
        data={routes}
        renderItem={renderRouteItem}
        keyExtractor={item => item.id}
        ListHeaderComponent={ListHeader}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  mapContainer: {
    height: 250,
    backgroundColor: '#e0e0e0',
    marginBottom: 16,
  },
  listContainer: {
    padding: 16,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#1f2937',
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  routeCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  selectedRouteCard: {
    borderColor: '#3b82f6',
    backgroundColor: '#eff6ff',
  },
  routeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  routeName: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#1f2937',
  },
  statusBadge: {
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    textTransform: 'capitalize',
  },
  routeDetails: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
    marginBottom: 8,
  },
  routeMeta: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
});
