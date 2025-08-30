import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { 
  Users, 
  Truck, 
  MapPin, 
  BarChart3, 
  Settings, 
  Shield,
  TrendingUp,
  AlertTriangle,
  FileText
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function AdminDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'week' | 'month'>('today');

  const stats = {
    totalVehicles: 156,
    activeDrivers: 142,
    totalOperators: 8,
    totalRoutes: 25,
    activeTrips: 89,
    completedTrips: 1247,
    violations: 12,
    efficiency: 94.2
  };

  const managementActions = [
    { title: 'Kelola Pengguna', icon: Users, color: '#3b82f6', route: '/admin/manage-users' },
    { title: 'Kelola Armada', icon: Truck, color: '#10b981', route: '/admin/manage-fleet' },
    { title: 'Kelola Rute', icon: MapPin, color: '#f59e0b', route: '/admin/manage-routes' },
    { title: 'Laporan', icon: FileText, color: '#8b5cf6', route: '/admin/reports' },
    { title: 'Analytics', icon: BarChart3, color: '#06b6d4', route: '/admin/analytics' },
    { title: 'Keamanan', icon: Shield, color: '#ef4444', route: '/admin/security' },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#1e40af', '#3b82f6']} style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Admin Dashboard</Text>
            <Text style={styles.systemName}>ANGKUTQ Control Center</Text>
          </View>
          <TouchableOpacity style={styles.settingsButton}>
            <Settings size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content}>
        <View style={styles.periodSelector}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <View style={styles.periodButtons}>
            {[
              { key: 'today', label: 'Hari Ini' },
              { key: 'week', label: 'Minggu Ini' },
              { key: 'month', label: 'Bulan Ini' }
            ].map((period) => (
              <TouchableOpacity
                key={period.key}
                style={[
                  styles.periodButton,
                  selectedPeriod === period.key && styles.activePeriodButton
                ]}
                onPress={() => setSelectedPeriod(period.key as any)}
              >
                <Text style={[
                  styles.periodButtonText,
                  selectedPeriod === period.key && styles.activePeriodButtonText
                ]}>
                  {period.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Truck size={24} color="#3b82f6" />
              <TrendingUp size={16} color="#10b981" />
            </View>
            <Text style={styles.statNumber}>{stats.totalVehicles}</Text>
            <Text style={styles.statLabel}>Total Armada</Text>
            <Text style={styles.statChange}>+5 bulan ini</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Users size={24} color="#10b981" />
              <TrendingUp size={16} color="#10b981" />
            </View>
            <Text style={styles.statNumber}>{stats.activeDrivers}</Text>
            <Text style={styles.statLabel}>Driver Aktif</Text>
            <Text style={styles.statChange}>+12 bulan ini</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <MapPin size={24} color="#f59e0b" />
              <TrendingUp size={16} color="#10b981" />
            </View>
            <Text style={styles.statNumber}>{stats.activeTrips}</Text>
            <Text style={styles.statLabel}>Trip Aktif</Text>
            <Text style={styles.statChange}>Real-time</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <AlertTriangle size={24} color="#ef4444" />
              <TrendingUp size={16} color="#ef4444" />
            </View>
            <Text style={styles.statNumber}>{stats.violations}</Text>
            <Text style={styles.statLabel}>Pelanggaran</Text>
            <Text style={styles.statChange}>-3 vs minggu lalu</Text>
          </View>
        </View>

        <View style={styles.actionsCard}>
          <Text style={styles.cardTitle}>Manajemen Sistem</Text>
          <View style={styles.actionGrid}>
            {managementActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <TouchableOpacity 
                  key={index} 
                  style={styles.actionButton}
                  onPress={() => router.push(action.route)}
                >
                  <Icon size={32} color={action.color} />
                  <Text style={styles.actionButtonText}>{action.title}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.recentActivity}>
          <Text style={styles.cardTitle}>Aktivitas Terbaru</Text>
          <View style={styles.activityList}>
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Users size={16} color="#3b82f6" />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Driver baru terdaftar</Text>
                <Text style={styles.activityTime}>5 menit yang lalu</Text>
              </View>
            </View>
            
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <AlertTriangle size={16} color="#ef4444" />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Pelanggaran rute dilaporkan</Text>
                <Text style={styles.activityTime}>15 menit yang lalu</Text>
              </View>
            </View>
            
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Truck size={16} color="#10b981" />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Kendaraan baru ditambahkan</Text>
                <Text style={styles.activityTime}>1 jam yang lalu</Text>
              </View>
            </View>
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
  systemName: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#ffffff',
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
  periodSelector: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter_600SemiBold',
    color: '#1f2937',
    marginBottom: 16,
  },
  periodButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  periodButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  activePeriodButton: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  periodButtonText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#6b7280',
  },
  activePeriodButtonText: {
    color: '#ffffff',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    width: (width - 44) / 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statNumber: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#6b7280',
    marginBottom: 4,
  },
  statChange: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    color: '#10b981',
  },
  actionsCard: {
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
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
  },
  actionButton: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    width: (width - 80) / 3,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    minHeight: 100,
  },
  actionButtonText: {
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
    color: '#374151',
    marginTop: 8,
    textAlign: 'center',
  },
  recentActivity: {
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
  activityList: {
    gap: 16,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#1f2937',
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#6b7280',
  },
});
