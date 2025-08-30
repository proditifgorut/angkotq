import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { faker } from '@faker-js/faker';
import { Search, Filter, Phone, MessageCircle } from 'lucide-react-native';
import ScreenHeader from '../components/ScreenHeader';

interface Driver {
  id: string;
  name: string;
  vehiclePlate: string;
  route: string;
  status: 'on-trip' | 'idle' | 'break';
  phone: string;
}

const generateDrivers = (count: number): Driver[] => {
  return Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    vehiclePlate: `B ${faker.number.int({ min: 1000, max: 9999 })} XYZ`,
    route: `Rute ${faker.number.int({ min: 1, max: 15 })}`,
    status: faker.helpers.arrayElement(['on-trip', 'idle', 'break']),
    phone: faker.phone.number(),
  }));
};

export default function ManageDriversScreen() {
  const [drivers, setDrivers] = useState(() => generateDrivers(18));
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusStyle = (status: Driver['status']) => {
    switch (status) {
      case 'on-trip': return { backgroundColor: '#dcfce7', color: '#166534' };
      case 'idle': return { backgroundColor: '#f3f4f6', color: '#4b5563' };
      case 'break': return { backgroundColor: '#fef9c3', color: '#854d0e' };
    }
  };

  const renderDriverItem = ({ item }: { item: Driver }) => (
    <View style={styles.driverCard}>
      <View style={styles.driverInfo}>
        <Text style={styles.driverName}>{item.name}</Text>
        <Text style={styles.driverMeta}>{item.vehiclePlate} • {item.route}</Text>
      </View>
      <View style={styles.driverActions}>
        <View style={[styles.statusBadge, { backgroundColor: getStatusStyle(item.status).backgroundColor }]}>
          <Text style={[styles.statusText, { color: getStatusStyle(item.status).color }]}>{item.status}</Text>
        </View>
        <TouchableOpacity style={styles.actionButton}><Phone size={18} color="#3b82f6" /></TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}><MessageCircle size={18} color="#3b82f6" /></TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScreenHeader title="Manajemen Pengemudi" subtitle="Monitor dan hubungi pengemudi" />
      
      <View style={styles.controlsContainer}>
        <View style={styles.searchBox}>
          <Search size={20} color="#6b7280" />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari pengemudi..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={20} color="#3b82f6" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={drivers.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()))}
        renderItem={renderDriverItem}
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
  filterButton: {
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
  driverCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#1f2937',
  },
  driverMeta: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  driverActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
  actionButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eff6ff',
    borderRadius: 18,
  }
});
