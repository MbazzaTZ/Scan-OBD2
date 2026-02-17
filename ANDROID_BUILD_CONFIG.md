// This is a reference for Android build configuration
// Place this in android/app/build.gradle if using AndroidStudio

android {
    compileSdkVersion 33
    
    defaultConfig {
        applicationId "com.obd2scanner"
        minSdkVersion 21
        targetSdkVersion 33
        versionCode 1
        versionName "1.0.0"
    }
    
    buildTypes {
        release {
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}

dependencies {
    // React Native
    implementation 'com.facebook.react:react-native:0.72.0'
    
    // Bluetooth
    implementation 'com.github.don-wol:react-native-bluetooth-classic:6.0.0'
    
    // TCP Socket
    implementation 'com.github.zealot2002:react-native-tcp-socket:4.5.1'
    
    // AndroidX
    implementation 'androidx.appcompat:appcompat:1.6.1'
    implementation 'androidx.core:core:1.10.1'
}

// AndroidManifest.xml permissions needed:
/*
<uses-permission android:name="android.permission.BLUETOOTH" />
<uses-permission android:name="android.permission.BLUETOOTH_ADMIN" />
<uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
<uses-permission android:name="android.permission.BLUETOOTH_SCAN" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
*/
