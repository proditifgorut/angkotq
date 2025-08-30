import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { 
  MapPin, 
  Navigation, 
  Clock, 
  Play, 
  Square, 
  AlertTriangle,
  Settings,
  MessageCircle,
  Battery
} from 'lucide-react-native';

export default function DriverDashboard() {
  const [tripStatus, setTripStatus] = useState<'idle' | 'active' | 'break'>('idle');
  const [currentSpeed, setCurrentSpeed] = useState(0);
  const [onRouteStatus, setOnRouteStatus] = useState(true);
  const [batteryLevel, setBatteryLevel] = useState(85);

  const handleStartTrip = () => {
    setTripStatus('active');
    Alert.alert('Perjalanan Dimulai', 'GPS tracking aktif. Ikuti rute yang telah ditentukan.');
  };

  const handleStopTrip = () => {
    setTripStatus('idle');
    Alert.alert('Perjalanan Selesai', 'Terima kasih telah menjalankan rute dengan baik.');
  };

  const handleEmergency = () => {
    Alert.alert('Emergency Alert', 'Pesan darurat telah dikirim ke operator!');
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#1e40af', '#3b82f6']} style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Selamat Pagi</Text>
            <Text style={styles.driverName}>Budi Santoso</Text>
            <Text style={styles.vehicleInfo}>B 1234 ABC • Rute 05</Text>
          </View>
          <TouchableOpacity 
            style={styles.settingsButton}
            onPress={() => Alert.alert('Settings', 'Pengaturan akan segera hadir')}
          >
            <Settings size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content}>
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <Text style={styles.statusTitle}>Status Perjalanan</Text>
            <View style={[
              styles.statusBadge,
              { backgroundColor: tripStatus === 'active' ? '#10b981' : '#6b7280' }
            ]}>
              <Text style={styles.statusBadgeText}>
                {tripStatus === 'active' ? 'AKTIF' : 'STANDBY'}
              </Text>
            </View>
          </View>

          <View style={styles.statusMetrics}>
            <View style={styles.metric}>
              <MapPin size={20} color="#3b82f6" />
              <Text style={styles.metricLabel}>Lokasi</Text>
              <Text style={styles.metricValue}>Terminal Purabaya</Text>
            </View>
            <View style={styles.metric}>
              <Navigation size={20} color="#3b82f6" />
              <Text style={styles.metricLabel}>Kecepatan</Text>
              <Text style={styles.metricValue}>{currentSpeed} km/h</Text>
            </View>
            <View style={styles.metric}>
              <Clock size={20} color="#3b82f6" />
              <Text style={styles.metricLabel}>Durasi</Text>
              <Text style={styles.metricValue}>1j 30m</Text>
            </View>
          </View>
        </View>

        <View style={styles.routeCard}>
          <Text style={styles.cardTitle}>Rute Hari Ini</Text>
          <View style={styles.routeInfo}>
            <View style={styles.routePoint}>
              <View style={[styles.routeDot, { backgroundColor: '#10b981' }]} />
              <Text style={styles.routeLabel}>Terminal Purabaya</Text>
            </View>
            <View style={styles.routeLine} />
            <View style={styles.routePoint}>
              <View style={[styles.routeDot, { backgroundColor: '#f59e0b' }]} />
              <Text style={styles.routeLabel}>Pasar Besar</Text>
            </View>
            <View style={styles.routeLine} />
            <View style={styles.routePoint}>
              <View style={[styles.routeDot, { backgroundColor: '#f59e0b' }]} />
              <Text style={styles.routeLabel}>Stasiun Gubeng</Text>
            </View>
            <View style={styles.routeLine} />
            <View style={styles.routePoint}>
              <View style={[styles.routeDot, { backgroundColor: '#6b7280' }]} />
              <Text style={styles.routeLabel}>Terminal Bungurasih</Text>
            </View>
          </View>
        </View>

        <View style={styles.alertsCard}>
          <Text style={styles.cardTitle}>Peringatan</Text>
          {!onRouteStatus && (
            <View style={styles.alert}>
              <AlertTriangle size={20} color="#ef4444" />
              <Text style={styles.alertText}>Anda keluar dari rute yang ditentukan</Text>
            </View>
          )}
          <View style={styles.alert}>
            <Battery size={20} color="#f59e0b" />
            <Text style={styles.alertText}>Baterai {batteryLevel}% - Mohon isi daya</Text>
          </View>
        </View>

        <View style={styles.actionsCard}>
          <Text style={styles.cardTitle}>Aksi Cepat</Text>
          <View style={styles.actionButtons}>
            {tripStatus === 'idle' ? (
              <TouchableOpacity style={styles.startButton} onPress={handleStartTrip}>
                <Play size={24} color="#ffffff" />
                <Text style={styles.actionButtonText}>Mulai Perjalanan</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.stopButton} onPress={handleStopTrip}>
                <Square size={24} color="#ffffff" />
                <Text style={styles.actionButtonText}>Selesai Perjalanan</Text>
              </TouchableOpacity>
            )}
            
            <TouchableOpacity style={styles.emergencyButton} onPress={handleEmergency}>
              <AlertTriangle size={24} color="#ffffff" />
              <Text style={styles.actionButtonText}>Darurat</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.chatButton}
              onPress={() => router.push('/driver/chat')}
            >
              <MessageCircle size={24} color="#ffffff" />
              <Text style={styles.actionButtonText}>Chat Operator</Text>
            </TouchableOpacity>
          </View>
        </View>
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
  driverName: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  vehicleInfo: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  settingsButton: {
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
  statusCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  statusTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#1f2937',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusBadgeText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: '#ffffff',
  },
  statusMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metric: {
    alignItems: 'center',
    flex: 1,
  },
  metricLabel: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
    marginTop: 8,
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#1f2937',
  },
  routeCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#1f2937',
    marginBottom: 16,
  },
  routeInfo: {
    paddingLeft: 12,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  routeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 16,
  },
  routeLabel: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#374151',
  },
  routeLine: {
    width: 2,
    height: 20,
    backgroundColor: '#e5e7eb',
    marginLeft: 5,
    marginBottom: 8,
  },
  alertsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  alert: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef3c7',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  alertText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#a16207',
    marginLeft: 12,
    flex: 1,
  },
  actionsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionButtons: {
    gap: 12,
  },
  startButton: {
    backgroundColor: '#10b981',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  stopButton: {
    backgroundColor: '#ef4444',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  emergencyButton: {
    backgroundColor: '#dc2626',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  chatButton: {
    backgroundColor: '#3b82f6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
  },
  actionButtonText: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#ffffff',
    marginLeft: 8,
  },
});
