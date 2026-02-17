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
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Sizes, Shadows } from '../styles/theme';
import { Button, DataCard, ConnectionStatus } from '../components/UIComponents';
import { useOBD2 } from '../context/OBD2Context';

export const HomeScreen = ({ navigation }) => {
  const { 
    isConnected, 
    connectionType,
    cars,
    selectedCar,
    setSelectedCar,
    liveData,
    vehicleHealth,
    addCar,
  } = useOBD2();

  const [showCarList, setShowCarList] = useState(false);

  const handleAddCar = () => {
    Alert.prompt(
      'Add New Car',
      'Enter your car model (e.g., Toyota Harrier)',
      [
        {
          text: 'Cancel',
          onPress: () => {},
          style: 'cancel',
        },
        {
          text: 'Add',
          onPress: (model) => {
            if (model) {
              addCar({
                model,
                brand: model.split(' ')[0],
                year: new Date().getFullYear(),
              });
              Alert.alert('Success', 'Car added successfully!');
            }
          },
        },
      ],
      'plain-text'
    );
  };

  const renderCarItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.carItem, selectedCar?.id === item.id && styles.carItemActive]}
      onPress={() => {
        setSelectedCar(item);
        setShowCarList(false);
      }}
    >
      <Text style={styles.carItemModel}>{item.model}</Text>
      <Text style={styles.carItemYear}>{item.year}</Text>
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
            <View>
              <Text style={styles.greeting}>Welcome</Text>
              <Text style={styles.carName}>
                {selectedCar?.model || 'Select your car'}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.carSelector}
              onPress={() => setShowCarList(!showCarList)}
            >
              <Text style={styles.carSelectorText}>🚗</Text>
            </TouchableOpacity>
          </View>

          {/* Car List Dropdown */}
          {showCarList && (
            <View style={styles.carListContainer}>
              <FlatList
                data={cars}
                renderItem={renderCarItem}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
              />
              <TouchableOpacity style={styles.addCarButton} onPress={handleAddCar}>
                <Text style={styles.addCarText}>+ Add New Car</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Connection Status */}
          <ConnectionStatus 
            isConnected={isConnected} 
            type={connectionType || 'Bluetooth'}
          />

          {/* Quick Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[styles.actionButton, styles.actionButtonConnect]}
              onPress={() => navigation.navigate('Connect')}
            >
              <Text style={styles.actionButtonIcon}>📡</Text>
              <Text style={styles.actionButtonLabel}>Connect</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.actionButtonDiagnose]}
              onPress={() => navigation.navigate('Diagnostics')}
            >
              <Text style={styles.actionButtonIcon}>🔧</Text>
              <Text style={styles.actionButtonLabel}>Diagnose</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.actionButtonLive]}
              onPress={() => navigation.navigate('Dashboard')}
            >
              <Text style={styles.actionButtonIcon}>📊</Text>
              <Text style={styles.actionButtonLabel}>Live Data</Text>
            </TouchableOpacity>
          </View>

          {/* Vehicle Health Status */}
          {selectedCar && (
            <View style={styles.healthSection}>
              <Text style={styles.sectionTitle}>Vehicle Health</Text>
              <View style={styles.healthGrid}>
                <DataCard
                  title="Engine"
                  value={vehicleHealth.engineHealth.toFixed(0)}
                  unit="%"
                />
                <DataCard
                  title="Battery"
                  value={vehicleHealth.batteryStatus}
                  unit=""
                />
              </View>
              <View style={styles.healthGrid}>
                <DataCard
                  title="Sensors"
                  value={vehicleHealth.sensorStatus}
                  unit=""
                />
                <DataCard
                  title="Overall"
                  value={vehicleHealth.overallHealth.toFixed(0)}
                  unit="%"
                />
              </View>
            </View>
          )}

          {/* Live Data Preview */}
          {isConnected && (
            <View style={styles.liveDataSection}>
              <Text style={styles.sectionTitle}>Live Data Preview</Text>
              <View style={styles.dataGrid}>
                <DataCard
                  title="Speed"
                  value={liveData.speed.toFixed(0)}
                  unit="km/h"
                />
                <DataCard
                  title="RPM"
                  value={(liveData.rpm / 1000).toFixed(1)}
                  unit="k"
                />
              </View>
              <View style={styles.dataGrid}>
                <DataCard
                  title="Temp"
                  value={liveData.temperature.toFixed(0)}
                  unit="°C"
                />
                <DataCard
                  title="Fuel"
                  value={liveData.fuel.toFixed(0)}
                  unit="%"
                />
              </View>
            </View>
          )}

          {/* Quick Actions */}
          <View style={styles.quickActionsSection}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <Button
              label="View Reports"
              onPress={() => navigation.navigate('Report')}
              variant="secondary"
            />
            <Button
              label="Settings"
              onPress={() => navigation.navigate('Settings')}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Sizes.xl,
  },
  greeting: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontMd,
  },
  carName: {
    color: Colors.primary,
    fontSize: Sizes.fontXl,
    fontWeight: 'bold',
    marginTop: Sizes.sm,
  },
  carSelector: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.cardBg,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.medium,
  },
  carSelectorText: {
    fontSize: 24,
  },
  carListContainer: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    marginBottom: Sizes.lg,
    ...Shadows.medium,
  },
  carItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Sizes.md,
    paddingHorizontal: Sizes.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.primary,
    opacity: 0.2,
  },
  carItemActive: {
    backgroundColor: Colors.surfaceBg,
    opacity: 1,
    borderRadius: Sizes.radiusSm,
    borderBottomColor: Colors.primary,
  },
  carItemModel: {
    color: Colors.textPrimary,
    fontSize: Sizes.fontMd,
    fontWeight: '600',
  },
  carItemYear: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
  },
  addCarButton: {
    paddingVertical: Sizes.md,
    paddingHorizontal: Sizes.md,
    marginTop: Sizes.md,
    borderTopWidth: 1,
    borderTopColor: Colors.primary,
    opacity: 0.3,
  },
  addCarText: {
    color: Colors.secondary,
    fontSize: Sizes.fontMd,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: Sizes.xl,
    gap: Sizes.md,
  },
  actionButton: {
    flex: 1,
    paddingVertical: Sizes.lg,
    borderRadius: Sizes.radiusMd,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.medium,
  },
  actionButtonConnect: {
    backgroundColor: Colors.primary,
    opacity: 0.2,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  actionButtonDiagnose: {
    backgroundColor: Colors.secondary,
    opacity: 0.2,
    borderWidth: 1,
    borderColor: Colors.secondary,
  },
  actionButtonLive: {
    backgroundColor: Colors.tertiary,
    opacity: 0.2,
    borderWidth: 1,
    borderColor: Colors.tertiary,
  },
  actionButtonIcon: {
    fontSize: 24,
    marginBottom: Sizes.sm,
  },
  actionButtonLabel: {
    color: Colors.textPrimary,
    fontWeight: '600',
    fontSize: Sizes.fontSm,
  },
  sectionTitle: {
    color: Colors.primary,
    fontSize: Sizes.fontLg,
    fontWeight: 'bold',
    marginBottom: Sizes.lg,
  },
  healthSection: {
    marginVertical: Sizes.lg,
  },
  liveDataSection: {
    marginVertical: Sizes.lg,
  },
  healthGrid: {
    flexDirection: 'row',
    gap: Sizes.md,
    marginBottom: Sizes.md,
  },
  dataGrid: {
    flexDirection: 'row',
    gap: Sizes.md,
    marginBottom: Sizes.md,
  },
  quickActionsSection: {
    marginTop: Sizes.xl,
  },
});

export default HomeScreen;
