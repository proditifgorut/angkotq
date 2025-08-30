import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { MoreVertical } from 'lucide-react-native';
import { UserProfile } from '../types'; // Import from centralized location

interface UserListItemProps {
  user: UserProfile;
}

const getStatusStyle = (status: UserProfile['status']) => {
  switch (status) {
    case 'active': return { backgroundColor: '#dcfce7', color: '#166534' };
    case 'inactive': return { backgroundColor: '#f3f4f6', color: '#4b5563' };
    case 'suspended': return { backgroundColor: '#fee2e2', color: '#991b1b' };
    default: return { backgroundColor: '#f3f4f6', color: '#4b5563' };
  }
};

export default function UserListItem({ user }: UserListItemProps) {
  const statusStyle = getStatusStyle(user.status);

  return (
    <View style={styles.userCard}>
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{user.full_name || 'N/A'}</Text>
        <Text style={styles.userEmail}>{user.email || 'N/A'}</Text>
        <Text style={styles.userRole}>{user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'N/A'}</Text>
      </View>
      <View style={styles.userActions}>
        <View style={[styles.statusBadge, { backgroundColor: statusStyle.backgroundColor }]}>
          <Text style={[styles.statusText, { color: statusStyle.color }]}>{user.status || 'unknown'}</Text>
        </View>
        <TouchableOpacity>
          <MoreVertical size={20} color="#6b7280" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  userCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#1f2937',
  },
  userEmail: {
    fontSize: 14,
    color: '#6b7280',
    marginVertical: 2,
  },
  userRole: {
    fontSize: 12,
    color: '#3b82f6',
    fontFamily: 'Inter_500Medium',
    textTransform: 'capitalize',
  },
  userActions: {
    flexDirection: 'row',
    alignItems: 'center',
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
