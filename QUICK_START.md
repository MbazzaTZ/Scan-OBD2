# 🚀 OBD2 Scanner - Quick Start Guide

## ⚡ 5-Minute Setup

### 1. Install Node.js (if not already installed)
- Download from https://nodejs.org/ (v14+)
- Install with default settings

### 2. Navigate to Project
```bash
cd OBD2App
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run on Android Device/Emulator
```bash
npm run android
```

**That's it!** The app will build and launch on your device.

---

## 📱 First Time Usage

### 1. Grant Permissions
When you first open the app, grant these permissions:
- ✅ Bluetooth
- ✅ Location (needed for Bluetooth scanning on Android 6+)
- ✅ Storage (for reports)

### 2. Add Your Vehicle
- Tap the car icon on Home screen
- Tap "Add New Car"
- Enter your vehicle model (e.g., "Toyota Harrier")
- Saved automatically

### 3. Connect OBD2 Device

**For Bluetooth:**
1. Pair ELM327 adapter in phone Bluetooth settings
2. App → "Connect" tab
3. Select "Bluetooth"
4. Tap "Scan"
5. Select your adapter from list
6. Wait for green "Connected" indicator

**For WiFi:**
1. Connect phone to adapter's WiFi network
2. App → "Connect" tab
3. Select "WiFi"
4. Enter adapter IP (e.g., 192.168.1.100)
5. Tap "Connect to WiFi"

### 4. Start Scanning
1. Go to "Diagnostics" tab
2. Tap "Scan"
3. Wait for results
4. View fault codes (if any)

### 5. Monitor Live Data
1. Go to "Dashboard" tab
2. Watch real-time gauges
3. See speed, RPM, temperature

---

## 🎯 Common Tasks

### How to Clear Fault Codes
1. Go to "Diagnostics" tab
2. Tap "Clear All Codes" button
3. Confirm action
4. Check engine light will reset

### How to View Reports
1. Go to "Reports" tab
2. Tap any report in history
3. View fault codes found
4. Share or download PDF

### How to Switch Vehicles
1. Go to "Home" tab
2. Tap car icon (top right)
3. Select different vehicle
4. History switches automatically

### How to Change Settings
1. Go to "Reports" tab
2. Tap the settings icon (⚙️)
3. Adjust preferences
4. Changes saved automatically

---

## 🔧 Building Release APK

```bash
# Step 1: Build
npm run build:android

# Step 2: Find APK
# File location: android/app/build/outputs/apk/release/app-release.apk

# Step 3: Install on phone
adb install android/app/build/outputs/apk/release/app-release.apk
```

---

## 📋 Compatibility

| Requirement | Min | Recommended |
|------------|-----|-------------|
| Android | 5.0 | 8.0+ |
| RAM | 2GB | 4GB+ |
| Storage | 100MB | 500MB |
| OBD2 Device | ELM327 | Any compatible |

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Can't find Bluetooth device | Pair in Settings first, check battery |
| No live data after connect | Insert car key to ON (not START) |
| App crashes | Restart phone, reinstall app |
| Connection drops | Enable Auto-Reconnect in Settings |
| WiFi won't connect | Check IP address, verify WiFi connected |

---

## 📞 Need Help?

1. **Check SETUP_GUIDE.md** - Detailed setup instructions
2. **Check BUILD_GUIDE.md** - Build and compilation help
3. **Check README.md** - Feature overview

---

## 🎉 You're All Set!

Your OBD2 Scanner is ready to use. Start diagnosing your vehicle today!

### Next Steps
1. ✅ Connect to OBD2 device
2. ✅ Run first diagnostic scan
3. ✅ Review your vehicle health
4. ✅ Check reports
5. ✅ Configure settings

### Features to Explore
- 📊 Live Dashboard with real-time gauges
- 🛠️ Diagnostics with fault code explanations
- 📈 Performance tests (0-100 km/h)
- 📑 Comprehensive reports
- 🚗 Multi-vehicle support
- ⚙️ Advanced settings

---

## 💡 Pro Tips

1. **Enable Auto-Reconnect** - Reconnects automatically when you start your car
2. **Check Engine Health** - See overall vehicle status at a glance
3. **Export Reports** - Share diagnostic reports with mechanics
4. **Monitor Fuel** - Track fuel consumption over time
5. **Review History** - Keep records of all scans for maintenance planning

---

**Happy Diagnosing! 🚗✨**
