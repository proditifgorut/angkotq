import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { faker } from '@faker-js/faker';
import { Truck, Search, Filter, Plus, MoreVertical } from 'lucide-react-native';
import ScreenHeader from '../components/ScreenHeader';

interface Vehicle {
  id: string;
  plateNumber: string;
  type: string;
  driver: string;
  status: 'active' | 'maintenance' | 'idle';
  lastService: Date;
}

const generateVehicles = (count: number): Vehicle[] => {
  return Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    plateNumber: `B ${faker.number.int({ min: 1000, max: 9999 })} ${faker.string.alpha(3).toUpperCase()}`,
    type: faker.helpers.arrayElement(['Angkot', 'Mikrotrans', 'Elf', 'Shuttle']),
    driver: faker.person.fullName(),
    status: faker.helpers.arrayElement(['active', 'maintenance', 'idle']),
    lastService: faker.date.past(),
  }));
};

export default function ManageFleetScreen() {
  const [vehicles, setVehicles] = useState(() => generateVehicles(15));
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusStyle = (status: Vehicle['status']) => {
    switch (status) {
      case 'active': return { backgroundColor: '#dcfce7', color: '#166534' };
      case 'maintenance': return { backgroundColor: '#fef9c3', color: '#854d0e' };
      case 'idle': return { backgroundColor: '#f3f4f6', color: '#4b5563' };
    }
  };

  const renderVehicleItem = ({ item }: { item: Vehicle }) => (
    <View style={styles.vehicleCard}>
      <View style={styles.iconContainer}>
        <Truck size={24} color="#3b82f6" />
      </View>
      <View style={styles.vehicleInfo}>
        <Text style={styles.plateNumber}>{item.plateNumber}</Text>
        <Text style={styles.vehicleType}>{item.type}</Text>
        <Text style={styles.driverName}>Driver: {item.driver}</Text>
      </View>
      <View style={styles.vehicleActions}>
        <View style={[styles.statusBadge, { backgroundColor: getStatusStyle(item.status).backgroundColor }]}>
          <Text style={[styles.statusText, { color: getStatusStyle(item.status).color }]}>{item.status}</Text>
        </View>
        <TouchableOpacity>
          <MoreVertical size={20} color="#6b7280" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScreenHeader title="Manajemen Armada" subtitle="Kelola semua kendaraan terdaftar" />
      
      <View style={styles.controlsContainer}>
        <View style={styles.searchBox}>
          <Search size={20} color="#6b7280" />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari nopol atau driver..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity style={styles.controlButton}>
          <Filter size={20} color="#3b82f6" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton}>
          <Plus size={20} color="#3b82f6" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={vehicles.filter(v => v.plateNumber.toLowerCase().includes(searchQuery.toLowerCase()))}
        renderItem={renderVehicleItem}
        keyExtractor={item => item.id}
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
  controlsContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    marginLeft: 8,
    color: '#1f2937',
  },
  controlButton: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  vehicleCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    gap: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  vehicleInfo: {
    flex: 1,
  },
  plateNumber: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#1f2937',
  },
  vehicleType: {
    fontSize: 14,
    color: '#6b7280',
    marginVertical: 2,
  },
  driverName: {
    fontSize: 12,
    color: '#4b5563',
  },
  vehicleActions: {
    alignItems: 'flex-end',
    gap: 16,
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
});
