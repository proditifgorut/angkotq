import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { 
  MapPin, 
  Users, 
  Truck, 
  AlertTriangle, 
  Clock,
  BarChart3,
  Settings,
  Bell,
  Search
} from 'lucide-react-native';
import { faker } from '@faker-js/faker';

interface Vehicle {
  id: string;
  driver: string;
  vehicleNumber: string;
  route: string;
  status: 'active' | 'idle' | 'off-route' | 'maintenance';
  speed: number;
  location: string;
  passengers: number;
}

export default function OperatorDashboard() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'active' | 'issues'>('all');

  const vehicles: Vehicle[] = Array.from({ length: 12 }, (_, i) => ({
    id: faker.string.uuid(),
    driver: faker.person.fullName(),
    vehicleNumber: `B ${faker.number.int({ min: 1000, max: 9999 })} ${faker.helpers.arrayElement(['ABC', 'DEF', 'GHI'])}`,
    route: `Rute ${faker.number.int({ min: 1, max: 15 }).toString().padStart(2, '0')}`,
    status: faker.helpers.arrayElement(['active', 'idle', 'off-route', 'maintenance']),
    speed: faker.number.int({ min: 0, max: 60 }),
    location: faker.location.streetAddress(),
    passengers: faker.number.int({ min: 0, max: 20 }),
  }));

  const filteredVehicles = vehicles.filter(vehicle => {
    switch (selectedFilter) {
      case 'active':
        return vehicle.status === 'active';
      case 'issues':
        return vehicle.status === 'off-route' || vehicle.status === 'maintenance';
      default:
        return true;
    }
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#10b981';
      case 'idle': return '#f59e0b';
      case 'off-route': return '#ef4444';
      case 'maintenance': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Aktif';
      case 'idle': return 'Standby';
      case 'off-route': return 'Off Route';
      case 'maintenance': return 'Maintenance';
      default: return 'Unknown';
    }
  };

  const renderVehicleCard = ({ item }: { item: Vehicle }) => (
    <View style={styles.vehicleCard}>
      <View style={styles.vehicleHeader}>
        <View style={styles.vehicleInfo}>
          <Text style={styles.vehicleNumber}>{item.vehicleNumber}</Text>
          <Text style={styles.driverName}>{item.driver}</Text>
          <Text style={styles.routeText}>{item.route}</Text>
        </View>
        <View style={[styles.statusIndicator, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
        </View>
      </View>
      
      <View style={styles.vehicleMetrics}>
        <View style={styles.metricItem}>
          <MapPin size={16} color="#6b7280" />
          <Text style={styles.metricText}>{item.speed} km/h</Text>
        </View>
        <View style={styles.metricItem}>
          <Users size={16} color="#6b7280" />
          <Text style={styles.metricText}>{item.passengers} penumpang</Text>
        </View>
      </View>
      
      <Text style={styles.locationText}>{item.location}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#1e40af', '#3b82f6']} style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Dashboard Operator</Text>
            <Text style={styles.operatorName}>PT. Angkutan Jaya</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerButton}>
              <Bell size={24} color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerButton}>
              <Settings size={24} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content}>
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Truck size={24} color="#3b82f6" />
            <Text style={styles.statNumber}>24</Text>
            <Text style={styles.statLabel}>Total Armada</Text>
          </View>
          <View style={styles.statCard}>
            <MapPin size={24} color="#10b981" />
            <Text style={styles.statNumber}>18</Text>
            <Text style={styles.statLabel}>Aktif</Text>
          </View>
          <View style={styles.statCard}>
            <Clock size={24} color="#f59e0b" />
            <Text style={styles.statNumber}>4</Text>
            <Text style={styles.statLabel}>Standby</Text>
          </View>
          <View style={styles.statCard}>
            <AlertTriangle size={24} color="#ef4444" />
            <Text style={styles.statNumber}>2</Text>
            <Text style={styles.statLabel}>Issues</Text>
          </View>
        </View>

        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Aksi Cepat</Text>
          <View style={styles.actionGrid}>
            <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/admin/reports')}>
              <BarChart3 size={32} color="#3b82f6" />
              <Text style={styles.actionButtonText}>Laporan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/operator/live-map')}>
              <MapPin size={32} color="#3b82f6" />
              <Text style={styles.actionButtonText}>Peta Live</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/operator/manage-drivers')}>
              <Users size={32} color="#3b82f6" />
              <Text style={styles.actionButtonText}>Kelola Driver</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Settings size={32} color="#3b82f6" />
              <Text style={styles.actionButtonText}>Pengaturan</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.filterContainer}>
          <Text style={styles.sectionTitle}>Monitor Kendaraan</Text>
          <View style={styles.filterButtons}>
            {[
              { key: 'all', label: 'Semua' },
              { key: 'active', label: 'Aktif' },
              { key: 'issues', label: 'Issues' }
            ].map((filter) => (
              <TouchableOpacity
                key={filter.key}
                style={[
                  styles.filterButton,
                  selectedFilter === filter.key && styles.activeFilterButton
                ]}
                onPress={() => setSelectedFilter(filter.key as any)}
              >
                <Text style={[
                  styles.filterButtonText,
                  selectedFilter === filter.key && styles.activeFilterButtonText
                ]}>
                  {filter.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <FlatList
          data={filteredVehicles}
          renderItem={renderVehicleCard}
          keyExtractor={(item) => item.id}
          numColumns={1}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.vehicleList}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 24,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  operatorName: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#ffffff',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 8,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statNumber: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: '#1f2937',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
    textAlign: 'center',
  },
  filterContainer: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter_600SemiBold',
    color: '#1f2937',
    marginBottom: 16,
  },
  filterButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  activeFilterButton: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  filterButtonText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#6b7280',
  },
  activeFilterButtonText: {
    color: '#ffffff',
  },
  vehicleList: {
    gap: 12,
    paddingBottom: 32,
  },
  vehicleCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  vehicleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  vehicleInfo: {
    flex: 1,
  },
  vehicleNumber: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#1f2937',
    marginBottom: 2,
  },
  driverName: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
    marginBottom: 2,
  },
  routeText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#3b82f6',
  },
  statusIndicator: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    color: '#ffffff',
  },
  vehicleMetrics: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 8,
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metricText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  locationText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#9ca3af',
  },
  quickActions: {
    marginBottom: 24,
  },
  actionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 12,
  },
  actionButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  actionButtonText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#374151',
    marginTop: 8,
    textAlign: 'center',
  },
});
