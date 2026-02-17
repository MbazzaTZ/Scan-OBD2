import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Sizes, Shadows } from '../styles/theme';
import { Button } from '../components/UIComponents';
import { useOBD2 } from '../context/OBD2Context';

export const SettingsScreen = ({ navigation }) => {
  const { settings, saveSettings, cars, deleteCar } = useOBD2();
  const [soundAlerts, setSoundAlerts] = useState(settings.soundAlerts);
  const [voiceAlerts, setVoiceAlerts] = useState(settings.voiceAlerts);
  const [autoConnect, setAutoConnect] = useState(settings.autoConnect);
  const [autoReconnect, setAutoReconnect] = useState(settings.autoReconnect);
  const [units, setUnits] = useState(settings.units);
  const [temperatureUnit, setTemperatureUnit] = useState(settings.temperatureUnit);

  const handleSoundAlerts = async (value) => {
    setSoundAlerts(value);
    await saveSettings({
      ...settings,
      soundAlerts: value,
    });
  };

  const handleVoiceAlerts = async (value) => {
    setVoiceAlerts(value);
    await saveSettings({
      ...settings,
      voiceAlerts: value,
    });
  };

  const handleAutoConnect = async (value) => {
    setAutoConnect(value);
    await saveSettings({
      ...settings,
      autoConnect: value,
    });
  };

  const handleAutoReconnect = async (value) => {
    setAutoReconnect(value);
    await saveSettings({
      ...settings,
      autoReconnect: value,
    });
  };

  const handleUnitsChange = async (newUnits) => {
    setUnits(newUnits);
    await saveSettings({
      ...settings,
      units: newUnits,
    });
  };

  const handleTemperatureUnitChange = async (unit) => {
    setTemperatureUnit(unit);
    await saveSettings({
      ...settings,
      temperatureUnit: unit,
    });
  };

  const handleDeleteCar = (carId, carModel) => {
    Alert.alert(
      'Delete Car',
      `Are you sure you want to delete ${carModel}? This action cannot be undone.`,
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Delete',
          onPress: () => {
            deleteCar(carId);
            Alert.alert('Success', 'Car deleted successfully');
          },
          style: 'destructive',
        },
      ]
    );
  };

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
            <Text style={styles.title}>Settings</Text>
            <View style={{ width: 40 }} />
          </View>

          {/* Alerts Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🔊 Alerts</Text>

            <View style={styles.settingItem}>
              <View style={styles.settingLabel}>
                <Text style={styles.settingTitle}>Sound Alerts</Text>
                <Text style={styles.settingDescription}>
                  Play sound for warnings and errors
                </Text>
              </View>
              <Switch
                value={soundAlerts}
                onValueChange={handleSoundAlerts}
                trackColor={{ false: Colors.surfaceBg, true: Colors.secondary }}
                thumbColor={soundAlerts ? Colors.secondary : Colors.textSecondary}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLabel}>
                <Text style={styles.settingTitle}>Voice Alerts</Text>
                <Text style={styles.settingDescription}>
                  Speak alerts using text-to-speech
                </Text>
              </View>
              <Switch
                value={voiceAlerts}
                onValueChange={handleVoiceAlerts}
                trackColor={{ false: Colors.surfaceBg, true: Colors.secondary }}
                thumbColor={voiceAlerts ? Colors.secondary : Colors.textSecondary}
              />
            </View>
          </View>

          {/* Connection Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📡 Connection</Text>

            <View style={styles.settingItem}>
              <View style={styles.settingLabel}>
                <Text style={styles.settingTitle}>Auto Connect</Text>
                <Text style={styles.settingDescription}>
                  Automatically connect on app start
                </Text>
              </View>
              <Switch
                value={autoConnect}
                onValueChange={handleAutoConnect}
                trackColor={{ false: Colors.surfaceBg, true: Colors.secondary }}
                thumbColor={autoConnect ? Colors.secondary : Colors.textSecondary}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLabel}>
                <Text style={styles.settingTitle}>Auto Reconnect</Text>
                <Text style={styles.settingDescription}>
                  Reconnect if connection is lost
                </Text>
              </View>
              <Switch
                value={autoReconnect}
                onValueChange={handleAutoReconnect}
                trackColor={{ false: Colors.surfaceBg, true: Colors.secondary }}
                thumbColor={autoReconnect ? Colors.secondary : Colors.textSecondary}
              />
            </View>
          </View>

          {/* Units Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📏 Units</Text>

            <View style={styles.unitSelector}>
              <TouchableOpacity
                style={[
                  styles.unitButton,
                  units === 'metric' && styles.unitButtonActive,
                ]}
                onPress={() => handleUnitsChange('metric')}
              >
                <Text style={styles.unitButtonText}>Metric (km/h, °C)</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.unitButton,
                  units === 'imperial' && styles.unitButtonActive,
                ]}
                onPress={() => handleUnitsChange('imperial')}
              >
                <Text style={styles.unitButtonText}>Imperial (mph, °F)</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.temperatureSelector}>
              <Text style={styles.settingTitle}>Temperature Unit</Text>
              <View style={styles.tempButtonGroup}>
                <TouchableOpacity
                  style={[
                    styles.tempButton,
                    temperatureUnit === 'C' && styles.tempButtonActive,
                  ]}
                  onPress={() => handleTemperatureUnitChange('C')}
                >
                  <Text style={styles.tempButtonText}>°C Celsius</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.tempButton,
                    temperatureUnit === 'F' && styles.tempButtonActive,
                  ]}
                  onPress={() => handleTemperatureUnitChange('F')}
                >
                  <Text style={styles.tempButtonText}>°F Fahrenheit</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Vehicles Section */}
          {cars.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🚗 My Vehicles</Text>

              {cars.map((car) => (
                <View key={car.id} style={styles.carItem}>
                  <View>
                    <Text style={styles.carModel}>{car.model}</Text>
                    <Text style={styles.carYear}>{car.year}</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => handleDeleteCar(car.id, car.model)}
                    style={styles.deleteButton}
                  >
                    <Text style={styles.deleteButtonText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          {/* About Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>ℹ️ About</Text>

            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>App Version</Text>
                <Text style={styles.infoValue}>1.0.0</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Build Number</Text>
                <Text style={styles.infoValue}>1</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>OBD2 Protocol</Text>
                <Text style={styles.infoValue}>v2.1</Text>
              </View>
            </View>
          </View>

          {/* Help Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>❓ Help & Support</Text>

            <Button
              label="View Help Guide"
              onPress={() => Alert.alert('Help', 'Help guide coming soon!')}
            />
            <Button
              label="Report a Bug"
              onPress={() => Alert.alert('Bug Report', 'Bug reporting feature coming soon!')}
              variant="secondary"
            />
            <Button
              label="Privacy Policy"
              onPress={() =>
                Alert.alert('Privacy', 'Privacy policy content coming soon!')
              }
              variant="secondary"
            />
          </View>

          {/* Danger Zone */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>⚠️ Danger Zone</Text>

            <Button
              label="Clear All Data"
              onPress={() =>
                Alert.alert(
                  'Clear Data',
                  'This will delete all scan history and settings. This action cannot be undone.',
                  [
                    { text: 'Cancel' },
                    { text: 'Delete All', style: 'destructive', onPress: () => {} },
                  ]
                )
              }
              variant="danger"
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
  section: {
    marginVertical: Sizes.lg,
  },
  sectionTitle: {
    color: Colors.primary,
    fontSize: Sizes.fontLg,
    fontWeight: 'bold',
    marginBottom: Sizes.lg,
  },
  settingItem: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    marginBottom: Sizes.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...Shadows.medium,
  },
  settingLabel: {
    flex: 1,
  },
  settingTitle: {
    color: Colors.textPrimary,
    fontSize: Sizes.fontMd,
    fontWeight: '600',
  },
  settingDescription: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
    marginTop: Sizes.sm,
  },
  unitSelector: {
    gap: Sizes.md,
  },
  unitButton: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    borderWidth: 2,
    borderColor: Colors.primary,
    opacity: 0.3,
    alignItems: 'center',
  },
  unitButtonActive: {
    opacity: 1,
    borderColor: Colors.secondary,
    backgroundColor: Colors.secondary,
  },
  unitButtonText: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  temperatureSelector: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    marginTop: Sizes.md,
  },
  tempButtonGroup: {
    flexDirection: 'row',
    gap: Sizes.md,
    marginTop: Sizes.lg,
  },
  tempButton: {
    flex: 1,
    paddingVertical: Sizes.md,
    paddingHorizontal: Sizes.md,
    borderRadius: Sizes.radiusSm,
    borderWidth: 2,
    borderColor: Colors.primary,
    opacity: 0.3,
    alignItems: 'center',
  },
  tempButtonActive: {
    opacity: 1,
    borderColor: Colors.secondary,
    backgroundColor: Colors.secondary,
  },
  tempButtonText: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  carItem: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    marginBottom: Sizes.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...Shadows.medium,
  },
  carModel: {
    color: Colors.textPrimary,
    fontSize: Sizes.fontMd,
    fontWeight: '600',
  },
  carYear: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
    marginTop: Sizes.sm,
  },
  deleteButton: {
    paddingHorizontal: Sizes.lg,
    paddingVertical: Sizes.sm,
    backgroundColor: Colors.critical,
    borderRadius: Sizes.radiusSm,
  },
  deleteButtonText: {
    color: Colors.darkBg,
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    ...Shadows.medium,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Sizes.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.primary,
    opacity: 0.2,
  },
  infoLabel: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontMd,
  },
  infoValue: {
    color: Colors.primary,
    fontSize: Sizes.fontMd,
    fontWeight: 'bold',
  },
});

export default SettingsScreen;
