import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Sizes, Shadows } from '../styles/theme';
import {
  SpeedGauge,
  RPMGauge,
  TemperatureGauge,
  FuelGauge,
  BatteryVoltageGauge,
} from '../components/Gauges';
import { DataCard, Button } from '../components/UIComponents';
import { useOBD2 } from '../context/OBD2Context';
import bluetoothService from '../services/bluetoothService';
import wifiOBD2Service from '../services/wifiOBD2Service';

export const DashboardScreen = ({ navigation }) => {
  const {
    isConnected,
    connectionType,
    liveData,
    setLiveData,
    performanceData,
    setPerformanceData,
  } = useOBD2();

  const [refreshing, setRefreshing] = useState(false);
  const [dataUpdateTime, setDataUpdateTime] = useState(null);
  const [acceleration0to100, setAcceleration0to100] = useState(null);
  const [accelerationInProgress, setAccelerationInProgress] = useState(false);

  useEffect(() => {
    if (isConnected) {
      fetchLiveData();
      const interval = setInterval(fetchLiveData, 1000);
      return () => clearInterval(interval);
    }
  }, [isConnected, connectionType]);

  const fetchLiveData = async () => {
    try {
      let data;
      if (connectionType === 'Bluetooth') {
        data = await bluetoothService.getLiveData();
      } else {
        data = await wifiOBD2Service.getLiveData();
      }

      setLiveData({
        speed: data.speed || 0,
        rpm: data.rpm || 0,
        temperature: data.temperature || 0,
        fuel: data.fuel || 100,
        voltage: data.voltage || 12.5,
        engineLoad: data.engineLoad || 0,
        throttlePosition: data.throttlePosition || 0,
        intakeAirTemp: data.intakeAirTemp || 25,
        tripDistance: liveData.tripDistance || 0,
      });
      setDataUpdateTime(new Date());
    } catch (error) {
      console.error('Error fetching live data:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchLiveData();
    setRefreshing(false);
  };

  const startAccelerationTest = async () => {
    if (liveData.speed > 5) {
      Alert.alert('Warning', 'Vehicle must be stopped or nearly stopped to start 0-100 test');
      return;
    }

    setAccelerationInProgress(true);
    const startTime = Date.now();
    let maxSpeed = 0;
    let reachedTarget = false;

    const accelerationInterval = setInterval(() => {
      if (liveData.speed >= 100) {
        reachedTarget = true;
        clearInterval(accelerationInterval);
        const time = ((Date.now() - startTime) / 1000).toFixed(2);
        setAcceleration0to100(parseFloat(time));
        setPerformanceData({
          ...performanceData,
          acceleration0to100: parseFloat(time),
          maxSpeed: Math.max(maxSpeed, liveData.speed),
        });
        Alert.alert('Test Complete', `0-100 km/h: ${time}s`);
        setAccelerationInProgress(false);
      }
    }, 100);

    // Stop after 30 seconds regardless
    setTimeout(() => {
      clearInterval(accelerationInterval);
      if (!reachedTarget) {
        const time = 30;
        Alert.alert('Test Timeout', `Reached ${liveData.speed.toFixed(0)} km/h in ${time}s`);
      }
      setAccelerationInProgress(false);
    }, 30000);
  };

  if (!isConnected) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notConnectedContainer}>
          <Text style={styles.notConnectedIcon}>📡</Text>
          <Text style={styles.notConnectedTitle}>Not Connected</Text>
          <Text style={styles.notConnectedText}>
            Please connect to an OBD2 device to view live data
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
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={Colors.primary}
            />
          }
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.backButton}>← Back</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Live Dashboard</Text>
            <View style={styles.updateTime}>
              <Text style={styles.updateTimeText}>
                {dataUpdateTime?.toLocaleTimeString()}
              </Text>
            </View>
          </View>

          {/* Primary Gauges */}
          <View style={styles.primaryGaugesContainer}>
            <View style={styles.gaugeColumn}>
              <SpeedGauge speed={liveData.speed} maxSpeed={200} />
            </View>
            <View style={styles.gaugeColumn}>
              <RPMGauge rpm={liveData.rpm} maxRPM={8000} />
            </View>
          </View>

          {/* Secondary Gauges */}
          <View style={styles.secondaryGaugesContainer}>
            <TemperatureGauge temperature={liveData.temperature} />
            <FuelGauge fuel={liveData.fuel} />
            <BatteryVoltageGauge voltage={liveData.voltage} />
          </View>

          {/* Engine Data Grid */}
          <View style={styles.dataSection}>
            <Text style={styles.sectionTitle}>Engine Data</Text>
            <View style={styles.dataGrid}>
              <DataCard
                title="Engine Load"
                value={liveData.engineLoad.toFixed(0)}
                unit="%"
              />
              <DataCard
                title="Throttle Position"
                value={liveData.throttlePosition.toFixed(0)}
                unit="%"
              />
            </View>
            <View style={styles.dataGrid}>
              <DataCard
                title="Intake Air Temp"
                value={liveData.intakeAirTemp.toFixed(0)}
                unit="°C"
              />
              <DataCard
                title="Trip Distance"
                value={liveData.tripDistance.toFixed(1)}
                unit="km"
              />
            </View>
          </View>

          {/* Performance Section */}
          <View style={styles.dataSection}>
            <Text style={styles.sectionTitle}>Performance Test</Text>
            <Button
              label={accelerationInProgress ? 'Test In Progress...' : 'Start 0-100 km/h Test'}
              onPress={startAccelerationTest}
              variant={accelerationInProgress ? 'secondary' : 'primary'}
              disabled={accelerationInProgress || liveData.speed > 5}
              loading={accelerationInProgress}
            />
            {acceleration0to100 && (
              <View style={styles.resultCard}>
                <Text style={styles.resultLabel}>0-100 km/h Time</Text>
                <Text style={styles.resultValue}>{acceleration0to100}s</Text>
              </View>
            )}
          </View>

          {/* Trip Summary */}
          <View style={styles.dataSection}>
            <Text style={styles.sectionTitle}>Trip Summary</Text>
            <View style={styles.tripCard}>
              <View style={styles.tripItem}>
                <Text style={styles.tripLabel}>Max Speed</Text>
                <Text style={styles.tripValue}>
                  {performanceData.maxSpeed?.toFixed(0) || '--'} km/h
                </Text>
              </View>
              <View style={styles.tripItem}>
                <Text style={styles.tripLabel}>Distance</Text>
                <Text style={styles.tripValue}>
                  {liveData.tripDistance?.toFixed(1) || '0.0'} km
                </Text>
              </View>
              <View style={styles.tripItem}>
                <Text style={styles.tripLabel}>Fuel Used</Text>
                <Text style={styles.tripValue}>
                  {performanceData.fuelConsumption?.toFixed(2) || '--'} L
                </Text>
              </View>
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.actionButtons}>
            <Button
              label="Reset Trip"
              onPress={() => {
                setPerformanceData({
                  ...performanceData,
                  maxSpeed: 0,
                });
                setLiveData({
                  ...liveData,
                  tripDistance: 0,
                });
                Alert.alert('Reset', 'Trip data reset');
              }}
              variant="secondary"
            />
            <Button
              label="Diagnostics"
              onPress={() => navigation.navigate('Diagnostics')}
              variant="primary"
            />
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
  updateTime: {
    backgroundColor: Colors.cardBg,
    paddingHorizontal: Sizes.md,
    paddingVertical: Sizes.sm,
    borderRadius: Sizes.radiusSm,
  },
  updateTimeText: {
    color: Colors.secondary,
    fontSize: Sizes.fontSm,
  },
  primaryGaugesContainer: {
    flexDirection: 'row',
    marginVertical: Sizes.lg,
    gap: Sizes.md,
  },
  gaugeColumn: {
    flex: 1,
  },
  secondaryGaugesContainer: {
    marginVertical: Sizes.lg,
  },
  dataSection: {
    marginVertical: Sizes.lg,
  },
  sectionTitle: {
    color: Colors.primary,
    fontSize: Sizes.fontLg,
    fontWeight: 'bold',
    marginBottom: Sizes.lg,
  },
  dataGrid: {
    flexDirection: 'row',
    gap: Sizes.md,
    marginBottom: Sizes.md,
  },
  resultCard: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    marginTop: Sizes.lg,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: Colors.secondary,
    ...Shadows.medium,
  },
  resultLabel: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontMd,
    marginBottom: Sizes.md,
  },
  resultValue: {
    color: Colors.secondary,
    fontSize: Sizes.fontHuge,
    fontWeight: 'bold',
  },
  tripCard: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    flexDirection: 'row',
    justifyContent: 'space-around',
    ...Shadows.medium,
  },
  tripItem: {
    alignItems: 'center',
  },
  tripLabel: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
    marginBottom: Sizes.md,
  },
  tripValue: {
    color: Colors.primary,
    fontSize: Sizes.fontLg,
    fontWeight: 'bold',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: Sizes.md,
    marginVertical: Sizes.lg,
  },
});

export default DashboardScreen;
