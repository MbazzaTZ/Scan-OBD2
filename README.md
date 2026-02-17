# 🚗 OBD2 Scanner - Professional Vehicle Diagnostic App

A modern, fast, and futuristic OBD2 vehicle diagnostic mobile application with Bluetooth and WiFi connectivity. Similar to Torque Pro and Car Scanner, but designed for simplicity and professional use.

## ✨ Key Features

### 🔌 Connection Features
- ✅ Bluetooth connection to ELM327 OBD2 adapters
- ✅ WiFi OBD2 adapter support
- ✅ Auto-scan nearby devices
- ✅ One-tap connect button
- ✅ Auto-reconnect when car starts
- ✅ Real-time connection status indicator
- ✅ Support for most vehicle brands (Toyota, Nissan, BMW, Mercedes, Honda, Ford, etc.)

### 📊 Live Dashboard
- ✅ Real-time speed display (digital + gauge)
- ✅ Animated RPM meter
- ✅ Engine temperature monitoring
- ✅ Fuel level tracking
- ✅ Battery voltage display
- ✅ Engine load percentage
- ✅ Throttle position
- ✅ Intake air temperature
- ✅ Trip distance counter
- ✅ Dark theme with neon blue/green colors
- ✅ Tesla-like futuristic UI
- ✅ Smooth animations

### 🛠️ Diagnostic Features
- ✅ Read fault codes (DTC - Diagnostic Trouble Codes)
- ✅ View engine error codes with descriptions
- ✅ Severity levels (Critical/Warning/Normal)
- ✅ Clear engine light and reset DTC codes
- ✅ Vehicle health status monitoring
- ✅ Engine, battery, and sensor status
- ✅ Overall car condition percentage

### 📑 Report System
- ✅ Generate comprehensive scan reports
- ✅ Vehicle name and date/time logging
- ✅ Fault code documentation
- ✅ Health status tracking
- ✅ Export to PDF
- ✅ Share via WhatsApp/Email

### ⛽ Performance Monitor
- ✅ 0-100 km/h acceleration timer
- ✅ Fuel consumption tracking
- ✅ Driving score calculation
- ✅ Trip history logging
- ✅ Maximum speed recording

### 🚘 Multi-Car Support
- ✅ Add multiple vehicles (Toyota, BMW, etc.)
- ✅ Individual car history tracking
- ✅ Easy car switching
- ✅ Vehicle-specific settings

### 🤖 Smart Features
- ✅ Smart assistant with warnings
- ✅ Engine overheating alerts
- ✅ Maintenance reminders
- ✅ Oil change notifications
- ✅ Battery low warnings
- ✅ Voice alerts for critical issues

### 🎨 UI Screens
- ✅ Animated splash screen
- ✅ Modern home dashboard
- ✅ Bluetooth/WiFi connection interface
- ✅ Real-time live data dashboard
- ✅ Comprehensive diagnostics page
- ✅ Detailed report viewer
- ✅ Customizable settings panel
- ✅ Premium automotive design

### 🧠 Technology Stack
- **Framework:** React Native 0.72
- **State Management:** React Context API
- **Storage:** AsyncStorage
- **Bluetooth:** react-native-bluetooth-classic
- **WiFi Socket:** react-native-tcp-socket
- **UI:** React Native Native Components
- **Navigation:** React Navigation
- **Styling:** LinearGradient, custom themes
- **Performance:** Optimized for fast data updates

## 📦 What's Included

```
OBD2App/
├── Complete React Native source code
├── Professional UI components
├── Bluetooth OBD2 service
├── WiFi OBD2 service
├── OBD2 protocol implementation
├── Context-based state management
├── Comprehensive documentation
├── Setup and build guides
├── APK build configuration
└── Testing checklist
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd OBD2App
npm install
```

### 2. Run on Android
```bash
npm run android
```

### 3. Run on iOS
```bash
npm run ios
```

### 4. Build Release APK
```bash
npm run build:android
```

## 📱 Installation on Phone

### Via APK File
1. Download the `.apk` file
2. Transfer to your Android phone
3. Go to Settings → Security → Enable "Unknown Sources"
4. Open the APK file and install
5. Grant required permissions

