# OBD2 Scanner App - Professional Setup Guide

## 📱 Project Overview

The OBD2 Scanner is a professional vehicle diagnostic mobile application built with React Native. It supports both Bluetooth and WiFi connections to OBD2 adapters (like ELM327) and provides real-time vehicle data, fault code diagnosis, and comprehensive reports.

## 🚀 Quick Start

### Prerequisites

1. **Node.js & npm** (v14+)
   ```bash
   node --version
   npm --version
   ```

2. **React Native CLI**
   ```bash
   npm install -g react-native-cli
   ```

3. **Android SDK** (for Android development)
   - Download from: https://developer.android.com/studio
   - Min SDK: 21, Target SDK: 33

4. **Java JDK** (v11+)
   - Required for Android builds

## 📦 Installation

### 1. Install Dependencies

```bash
cd OBD2App
npm install
```

### 2. Install Pods (iOS only)

```bash
cd ios
pod install
cd ..
```

### 3. Link Native Modules

```bash
npx react-native link
```

## 🔧 Android Setup

### Step 1: Configure Android Project

1. Open `android/app/build.gradle`
2. Update the following:
   ```gradle
   android {
       compileSdkVersion 33
       
       defaultConfig {
           applicationId "com.obd2scanner"
           minSdkVersion 21
           targetSdkVersion 33
           versionCode 1
           versionName "1.0.0"
       }
   }
   ```

### Step 2: Add Permissions

Add to `android/app/src/main/AndroidManifest.xml`:

```xml
<!-- Bluetooth Permissions -->
<uses-permission android:name="android.permission.BLUETOOTH" />
<uses-permission android:name="android.permission.BLUETOOTH_ADMIN" />
<uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
<uses-permission android:name="android.permission.BLUETOOTH_SCAN" />

<!-- Location Permissions -->
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />

<!-- Network -->
<uses-permission android:name="android.permission.INTERNET" />

<!-- File Storage -->
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
```

### Step 3: Request Runtime Permissions

For Android 6+, add runtime permission handling. Install:
```bash
npm install react-native-permissions
```

### Step 4: Build APK

**Debug Build:**
```bash
npm run android
```

**Release Build:**
```bash
npm run build:android
```

The APK will be generated at:
```
android/app/build/outputs/apk/release/app-release.apk
```

### Step 5: Install on Device

**Via USB:**
```bash
adb install android/app/build/outputs/apk/release/app-release.apk
```

