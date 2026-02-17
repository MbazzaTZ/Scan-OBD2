# 🔨 OBD2 Scanner - Complete Build Guide

## Step-by-Step Build Instructions

### Prerequisites Check

Before building, ensure you have:

1. **Node.js v14+**
   ```bash
   node --version
   ```

2. **npm v6+**
   ```bash
   npm --version
   ```

3. **Android SDK**
   - Min SDK Level: 21
   - Target SDK Level: 33
   - Build Tools: 33.0.0+

4. **Java JDK 11+**
   ```bash
   java -version
   ```

5. **React Native CLI**
   ```bash
   npm install -g react-native-cli
   ```

## Installation Steps

### Step 1: Install Dependencies

```bash
cd OBD2App
npm install
```

This will install all required npm packages.

### Step 2: Link Native Dependencies

```bash
npx react-native link
```

This links React Native packages that have native code.

### Step 3: Configure Android Environment

Set environment variables (on Windows):
```bash
setx ANDROID_HOME "C:\Users\YourUsername\AppData\Local\Android\Sdk"
setx JAVA_HOME "C:\Program Files\Java\jdk-11.x.x"
```

On macOS/Linux:
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export JAVA_HOME=$(/usr/libexec/java_home)
```

## Building APK

### Debug Build (for testing)

```bash
npm run android
```

OR

```bash
cd android
./gradlew assembleDebug
cd ..
```

**Output:** `android/app/build/outputs/apk/debug/app-debug.apk`

### Release Build (for distribution)

#### 1. Create a Keystore

Only needed once:

```bash
keytool -genkey -v -keystore release.keystore \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias my-key-alias
```

When prompted:
- Keystore password: `[set your password]`
- Key password: `[same as above]`
- First and last name: `OBD2 Scanner`
- Organizational Unit: `Development`
- Organization: `OBD2`
- City: `Your City`
- State: `Your State`
- Country: `US`

#### 2. Configure Signing in Gradle

Edit `android/app/build.gradle`:

```gradle
signingConfigs {
    release {
        storeFile file('release.keystore')
        storePassword 'your-keystore-password'
        keyAlias 'my-key-alias'
        keyPassword 'your-key-password'
    }
}

buildTypes {
    release {
        signingConfig signingConfigs.release
        minifyEnabled false
        proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
    }
}
```

#### 3. Build Release APK

```bash
npm run build:android
```

OR

```bash
cd android
./gradlew assembleRelease
cd ..
```

**Output:** `android/app/build/outputs/apk/release/app-release.apk`

## Installing APK on Device

### Via ADB (Android Debug Bridge)

**Debug APK:**
```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

**Release APK:**
```bash
adb install android/app/build/outputs/apk/release/app-release.apk
```

### Via USB File Transfer

1. Connect phone via USB
2. Enable USB Debugging in Developer Options
3. Copy APK file to phone
4. Open file manager and tap the APK
5. Follow installation prompts

### Via Google Play

After signing in to release, you can upload to Google Play Console.

## Build Troubleshooting

### "JAVA_HOME is not set"

```bash
# Windows
setx JAVA_HOME "C:\Program Files\Java\jdk-11"

# macOS/Linux
export JAVA_HOME=$(/usr/libexec/java_home)
```

### "Failed to install APK"

```bash
# Uninstall previous version
adb uninstall com.obd2scanner

# Then install again
adb install app-release.apk
```

### "Gradle build failed"

```bash
# Clean build
cd android
./gradlew clean
./gradlew assembleRelease
cd ..
```

### "React Native is not recognized"

```bash
# Install globally
npm install -g react-native-cli

# Or use npx
npx react-native --version
```

### Port 8081 Already in Use

```bash
# Kill process using port 8081
# Windows:
netstat -ano | findstr :8081
taskkill /PID [PID] /F

# macOS/Linux:
lsof -i :8081
kill -9 [PID]
```

## Build File Locations

After building successfully:

```
OBD2App/
├── android/
│   └── app/
│       └── build/
│           ├── outputs/
│           │   └── apk/
│           │       ├── debug/
│           │       │   └── app-debug.apk          [DEBUG]
│           │       └── release/
│           │           └── app-release.apk        [RELEASE]
│           └── intermediates/
└── dist/
    └── app-release.apk                           [FINAL COPY]
```

## App Size Optimization

### Current APK Size
- Debug: ~80-100 MB
- Release: ~50-70 MB

### Optimization Tips

1. Enable ProGuard:
   Edit `android/app/build.gradle`:
   ```gradle
   minifyEnabled true
   proguardFiles getDefaultProguardFile('proguard-android.txt')
   ```

2. Enable Shrink Resources:
   ```gradle
   shrinkResources true
   ```

3. Remove unused dependencies from `package.json`

4. Use native modules selectively

## Testing the Build

### Unit Tests
```bash
npm test
```

### Device Testing
```bash
# Install on connected device
adb install app-release.apk

# View logs
adb logcat

# Uninstall
adb uninstall com.obd2scanner
```

## Publishing to Google Play

### Prerequisites
1. Google Play Developer Account ($25 one-time)
2. Signed APK (release build)
3. App icon (512x512)
4. Screenshots (minimum 2)
5. Description and privacy policy

### Steps
1. Go to Google Play Console
2. Create new app
3. Fill app details
4. Upload APK
5. Add content rating
6. Submit for review

## Version Management

Update version in three places:

1. **package.json:**
   ```json
   "version": "1.0.1"
   ```

2. **android/app/build.gradle:**
   ```gradle
   versionCode 2
   versionName "1.0.1"
   ```

3. **app.json:**
   ```json
   "version": "1.0.1",
   "buildNumber": "2"
   ```

## Build Scripts Summary

```bash
# Development
npm install              # Install dependencies
npm start               # Start dev server
npm run android         # Run on connected device (debug)
npm test                # Run tests

# Production
npm run build:android   # Build release APK

# Cleaning
npm run clean           # Clean caches
cd android && ./gradlew clean && cd ..
```

## Performance Optimization

### Before Release
- [ ] Test on multiple devices
- [ ] Profile memory usage
- [ ] Check battery consumption
- [ ] Optimize images
- [ ] Remove console logs
- [ ] Test Bluetooth range
- [ ] Verify all features work
- [ ] Check app size

### After Release
- [ ] Monitor crash logs
- [ ] Gather user feedback
- [ ] Update based on reviews
- [ ] Fix critical bugs
- [ ] Optimize performance

## Continuous Integration

To automate builds, add to CI/CD pipeline:

```yaml
# GitHub Actions example
- name: Install Dependencies
  run: npm install

- name: Build APK
  run: npm run build:android

- name: Upload Artifact
  uses: actions/upload-artifact@v2
  with:
    name: app-release
    path: android/app/build/outputs/apk/release/
```

## Support

For build issues, check:
1. React Native Docs: https://reactnative.dev
2. Gradle Docs: https://gradle.org/
3. Android Studio Docs: https://developer.android.com
4. This guide's Troubleshooting section

---

Happy building! 🚀
