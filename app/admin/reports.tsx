import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { Download, Calendar, BarChart2, PieChart, TrendingUp } from 'lucide-react-native';
import ScreenHeader from '../components/ScreenHeader';

const ChartPlaceholder = ({ title, height = 200 }: { title: string, height?: number }) => (
  <View style={[styles.chartContainer, { height }]}>
    <Text style={styles.chartTitle}>{title}</Text>
    <BarChart2 size={48} color="#9ca3af" />
  </View>
);

export default function ReportsScreen() {
  return (
    <View style={styles.container}>
      <ScreenHeader title="Laporan & Analitik" subtitle="Analisis performa sistem" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.sectionTitle}>Laporan Operasional</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.dateButton}>
              <Calendar size={16} color="#374151" />
              <Text style={styles.dateButtonText}>Bulan Ini</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.downloadButton}>
              <Download size={16} color="#ffffff" />
              <Text style={styles.downloadButtonText}>Unduh</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.grid}>
          <ChartPlaceholder title="Total Perjalanan per Rute" />
          <ChartPlaceholder title="Tingkat Kepatuhan Rute (%)" />
          <ChartPlaceholder title="Jumlah Pelanggaran per Tipe" />
          <ChartPlaceholder title="Waktu Idle Rata-rata (menit)" />
        </View>

        <Text style={styles.sectionTitle}>Laporan Keuangan</Text>
        <View style={styles.grid}>
          <ChartPlaceholder title="Pendapatan per Rute" />
          <ChartPlaceholder title="Biaya Operasional" />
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
  content: {
    padding: 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: 'Inter_600SemiBold',
    color: '#1f2937',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    gap: 8,
  },
  dateButtonText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#374151',
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3b82f6',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    gap: 8,
  },
  downloadButtonText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#ffffff',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  chartContainer: {
    width: '48.5%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#374151',
    marginBottom: 16,
    textAlign: 'center',
  },
});