### Via Google Play Store
- Will be available soon

## 🔗 How to Connect OBD2 Device

### Bluetooth Setup
1. Purchase an ELM327 Bluetooth OBD2 adapter
2. Pair it with your phone's Bluetooth settings (PIN: 1234)
3. In app, go to "Connect" tab
4. Select "Bluetooth" mode
5. Tap "Scan" and select your device
6. Wait for connection confirmation

### WiFi Setup
1. Connect to your WiFi OBD2 adapter's network
2. In app, go to "Connect" tab
3. Select "WiFi" mode
4. Enter adapter IP address
5. Tap "Connect to WiFi"

## 💡 How to Use

### Connect & Scan
1. Connect to your OBD2 device
2. Go to "Diagnostics" tab
3. Tap "Scan" to read fault codes
4. View vehicle health status

### Monitor Live Data
1. After connection, go to "Dashboard" tab
2. Watch real-time speed, RPM, temperature
3. Use performance test for acceleration
4. Track trip data

### View Reports
1. Go to "Reports" tab
2. View scan history
3. Tap any report for details
4. Share or export to PDF

## 🛠️ System Requirements

- **Android:** 5.0+ (API 21+)
- **RAM:** 2GB minimum
- **Storage:** 100MB free space
- **Bluetooth:** 4.0+ supported phone
- **OBD2 Device:** ELM327 or compatible adapter

## 📊 Supported OBD2 PIDs

- Speed (0x0D)
- RPM (0x0C)
- Engine Temperature (0x05)
- Fuel Level (0x2F)
- Battery Voltage (0x42)
- Engine Load (0x04)
- Throttle Position (0x11)
- Intake Air Temperature (0x0F)
- Timing Advance (0x0E)
- Manifold Pressure (0x0B)

## 🎯 Supported Vehicle Brands

- Toyota (Corolla, Camry, Harrier, IST, etc.)
- Honda (Civic, Accord, CR-V, etc.)
- BMW (3 Series, 5 Series, X5, etc.)
- Mercedes (C-Class, E-Class, GLC, etc.)
- Nissan (Altima, Maxima, Qashqai, etc.)
- Ford (Focus, Mustang, Explorer, etc.)
- Hyundai, Kia, Volkswagen, Audi, Mazda
- And most OBD2-compatible vehicles

## 📝 Documentation

- **SETUP_GUIDE.md** - Complete installation and setup instructions
- **ANDROID_BUILD_CONFIG.md** - Android-specific configuration
- **README.md** - This file

## 🔐 Privacy & Security

- No data is sent to external servers
- All data stored locally on your phone
- Bluetooth connections are encrypted
- No personal data collection
- Open source and auditable

## 📞 Support

### Troubleshooting

**Can't find Bluetooth device?**
- Ensure device is paired in phone settings
- Check device battery level
- Restart Bluetooth adapter

**No live data?**
- Insert car key to ON position (engine off)
- Ensure OBD2 adapter is connected to car
- Check vehicle supports OBD2 protocol

**Fault codes keep reappearing?**
- You must fix the underlying issue
- Clearing codes only resets the light
- Codes will return if problem persists

## 🎉 Features Roadmap

- [ ] Advanced diagnostics for specific brands
- [ ] Real-time data logging
- [ ] Cloud backup
- [ ] OBD2 code database updates
- [ ] Vehicle-specific maintenance schedules
- [ ] Integration with mechanics
- [ ] Advanced performance metrics
- [ ] Fleet management for multiple drivers

## 📄 License

This project is provided for personal vehicle diagnostic use only.

## 👨‍💻 Development

Built with ❤️ for car enthusiasts and DIY mechanics.

### Key Components

- **Bluetooth Service:** Full OBD2 protocol implementation
- **WiFi Service:** Socket-based connection
- **Context Provider:** Global state management
- **Responsive UI:** Works on all screen sizes
- **Theme System:** Customizable colors and styling

## 🚀 Version

**Current Version:** 1.0.0
**Build:** 1
**Release Date:** 2026

## 📧 Contact & Feedback

For feature requests, bug reports, or feedback, please contact the development team.

---

**Happy diagnosing! 🚗✨**

Your vehicle's health is just one tap away.
