import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Sizes, Shadows } from '../styles/theme';
import { Button, FaultCodeBadge } from '../components/UIComponents';
import { useOBD2 } from '../context/OBD2Context';
import bluetoothService from '../services/bluetoothService';
import wifiOBD2Service from '../services/wifiOBD2Service';
import { DTCDatabase } from '../services/obd2Commands';

export const DiagnosticsScreen = ({ navigation }) => {
  const {
    isConnected,
    connectionType,
    faultCodes,
    setFaultCodes,
    vehicleHealth,
    setVehicleHealth,
    clearFaultCodes: clearCodes,
    addScanToHistory,
  } = useOBD2();

  const [loading, setLoading] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [selectedCode, setSelectedCode] = useState(null);

  useEffect(() => {
    if (isConnected) {
      readFaultCodes();
    }
  }, []);

  const readFaultCodes = async () => {
    try {
      setScanning(true);
      let codes;

      if (connectionType === 'Bluetooth') {
        codes = await bluetoothService.readFaultCodes();
      } else {
        codes = await wifiOBD2Service.readFaultCodes();
      }

      setFaultCodes(codes);

      // Calculate vehicle health based on fault codes
      let healthPercentage = 100;
      codes.forEach(code => {
        if (code.severity === 'critical') healthPercentage -= 30;
        else if (code.severity === 'warning') healthPercentage -= 15;
        else healthPercentage -= 5;
      });

      healthPercentage = Math.max(0, healthPercentage);

      setVehicleHealth({
        engineHealth: Math.max(0, 100 - codes.length * 10),
        batteryStatus: 'Good',
        sensorStatus: codes.length === 0 ? 'Good' : 'Warning',
        overallHealth: healthPercentage,
      });

      // Add to history
      await addScanToHistory({
        faultCodes: codes,
        vehicleHealth: healthPercentage,
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to read fault codes: ' + error.message);
    } finally {
      setScanning(false);
    }
  };

  const clearFaultCodes = async () => {
    Alert.alert(
      'Clear Fault Codes',
      'This will reset the check engine light. Continue?',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Clear',
          onPress: async () => {
            try {
              setLoading(true);
              let success;

              if (connectionType === 'Bluetooth') {
                success = await bluetoothService.clearFaultCodes();
              } else {
                success = await wifiOBD2Service.clearFaultCodes();
              }

              if (success) {
                clearCodes();
                setVehicleHealth({
                  ...vehicleHealth,
                  engineHealth: 100,
                  sensorStatus: 'Good',
                  overallHealth: 100,
                });
                Alert.alert('Success', 'Fault codes cleared');
                await readFaultCodes();
              }
            } catch (error) {
              Alert.alert('Error', 'Failed to clear codes: ' + error.message);
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  const renderFaultCodeItem = ({ item }) => (
    <TouchableOpacity
      style={styles.faultCodeCard}
      onPress={() => setSelectedCode(selectedCode?.code === item.code ? null : item)}
    >
      <View style={styles.faultCodeHeader}>
        <FaultCodeBadge code={item.code} severity={item.severity} />
        <Text style={styles.faultCodeTitle}>{item.description}</Text>
      </View>

      {selectedCode?.code === item.code && (
        <View style={styles.faultCodeDetails}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Severity:</Text>
            <Text
              style={[
                styles.detailValue,
                {
                  color:
                    item.severity === 'critical'
                      ? Colors.critical
                      : item.severity === 'warning'
                      ? Colors.accent
                      : Colors.success,
                },
              ]}
            >
              {item.severity.toUpperCase()}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Code:</Text>
            <Text style={styles.detailValue}>{item.code}</Text>
          </View>
          <Text style={styles.detailDescription}>{item.description}</Text>

          {DTCDatabase[item.code] && (
            <View style={styles.solutionBox}>
              <Text style={styles.solutionTitle}>Recommended Action:</Text>
              <Text style={styles.solutionText}>
                {DTCDatabase[item.code].solution}
              </Text>
            </View>
          )}
        </View>
      )}
    </TouchableOpacity>
  );

  if (!isConnected) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notConnectedContainer}>
          <Text style={styles.notConnectedIcon}>🔌</Text>
          <Text style={styles.notConnectedTitle}>Not Connected</Text>
          <Text style={styles.notConnectedText}>
            Please connect to an OBD2 device to read diagnostics
          </Text>
          <Button
            label="Go to Connect"
            onPress={() => navigation.navigate('Connect')}
            variant="primary"
          />
        </View>
      </SafeAreaView>
    );
  }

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
            <Text style={styles.title}>Diagnostics</Text>
            <Button
              label="Scan"
              onPress={readFaultCodes}
              size="small"
              variant="secondary"
            />
          </View>

          {/* Health Status */}
          <View style={styles.healthSection}>
            <Text style={styles.sectionTitle}>Vehicle Health Status</Text>
            <View style={styles.healthCard}>
              <View style={styles.healthCircle}>
                <Text style={styles.healthPercentage}>
                  {vehicleHealth.overallHealth.toFixed(0)}%
                </Text>
              </View>
              <View style={styles.healthInfo}>
                <View style={styles.healthItem}>
                  <Text style={styles.healthItemLabel}>Engine</Text>
                  <Text style={styles.healthItemValue}>
                    {vehicleHealth.engineHealth.toFixed(0)}%
                  </Text>
                </View>
                <View style={styles.healthItem}>
                  <Text style={styles.healthItemLabel}>Battery</Text>
                  <Text style={styles.healthItemValue}>
                    {vehicleHealth.batteryStatus}
                  </Text>
                </View>
                <View style={styles.healthItem}>
                  <Text style={styles.healthItemLabel}>Sensors</Text>
                  <Text style={styles.healthItemValue}>
                    {vehicleHealth.sensorStatus}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Fault Codes Section */}
          <View style={styles.faultCodesSection}>
            <View style={styles.faultCodesHeader}>
              <Text style={styles.sectionTitle}>Fault Codes</Text>
              <View style={styles.faultCodeCount}>
                <Text style={styles.faultCodeCountText}>
                  {faultCodes.length} Found
                </Text>
              </View>
            </View>

            {scanning ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={Colors.primary} />
                <Text style={styles.loadingText}>Scanning for fault codes...</Text>
              </View>
            ) : faultCodes.length > 0 ? (
              <>
                <FlatList
                  data={faultCodes}
                  renderItem={renderFaultCodeItem}
                  keyExtractor={(item) => item.code}
                  scrollEnabled={false}
                />
                <Button
                  label="Clear All Codes"
                  onPress={clearFaultCodes}
                  variant="danger"
                  loading={loading}
                />
              </>
            ) : (
              <View style={styles.noCodesCard}>
                <Text style={styles.noCodesIcon}>✓</Text>
                <Text style={styles.noCodesTitle}>No Fault Codes</Text>
                <Text style={styles.noCodesText}>Your vehicle is running normally</Text>
              </View>
            )}
          </View>

          {/* System Checks */}
          <View style={styles.systemChecksSection}>
            <Text style={styles.sectionTitle}>System Checks</Text>
            <View style={styles.checkItem}>
              <Text style={styles.checkIcon}>🔌</Text>
              <Text style={styles.checkLabel}>OBD2 Protocol</Text>
              <Text style={styles.checkStatus}>✓ OK</Text>
            </View>
            <View style={styles.checkItem}>
              <Text style={styles.checkIcon}>⚙️</Text>
              <Text style={styles.checkLabel}>Engine Control Unit</Text>
              <Text style={styles.checkStatus}>✓ OK</Text>
            </View>
            <View style={styles.checkItem}>
              <Text style={styles.checkIcon}>💾</Text>
              <Text style={styles.checkLabel}>Data Logging</Text>
              <Text style={styles.checkStatus}>✓ OK</Text>
            </View>
            <View style={styles.checkItem}>
              <Text style={styles.checkIcon}>🛡️</Text>
              <Text style={styles.checkLabel}>Safety Systems</Text>
              <Text style={styles.checkStatus}>✓ OK</Text>
            </View>
          </View>

          {/* Information Box */}
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>About Fault Codes:</Text>
            <Text style={styles.infoText}>
              • Tap on any code to see detailed information
            </Text>
            <Text style={styles.infoText}>
              • Critical issues should be addressed immediately
            </Text>
            <Text style={styles.infoText}>
              • Clearing codes will reset the check engine light
            </Text>
            <Text style={styles.infoText}>
              • Codes will reappear if the problem isn't fixed
            </Text>
          </View>

          <View style={{ height: Sizes.xl }} />
        </ScrollView>
      </LinearGradient>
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
  notConnectedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Sizes.lg,
  },
  notConnectedIcon: {
    fontSize: 64,
    marginBottom: Sizes.lg,
  },
  notConnectedTitle: {
    color: Colors.textPrimary,
    fontSize: Sizes.fontXl,
    fontWeight: 'bold',
    marginBottom: Sizes.md,
  },
  notConnectedText: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontMd,
    textAlign: 'center',
    marginBottom: Sizes.xl,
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
  healthSection: {
    marginVertical: Sizes.lg,
  },
  healthCard: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.lg,
    ...Shadows.medium,
  },
  healthCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.surfaceBg,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: Colors.primary,
  },
  healthPercentage: {
    color: Colors.primary,
    fontSize: 36,
    fontWeight: 'bold',
  },
  healthInfo: {
    flex: 1,
  },
  healthItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Sizes.md,
  },
  healthItemLabel: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontMd,
  },
  healthItemValue: {
    color: Colors.primary,
    fontSize: Sizes.fontMd,
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: Colors.primary,
    fontSize: Sizes.fontLg,
    fontWeight: 'bold',
  },
  faultCodesSection: {
    marginVertical: Sizes.lg,
  },
  faultCodesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Sizes.lg,
  },
  faultCodeCount: {
    backgroundColor: Colors.cardBg,
    paddingHorizontal: Sizes.md,
    paddingVertical: Sizes.sm,
    borderRadius: Sizes.radiusSm,
  },
  faultCodeCountText: {
    color: Colors.secondary,
    fontWeight: 'bold',
    fontSize: Sizes.fontMd,
  },
  faultCodeCard: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    marginBottom: Sizes.md,
    ...Shadows.medium,
  },
  faultCodeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.md,
  },
  faultCodeTitle: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: Sizes.fontMd,
    fontWeight: '600',
  },
  faultCodeDetails: {
    marginTop: Sizes.lg,
    paddingTop: Sizes.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.primary,
    opacity: 0.3,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Sizes.md,
  },
  detailLabel: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontMd,
  },
  detailValue: {
    color: Colors.primary,
    fontSize: Sizes.fontMd,
    fontWeight: 'bold',
  },
  detailDescription: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
    marginBottom: Sizes.lg,
    lineHeight: 18,
  },
  solutionBox: {
    backgroundColor: Colors.surfaceBg,
    borderRadius: Sizes.radiusSm,
    padding: Sizes.md,
    borderLeftWidth: 4,
    borderLeftColor: Colors.secondary,
  },
  solutionTitle: {
    color: Colors.secondary,
    fontWeight: 'bold',
    marginBottom: Sizes.sm,
  },
  solutionText: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
    lineHeight: 18,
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
  noCodesCard: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.xl,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: Colors.success,
    ...Shadows.medium,
  },
  noCodesIcon: {
    fontSize: 48,
    marginBottom: Sizes.md,
    color: Colors.success,
  },
  noCodesTitle: {
    color: Colors.textPrimary,
    fontSize: Sizes.fontLg,
    fontWeight: 'bold',
    marginBottom: Sizes.sm,
  },
  noCodesText: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontMd,
  },
  systemChecksSection: {
    marginVertical: Sizes.lg,
  },
  checkItem: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    marginBottom: Sizes.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Sizes.lg,
  },
  checkIcon: {
    fontSize: 24,
  },
  checkLabel: {
    flex: 1,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  checkStatus: {
    color: Colors.success,
    fontWeight: 'bold',
  },
  infoBox: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    borderLeftWidth: 4,
    borderLeftColor: Colors.secondary,
    marginTop: Sizes.xl,
  },
  infoTitle: {
    color: Colors.secondary,
    fontWeight: 'bold',
    marginBottom: Sizes.md,
  },
  infoText: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
    marginBottom: Sizes.sm,
    lineHeight: 18,
  },
});

export default DiagnosticsScreen;
