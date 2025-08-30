// Centralized type definitions for the application

export interface UserProfile {
  id: string;
  full_name: string | null;
  email: string | null;
  role: 'driver' | 'operator' | 'admin' | 'passenger';
  status: 'active' | 'inactive' | 'suspended';
  last_login: string | null;
}
