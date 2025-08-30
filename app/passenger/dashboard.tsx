import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, FlatList, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  MapPin, 
  Clock, 
  Navigation, 
  Star,
  Search,
  Bell,
  User,
  Route,
  Bus
} from 'lucide-react-native';
import { faker } from '@faker-js/faker';

interface NearbyVehicle {
  id: string;
  vehicleNumber: string;
  route: string;
  estimatedArrival: number; // minutes
  distance: number; // meters
  currentLocation: string;
  passengerCount: number;
  rating: number;
}

export default function PassengerDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState<'nearby' | 'routes' | 'history'>('nearby');

  // Generate mock nearby vehicles
  const nearbyVehicles: NearbyVehicle[] = Array.from({ length: 8 }, (_, i) => ({
    id: faker.string.uuid(),
    vehicleNumber: `B ${faker.number.int({ min: 1000, max: 9999 })} ${faker.helpers.arrayElement(['ABC', 'DEF', 'GHI'])}`,
    route: `Rute ${faker.number.int({ min: 1, max: 15 }).toString().padStart(2, '0')}`,
    estimatedArrival: faker.number.int({ min: 2, max: 15 }),
    distance: faker.number.int({ min: 50, max: 500 }),
    currentLocation: faker.location.streetAddress(),
    passengerCount: faker.number.int({ min: 2, max: 18 }),
    rating: Number(faker.number.float({ min: 3.5, max: 5.0 }).toFixed(1)),
  }));

  const renderVehicleCard = ({ item }: { item: NearbyVehicle }) => (
    <View style={styles.vehicleCard}>
      <View style={styles.vehicleHeader}>
        <View style={styles.vehicleInfo}>
          <Text style={styles.vehicleNumber}>{item.vehicleNumber}</Text>
          <Text style={styles.routeText}>{item.route}</Text>
          <Text style={styles.locationText}>{item.currentLocation}</Text>
        </View>
        <View style={styles.estimationContainer}>
          <Text style={styles.estimationTime}>{item.estimatedArrival} min</Text>
          <Text style={styles.estimationLabel}>Perkiraan tiba</Text>
        </View>
      </View>
      
      <View style={styles.vehicleMetrics}>
        <View style={styles.metricItem}>
          <Navigation size={16} color="#6b7280" />
          <Text style={styles.metricText}>{item.distance}m</Text>
        </View>
        <View style={styles.metricItem}>
          <Bus size={16} color="#6b7280" />
          <Text style={styles.metricText}>{item.passengerCount}/20</Text>
        </View>
        <View style={styles.metricItem}>
          <Star size={16} color="#fbbf24" />
          <Text style={styles.metricText}>{item.rating}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.trackButton}>
        <Text style={styles.trackButtonText}>Lacak Kendaraan</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#1e40af', '#3b82f6']} style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Selamat datang</Text>
            <Text style={styles.userName}>Penumpang</Text>
            <Text style={styles.location}>📍 Surabaya, Jawa Timur</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerButton}>
              <Bell size={24} color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerButton}>
              <User size={24} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Search size={20} color="#6b7280" />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari rute atau tujuan..."
            placeholderTextColor="#6b7280"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <View style={styles.tabContainer}>
        {[
          { key: 'nearby', label: 'Terdekat', icon: MapPin },
          { key: 'routes', label: 'Rute', icon: Route },
          { key: 'history', label: 'Riwayat', icon: Clock }
        ].map((tab) => {
          const IconComponent = tab.icon;
          return (
            <TouchableOpacity
              key={tab.key}
              style={[
                styles.tabButton,
                selectedTab === tab.key && styles.activeTabButton
              ]}
              onPress={() => setSelectedTab(tab.key as any)}
            >
              <IconComponent 
                size={20} 
                color={selectedTab === tab.key ? '#3b82f6' : '#6b7280'} 
              />
              <Text style={[
                styles.tabButtonText,
                selectedTab === tab.key && styles.activeTabButtonText
              ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView style={styles.content}>
        {selectedTab === 'nearby' && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Angkutan Terdekat</Text>
              <Text style={styles.sectionSubtitle}>
                {nearbyVehicles.length} kendaraan dalam radius 1km
              </Text>
            </View>

            <FlatList
              data={nearbyVehicles}
              renderItem={renderVehicleCard}
              keyExtractor={(item) => item.id}
              numColumns={1}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.vehicleList}
            />
          </>
        )}

        {selectedTab === 'routes' && (
          <View style={styles.routesContainer}>
            <Text style={styles.sectionTitle}>Rute Populer</Text>
            {Array.from({ length: 6 }, (_, i) => (
              <View key={i} style={styles.routeCard}>
                <View style={styles.routeHeader}>
                  <Text style={styles.routeName}>Rute {(i + 1).toString().padStart(2, '0')}</Text>
                  <Text style={styles.routeStatus}>Aktif</Text>
                </View>
                <Text style={styles.routeDescription}>
                  Terminal Purabaya - Stasiun Gubeng - Terminal Bungurasih
                </Text>
                <View style={styles.routeMetrics}>
                  <Text style={styles.routeMetric}>⏱️ 45 min</Text>
                  <Text style={styles.routeMetric}>🚌 12 unit aktif</Text>
                  <Text style={styles.routeMetric}>💰 Rp 5.000</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {selectedTab === 'history' && (
          <View style={styles.historyContainer}>
            <Text style={styles.sectionTitle}>Riwayat Perjalanan</Text>
            {Array.from({ length: 5 }, (_, i) => (
              <View key={i} style={styles.historyCard}>
                <View style={styles.historyHeader}>
                  <Text style={styles.historyDate}>
                    {new Date(Date.now() - i * 24 * 60 * 60 * 1000).toLocaleDateString('id-ID')}
                  </Text>
                  <Text style={styles.historyStatus}>Selesai</Text>
                </View>
                <Text style={styles.historyRoute}>
                  Pasar Besar → Stasiun Gubeng
                </Text>
                <Text style={styles.historyVehicle}>
                  B 1234 ABC • Rute 05
                </Text>
                <Text style={styles.historyTime}>08:30 - 09:15</Text>
              </View>
            ))}
          </View>
        )}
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
  userName: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(255, 255, 255, 0.9)',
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
  searchContainer: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: '#1f2937',
    marginLeft: 12,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 16,
    gap: 8,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
  },
  activeTabButton: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#3b82f6',
  },
  tabButtonText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#6b7280',
    marginLeft: 6,
  },
  activeTabButtonText: {
    color: '#3b82f6',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter_600SemiBold',
    color: '#1f2937',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  vehicleList: {
    gap: 12,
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
  routeText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#3b82f6',
    marginBottom: 4,
  },
  locationText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
  estimationContainer: {
    alignItems: 'center',
  },
  estimationTime: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    color: '#10b981',
  },
  estimationLabel: {
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
    textAlign: 'center',
  },
  vehicleMetrics: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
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
  trackButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 10,
    borderRadius: 8,
  },
  trackButtonText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#ffffff',
    textAlign: 'center',
  },
  routesContainer: {
    paddingBottom: 32,
  },
  routeCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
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
  routeStatus: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#10b981',
    backgroundColor: '#f0fdf4',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  routeDescription: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
    marginBottom: 12,
  },
  routeMetrics: {
    flexDirection: 'row',
    gap: 16,
  },
  routeMetric: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#374151',
  },
  historyContainer: {
    paddingBottom: 32,
  },
  historyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  historyDate: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#1f2937',
  },
  historyStatus: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#10b981',
    backgroundColor: '#f0fdf4',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  historyRoute: {
    fontSize: 16,
    fontFamily: 'Inter_500Medium',
    color: '#374151',
    marginBottom: 4,
  },
  historyVehicle: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
    marginBottom: 4,
  },
  historyTime: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
});
