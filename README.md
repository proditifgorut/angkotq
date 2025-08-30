# ANGKUTQ - Transportation Tracking & Management System

## 🎯 Overview
ANGKUTQ (Angkutan Cepat & Berkualitas) is a comprehensive mobile-first transportation management system designed for monitoring and optimizing passenger transport operations including angkot, elf, shuttle, and mikrolet services.

## ✨ Key Features

### 🚗 **Driver Dashboard**
- Real-time GPS tracking with route adherence monitoring
- Trip status management (Start/Stop/Break)
- Emergency alert system
- Route visualization with stop indicators
- Performance metrics and violation alerts
- Direct communication with operators

### 👨‍💼 **Operator Dashboard**  
- Live fleet monitoring with real-time vehicle positions
- Vehicle status indicators (Active/Idle/Off-route/Maintenance)
- Driver performance tracking
- Route violation alerts and notifications
- Fleet analytics and reporting
- Communication tools for driver management

### ⚙️ **Admin Dashboard**
- System-wide analytics and performance metrics
- User management (Drivers, Operators, Passengers)
- Fleet and route management
- Violation tracking and audit trails
- System settings and security controls
- Comprehensive reporting tools

### 📱 **Passenger App**
- Real-time vehicle tracking and arrival predictions
- Route information and schedule lookup
- Nearby transport finder
- Trip history and feedback system
- Multiple transport options comparison

## 🏗️ **Technical Architecture**

### **Frontend**
- **React Native** with Expo for cross-platform mobile development
- **TypeScript** for type safety and better development experience
- **Lucide React Native** for consistent iconography
- **Linear Gradients** for beautiful UI design
- **Responsive Design** supporting mobile, tablet, and desktop

### **Backend (Supabase)**
- **PostgreSQL** with PostGIS extension for geospatial data
- **Authentication** for secure user management
- **Realtime** for live data synchronization
- **Storage** for user-uploaded files (SIM, STNK)

## 🚀 **Getting Started**

### **Prerequisites**
- Node.js 16+ and Yarn package manager
- Expo CLI for React Native development

### **Installation**

1. **Install dependencies:**
```bash
yarn install
```

2. **Set up Environment Variables:**
   - Create a `.env` file in the root directory.
   - Add your Supabase URL and Anon Key:
     ```
     EXPO_PUBLIC_SUPABASE_URL="YOUR_SUPABASE_URL"
     EXPO_PUBLIC_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
     ```

3. **Start development server:**
```bash
yarn run dev
```

4. **Access the application:**
- **Web**: Open in browser (typically http://localhost:8081)
- **Mobile**: Use Expo Go app to scan QR code
- **Simulator**: Press 'i' for iOS or 'a' for Android

## 👥 **User Roles & Access**

### **Driver**
- Route tracking and compliance
- Trip management and reporting
- Emergency communication
- Performance monitoring

### **Operator**
- Fleet monitoring and dispatch
- Driver coordination
- Route optimization
- Incident management

### **Admin**
- System configuration
- User and fleet management
- Analytics and reporting
- Security and audit controls

### **Passenger**
- Real-time vehicle location
- Route and schedule information
- Trip planning and history

## 🔐 **Security Features**
- Role-based access control (RBAC) via Supabase
- Encrypted data transmission (HTTPS)
- Audit logging for all operations
- Secure session management and authentication

---

**ANGKUTQ** - Making public transportation more organized, safe, monitored, and route-compliant. 🚌📍
