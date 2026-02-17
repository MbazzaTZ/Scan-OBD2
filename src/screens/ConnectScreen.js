import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Sizes, Shadows } from '../styles/theme';
import { Button, LoadingOverlay, StatusIndicator } from '../components/UIComponents';
import { useOBD2 } from '../context/OBD2Context';
import bluetoothService from '../services/bluetoothService';
import wifiOBD2Service from '../services/wifiOBD2Service';

export const ConnectScreen = ({ navigation }) => {
  const { 
    isConnected,
    setIsConnected,
    connectionType,
    setConnectionType,
    connectedDevice,
    setConnectedDevice,
  } = useOBD2();

  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [connectionMode, setConnectionMode] = useState('bluetooth'); // bluetooth or wifi
  const [wifiIP, setWifiIP] = useState('');
  const [wifiPort, setWifiPort] = useState('35000');

  useEffect(() => {
    scanDevices();
  }, []);

  const scanDevices = async () => {
    try {
      setScanning(true);
      if (connectionMode === 'bluetooth') {
        const pairedDevices = await bluetoothService.getPairedDevices();
        setDevices(pairedDevices);
      } else {
        // For WiFi, user needs to enter IP manually
        setDevices([]);
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setScanning(false);
    }
  };

  const connectBluetooth = async (device) => {
    try {
      setLoading(true);
      await bluetoothService.connect(device);
      setConnectedDevice(device);
      setConnectionType('Bluetooth');
      setIsConnected(true);
      Alert.alert('Success', `Connected to ${device.name}`);
      navigation.replace('Dashboard');
    } catch (error) {
      Alert.alert('Connection Failed', error.message);
      setIsConnected(false);
    } finally {
      setLoading(false);
    }
  };

  const connectWiFi = async () => {
    if (!wifiIP.trim()) {
      Alert.alert('Error', 'Please enter WiFi OBD2 adapter IP address');
      return;
    }

    try {
      setLoading(true);
      await wifiOBD2Service.connect(wifiIP, parseInt(wifiPort));
      setConnectedDevice({ name: `WiFi OBD2 (${wifiIP})`, address: wifiIP });
      setConnectionType('WiFi');
      setIsConnected(true);
      Alert.alert('Success', `Connected to WiFi adapter at ${wifiIP}`);
      navigation.replace('Dashboard');
    } catch (error) {
      Alert.alert('Connection Failed', error.message);
      setIsConnected(false);
    } finally {
      setLoading(false);
    }
  };

  const disconnect = async () => {
    try {
      if (connectionType === 'Bluetooth') {
        await bluetoothService.disconnect();
      } else {
        await wifiOBD2Service.disconnect();
      }
      setIsConnected(false);
      setConnectedDevice(null);
      setConnectionType(null);
      Alert.alert('Disconnected', 'Device disconnected successfully');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const renderDeviceItem = ({ item }) => (
    <TouchableOpacity
      style={styles.deviceItem}
      onPress={() => connectBluetooth(item)}
    >
      <View style={styles.deviceInfo}>
        <Text style={styles.deviceName}>{item.name}</Text>
        <Text style={styles.deviceAddress}>{item.address}</Text>
      </View>
      <Text style={styles.deviceIcon}>➜</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[Colors.darkBg, Colors.cardBg]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.backButton}>← Back</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Connect OBD2 Device</Text>
            <View style={{ width: 40 }} />
          </View>

          {/* Current Connection Status */}
          {isConnected && connectedDevice && (
            <View style={styles.connectedCard}>
              <View style={styles.connectedContent}>
                <Text style={styles.connectedLabel}>Connected to</Text>
                <Text style={styles.connectedDevice}>{connectedDevice.name}</Text>
                <StatusIndicator status="connected" label={connectionType} />
              </View>
              <Button
                label="Disconnect"
                onPress={disconnect}
                variant="danger"
              />
            </View>
          )}

          {/* Connection Mode Selector */}
          <View style={styles.modeSelector}>
            <TouchableOpacity
              style={[
                styles.modeButton,
                connectionMode === 'bluetooth' && styles.modeButtonActive,
              ]}
              onPress={() => setConnectionMode('bluetooth')}
            >
              <Text style={styles.modeIcon}>📶</Text>
              <Text style={styles.modeLabel}>Bluetooth</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.modeButton,
                connectionMode === 'wifi' && styles.modeButtonActive,
              ]}
              onPress={() => setConnectionMode('wifi')}
            >
              <Text style={styles.modeIcon}>📡</Text>
              <Text style={styles.modeLabel}>WiFi</Text>
            </TouchableOpacity>
          </View>

          {/* Bluetooth Devices List */}
          {connectionMode === 'bluetooth' && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Available Devices</Text>
                <Button
                  label="Scan"
                  onPress={scanDevices}
                  size="small"
                  variant="secondary"
                />
              </View>

              {scanning ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="large" color={Colors.primary} />
                  <Text style={styles.loadingText}>Scanning for devices...</Text>
                </View>
              ) : devices.length > 0 ? (
                <FlatList
                  data={devices}
                  renderItem={renderDeviceItem}
                  keyExtractor={(item) => item.address}
                  scrollEnabled={false}
                />
              ) : (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyIcon}>🔍</Text>
                  <Text style={styles.emptyText}>No devices found</Text>
                  <Text style={styles.emptySubtext}>
                    Make sure your OBD2 adapter is paired with your phone
                  </Text>
                </View>
              )}

              <View style={styles.helpBox}>
                <Text style={styles.helpTitle}>Bluetooth Connection Tips:</Text>
                <Text style={styles.helpText}>
                  • Pair your ELM327/OBD2 adapter in phone Bluetooth settings first
                </Text>
                <Text style={styles.helpText}>
                  • The adapter usually appears as "ELM327" or similar
                </Text>
                <Text style={styles.helpText}>
                  • Default PIN is usually "1234" or "0000"
                </Text>
              </View>
            </View>
          )}

          {/* WiFi Connection Form */}
          {connectionMode === 'wifi' && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>WiFi OBD2 Adapter</Text>

              <View style={styles.wifiForm}>
                <View style={styles.formGroup}>
                  <Text style={styles.formLabel}>Adapter IP Address</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="192.168.1.100"
                    placeholderTextColor={Colors.textSecondary}
                    value={wifiIP}
                    onChangeText={setWifiIP}
                    keyboardType="default"
                  />
                </View>

                <View style={styles.formGroup}>
                  <Text style={styles.formLabel}>Port (Default: 35000)</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="35000"
                    placeholderTextColor={Colors.textSecondary}
                    value={wifiPort}
                    onChangeText={setWifiPort}
                    keyboardType="numeric"
                  />
                </View>

                <Button
                  label="Connect to WiFi"
                  onPress={connectWiFi}
                  variant="primary"
                  loading={loading}
                />
              </View>

              <View style={styles.helpBox}>
                <Text style={styles.helpTitle}>WiFi Connection Tips:</Text>
                <Text style={styles.helpText}>
                  • Connect to your WiFi OBD2 adapter's WiFi network first
                </Text>
                <Text style={styles.helpText}>
                  • Find the adapter's IP in your router or adapter manual
                </Text>
                <Text style={styles.helpText}>
                  • Default port is usually 35000 or 25000
                </Text>
              </View>
            </View>
          )}

          {/* Auto-Reconnect Option */}
          <View style={styles.section}>
            <View style={styles.autoReconnectBox}>
              <Text style={styles.autoReconnectTitle}>Auto-Reconnect</Text>
              <Text style={styles.autoReconnectText}>
                When you start your car, the app will automatically try to reconnect
                to your last OBD2 device.
              </Text>
              <Button label="Enable Auto-Reconnect" disabled={true} />
            </View>
          </View>

          <View style={{ height: Sizes.xl }} />
        </ScrollView>
      </LinearGradient>

      <LoadingOverlay visible={loading} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBg,
  },
  gradient: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    padding: Sizes.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Sizes.xl,
  },
  backButton: {
    color: Colors.primary,
    fontSize: Sizes.fontMd,
    fontWeight: 'bold',
  },
  title: {
    color: Colors.textPrimary,
    fontSize: Sizes.fontXl,
    fontWeight: 'bold',
  },
  connectedCard: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    marginBottom: Sizes.xl,
    borderLeftWidth: 4,
    borderLeftColor: Colors.success,
    ...Shadows.medium,
  },
  connectedContent: {
    marginBottom: Sizes.lg,
  },
  connectedLabel: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
  },
  connectedDevice: {
    color: Colors.primary,
    fontSize: Sizes.fontLg,
    fontWeight: 'bold',
    marginVertical: Sizes.md,
  },
  modeSelector: {
    flexDirection: 'row',
    gap: Sizes.md,
    marginBottom: Sizes.xl,
  },
  modeButton: {
    flex: 1,
    paddingVertical: Sizes.lg,
    paddingHorizontal: Sizes.md,
    borderRadius: Sizes.radiusMd,
    backgroundColor: Colors.cardBg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.primary,
    opacity: 0.3,
  },
  modeButtonActive: {
    opacity: 1,
    borderColor: Colors.secondary,
    backgroundColor: Colors.secondary,
  },
  modeIcon: {
    fontSize: 24,
    marginBottom: Sizes.sm,
  },
  modeLabel: {
    color: Colors.textPrimary,
    fontWeight: '600',
    fontSize: Sizes.fontMd,
  },
  section: {
    marginVertical: Sizes.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Sizes.lg,
  },
  sectionTitle: {
    color: Colors.primary,
    fontSize: Sizes.fontLg,
    fontWeight: 'bold',
  },
  deviceItem: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    marginBottomVertical: Sizes.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary,
    opacity: 0.3,
  },
  deviceInfo: {
    flex: 1,
  },
  deviceName: {
    color: Colors.textPrimary,
    fontSize: Sizes.fontMd,
    fontWeight: '600',
  },
  deviceAddress: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
    marginTop: Sizes.sm,
  },
  deviceIcon: {
    fontSize: 20,
    color: Colors.primary,
  },
  loadingContainer: {
    paddingVertical: Sizes.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontMd,
    marginTop: Sizes.lg,
  },
  emptyState: {
    paddingVertical: Sizes.xxl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: Sizes.md,
  },
  emptyText: {
    color: Colors.textPrimary,
    fontSize: Sizes.fontMd,
    fontWeight: 'bold',
    marginBottom: Sizes.sm,
  },
  emptySubtext: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
    textAlign: 'center',
  },
  helpBox: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    marginTop: Sizes.lg,
    borderLeftWidth: 4,
    borderLeftColor: Colors.secondary,
  },
  helpTitle: {
    color: Colors.secondary,
    fontSize: Sizes.fontMd,
    fontWeight: 'bold',
    marginBottom: Sizes.md,
  },
  helpText: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
    marginBottom: Sizes.sm,
    lineHeight: 20,
  },
  wifiForm: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    marginVertical: Sizes.lg,
  },
  formGroup: {
    marginBottom: Sizes.lg,
  },
  formLabel: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontMd,
    marginBottom: Sizes.md,
  },
  textInput: {
    backgroundColor: Colors.surfaceBg,
    borderRadius: Sizes.radiusSm,
    paddingHorizontal: Sizes.md,
    paddingVertical: Sizes.md,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.primary,
    opacity: 0.3,
    fontSize: Sizes.fontMd,
  },
  autoReconnectBox: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  autoReconnectTitle: {
    color: Colors.primary,
    fontSize: Sizes.fontMd,
    fontWeight: 'bold',
    marginBottom: Sizes.md,
  },
  autoReconnectText: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
    marginBottom: Sizes.lg,
    lineHeight: 20,
  },
});

export default ConnectScreen;
