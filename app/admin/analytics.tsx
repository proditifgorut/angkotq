import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { TrendingUp, Clock, Users, Truck, AlertTriangle, BarChart2 } from 'lucide-react-native';
import { faker } from '@faker-js/faker';
import ScreenHeader from '../components/ScreenHeader';

const StatCard = ({ icon, title, value, change }: { icon: React.ReactNode, title: string, value: string, change: string }) => (
  <View style={styles.statCard}>
    {icon}
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statTitle}>{title}</Text>
    <Text style={styles.statChange}>{change}</Text>
  </View>
);

const ChartPlaceholder = ({ title }: { title: string }) => (
  <View style={styles.chartContainer}>
    <Text style={styles.chartTitle}>{title}</Text>
    <BarChart2 size={48} color="#9ca3af" />
  </View>
);

export default function AnalyticsScreen() {
  return (
    <View style={styles.container}>
      <ScreenHeader title="Analytics Dashboard" subtitle="Data performa real-time" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.statsRow}>
          <StatCard icon={<TrendingUp size={24} color="#10b981" />} title="Efisiensi Rute" value="94.2%" change="+1.2% vs kemarin" />
          <StatCard icon={<Clock size={24} color="#3b82f6" />} title="Waktu Trip Rata-rata" value="42 min" change="-3 min vs kemarin" />
          <StatCard icon={<Users size={24} color="#f59e0b" />} title="Driver Aktif Hari Ini" value="138" change="+5 vs kemarin" />
          <StatCard icon={<AlertTriangle size={24} color="#ef4444" />} title="Pelanggaran Hari Ini" value="7" change="-2 vs kemarin" />
        </View>

        <View style={styles.mainChartContainer}>
          <ChartPlaceholder title="Aktivitas Perjalanan (7 Hari Terakhir)" />
        </View>

        <View style={styles.bottomGrid}>
          <View style={styles.heatmapContainer}>
            <Text style={styles.chartTitle}>Heatmap Area Ramai</Text>
            <View style={styles.mapPlaceholder}><Text>Peta Heatmap</Text></View>
          </View>
          <View style={styles.topDriversContainer}>
            <Text style={styles.chartTitle}>Driver Performa Terbaik</Text>
            <View style={styles.driverList}>
              {Array.from({length: 5}).map((_, i) => (
                <View key={i} style={styles.driverItem}>
                  <Text>{i+1}. {faker.person.fullName()}</Text>
                  <Text style={{color: '#10b981'}}>98%</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  content: { padding: 24 },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  statValue: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    color: '#1f2937',
    marginVertical: 8,
  },
  statTitle: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#6b7280',
    textAlign: 'center'
  },
  statChange: {
    fontSize: 11,
    color: '#10b981',
    marginTop: 4,
  },
  mainChartContainer: {
    height: 300,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  chartContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  chartTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#374151',
    marginBottom: 16,
  },
  bottomGrid: {
    flexDirection: 'row',
    gap: 24,
  },
  heatmapContainer: {
    flex: 1.5,
    height: 250,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topDriversContainer: {
    flex: 1,
    height: 250,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  driverList: {
    gap: 12,
  },
  driverItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontSize: 14,
  }
});
