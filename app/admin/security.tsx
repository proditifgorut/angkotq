import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { Shield, Lock, Bell, History, Eye } from 'lucide-react-native';
import ScreenHeader from '../components/ScreenHeader';

const SettingRow = ({ icon, title, description, value, onValueChange }: any) => (
  <View style={styles.settingRow}>
    <View style={styles.iconContainer}>{icon}</View>
    <View style={styles.textContainer}>
      <Text style={styles.settingTitle}>{title}</Text>
      <Text style={styles.settingDescription}>{description}</Text>
    </View>
    <Switch value={value} onValueChange={onValueChange} trackColor={{ false: '#767577', true: '#81b0ff' }} thumbColor={value ? '#3b82f6' : '#f4f3f4'} />
  </View>
);

const AuditLogItem = ({ action, user, time }: { action: string, user: string, time: string }) => (
  <View style={styles.logItem}>
    <View style={styles.logIcon}><History size={16} color="#6b7280" /></View>
    <View style={styles.logTextContainer}>
      <Text style={styles.logAction}>{action}</Text>
      <Text style={styles.logMeta}>by {user} • {time}</Text>
    </View>
  </View>
);

export default function SecurityScreen() {
  const [settings, setSettings] = useState({
    twoFactorAuth: true,
    strongPasswordPolicy: true,
    loginAlerts: true,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Keamanan" subtitle="Atur kebijakan keamanan sistem" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Kebijakan Keamanan</Text>
          <SettingRow 
            icon={<Lock size={20} color="#3b82f6" />}
            title="Autentikasi Dua Faktor (2FA)"
            description="Wajibkan 2FA untuk semua akun admin dan operator"
            value={settings.twoFactorAuth}
            onValueChange={() => toggleSetting('twoFactorAuth')}
          />
          <SettingRow 
            icon={<Shield size={20} color="#10b981" />}
            title="Kebijakan Password Kuat"
            description="Wajibkan password minimal 8 karakter dengan kombinasi"
            value={settings.strongPasswordPolicy}
            onValueChange={() => toggleSetting('strongPasswordPolicy')}
          />
          <SettingRow 
            icon={<Bell size={20} color="#f59e0b" />}
            title="Notifikasi Login"
            description="Kirim notifikasi email saat ada login dari perangkat baru"
            value={settings.loginAlerts}
            onValueChange={() => toggleSetting('loginAlerts')}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Log Audit</Text>
            <TouchableOpacity style={styles.viewAllButton}>
              <Text style={styles.viewAllText}>Lihat Semua</Text>
            </TouchableOpacity>
          </View>
          <AuditLogItem action="Login berhasil" user="admin@angkutq.com" time="5 menit lalu" />
          <AuditLogItem action="Mengubah rute R-05" user="operator1@angkutq.com" time="1 jam lalu" />
          <AuditLogItem action="Menambahkan kendaraan B 5555 XYZ" user="admin@angkutq.com" time="3 jam lalu" />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  content: { padding: 24, gap: 32 },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  sectionHeader: {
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
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontFamily: 'Inter_500Medium',
    color: '#374151',
  },
  settingDescription: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  viewAllButton: {},
  viewAllText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#3b82f6',
  },
  logItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  logIcon: {
    marginRight: 12,
  },
  logTextContainer: {},
  logAction: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#374151',
  },
  logMeta: {
    fontSize: 12,
    color: '#6b7280',
  }
});