**Via USB (Debug):**
```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

## 📡 OBD2 Device Connection

### Bluetooth Connection (ELM327)

1. **Pair Device:**
   - Go to Phone Bluetooth Settings
   - Search for "ELM327" or your adapter name
   - Default PIN: 1234 or 0000
   - Pair the device

2. **Connect in App:**
   - Open OBD2 Scanner
   - Go to "Connect" tab
   - Select "Bluetooth" mode
   - Tap "Scan" to find devices
   - Select your ELM327 adapter
   - Wait for connection confirmation

### WiFi Connection

1. **Setup Adapter:**
   - Connect WiFi adapter to power
   - Find adapter's WiFi network name
   - Connect phone to adapter's WiFi network

2. **Connect in App:**
   - Open OBD2 Scanner
   - Go to "Connect" tab
   - Select "WiFi" mode
   - Enter adapter IP address (usually 192.168.1.100 or 192.168.0.1)
   - Port: 35000 (default)
   - Tap "Connect to WiFi"

### Auto Connection

- Enable "Auto Connect" in Settings
- App will automatically reconnect on startup
- Reconnect attempts if connection is lost

## 🎯 Features Usage

### 1. Live Dashboard
- Real-time speed and RPM gauges
- Engine temperature monitoring
- Fuel level tracking
- Battery voltage display
- Trip distance counter

### 2. Diagnostics
- Scan for fault codes (DTC)
- View code descriptions
- See severity levels (Critical/Warning/Normal)
- Clear fault codes and reset check engine light
- Vehicle health status

### 3. Performance Monitor
- 0-100 km/h acceleration test
- Fuel consumption tracking
- Driving score calculation
- Max speed logging

### 4. Reports
- Scan history with timestamps
- Vehicle health summaries
- Export to PDF
- Share via WhatsApp/Email

### 5. Multi-Car Support
- Add multiple vehicles
- Each car has independent history
- Switch between cars easily

## 🛠️ Development

### Project Structure

```
OBD2App/
├── src/
│   ├── screens/           # App screens
│   │   ├── SplashScreen.js
│   │   ├── HomeScreen.js
│   │   ├── ConnectScreen.js
│   │   ├── DashboardScreen.js
│   │   ├── DiagnosticsScreen.js
│   │   ├── ReportScreen.js
│   │   └── SettingsScreen.js
│   ├── components/        # Reusable components
│   │   ├── UIComponents.js
│   │   └── Gauges.js
│   ├── services/          # Business logic
│   │   ├── bluetoothService.js
│   │   ├── wifiOBD2Service.js
│   │   └── obd2Commands.js
│   ├── context/           # State management
│   │   └── OBD2Context.js
│   ├── styles/            # Styling
│   │   ├── theme.js
│   │   └── globalStyles.js
│   ├── utils/             # Helper functions
│   └── navigation/        # Navigation setup
│       └── RootNavigator.js
├── App.js                 # Main app component
├── package.json           # Dependencies
├── android/               # Android native code
└── ios/                   # iOS native code
```

### Running Development Server

```bash
npm start
```

### Running on Emulator/Device

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

### Debugging

**React Native Debugger:**
```bash
npm install -g react-native-debugger
react-native-debugger
```

Then press `Ctrl+M` (Android) or `Cmd+D` (iOS) in the app and select "Debug".

## 📊 OBD2 PID Reference

Common PIDs supported:

| PID | Name | Unit | Range |
|-----|------|------|-------|
| 010C | Engine RPM | RPM | 0-16383 |
| 010D | Vehicle Speed | km/h | 0-255 |
| 0105 | Engine Coolant Temp | °C | -40 to 215 |
| 012F | Fuel Level | % | 0-100 |
| 0142 | Battery Voltage | V | 0-16 |
| 0104 | Engine Load | % | 0-100 |
| 0111 | Throttle Position | % | 0-100 |
| 010F | Intake Air Temp | °C | -40 to 215 |

## 🐛 Troubleshooting

### Connection Issues

**Problem: Can't find Bluetooth device**
- Ensure device is paired in phone settings
- Check device battery
- Restart app and Bluetooth adapter

**Problem: WiFi connection fails**
- Verify correct IP address
- Check phone is connected to adapter's WiFi
- Confirm port number (usually 35000)

### Data Issues

**Problem: No live data after connection**
- Insert car key to ON position (not starting engine)
- Make sure OBD2 adapter is connected to car's OBD2 port
- Check if vehicle supports OBD2 protocol

**Problem: Fault codes keep reappearing**
- Clear codes only resolves the light
- Fix the underlying issue first
- Codes will reappear if problem persists

### Permission Issues

**Problem: Bluetooth permission denied**
- Go to Settings > Apps > OBD2 Scanner > Permissions
- Enable Bluetooth, Location, and Storage

**Problem: Location permission required**
- Android 6+ requires location for Bluetooth scanning
- Grant location permission in app settings

## 📈 Advanced Configuration

### Custom OBD2 PIDs

Edit `src/services/obd2Commands.js` to add custom PIDs:

```javascript
export const OBD2Commands = {
  // Add custom PIDs here
  CUSTOM_PID: '01XX', // Replace XX with your PID
};
```

### Dark Mode Customization

Edit `src/styles/theme.js` to change colors:

```javascript
export const Colors = {
  primary: '#00D4FF',      // Change primary color
  secondary: '#00FF88',    // Change secondary color
  // ... other colors
};
```

## 📱 Testing Checklist

- [ ] Bluetooth connection established
- [ ] WiFi connection established
- [ ] Live data updating in real-time
- [ ] Fault codes reading correctly
- [ ] Multi-car switching works
- [ ] Reports generating
- [ ] Settings saving
- [ ] Auto-reconnect functioning
- [ ] Performance tests working
- [ ] App doesn't crash on disconnect

## 🔐 Security Notes

- Never store credentials in code
- Use encrypted storage for sensitive data
- Validate all Bluetooth connections
- Sanitize user input
- Use HTTPS for WiFi connections when possible

## 📄 APK Build Guide

### Release APK (for distribution)

1. Generate keystore:
   ```bash
   keytool -genkey -v -keystore release.keystore -keyalg RSA -keysize 2048 -validity 10000 -alias my-key-alias
   ```

2. Place in `android/app/`

3. Update `android/app/build.gradle`:
   ```gradle
   signingConfigs {
       release {
           keyAlias 'my-key-alias'
           keyPassword 'your-password'
           storeFile file('release.keystore')
           storePassword 'your-password'
       }
   }
   ```

4. Build:
   ```bash
   cd android
   ./gradlew assembleRelease
   cd ..
   ```

5. APK location: `android/app/build/outputs/apk/release/app-release.apk`

## 🚀 Publishing

### Google Play Store

1. Create Google Play Developer account
2. Prepare app listing and screenshots
3. Upload APK
4. Fill store description
5. Submit for review

### APK Distribution

- Host on website
- Share directly via WhatsApp/email
- Use Firebase App Distribution

## 📞 Support & Updates

For issues or feature requests:
- Check troubleshooting section
- Review OBD2 device manual
- Ensure vehicle compatibility
- Check app permissions

## 📝 License

This application is provided for personal use only.

## 🎉 Next Steps

1. Build and test the app
2. Pair your OBD2 adapter
3. Connect and scan your vehicle
4. Review your first diagnostic report
5. Configure settings for your preferences

Happy diagnostics! 🚗
