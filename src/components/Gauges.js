import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import Svg, { Circle, Path, Text as SvgText } from 'react-native-svg';
import { Colors, Sizes } from '../styles/theme';

export const SpeedGauge = ({ speed = 0, maxSpeed = 200 }) => {
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(rotation, {
      toValue: (speed / maxSpeed) * 240 - 120,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [speed, maxSpeed, rotation]);

  return (
    <View style={styles.gaugeContainer}>
      <Svg width={280} height={280} viewBox="0 0 280 280">
        {/* Gauge background */}
        <Circle cx="140" cy="140" r="130" fill={Colors.cardBg} stroke={Colors.primary} strokeWidth="2" opacity="0.3" />
        
        {/* Speed zones */}
        <Path d="M 140 10 A 130 130 0 0 1 250 140" stroke={Colors.success} strokeWidth="8" fill="none" />
        <Path d="M 250 140 A 130 130 0 0 1 140 270" stroke={Colors.accent} strokeWidth="8" fill="none" />
        <Path d="M 140 270 A 130 130 0 0 1 30 140" stroke={Colors.critical} strokeWidth="8" fill="none" />
        
        {/* Center circle */}
        <Circle cx="140" cy="140" r="15" fill={Colors.primary} />
      </Svg>

      <Animated.View style={[
        styles.needleContainer,
        {
          transform: [
            {
              rotate: rotation.interpolate({
                inputRange: [-120, 120],
                outputRange: ['-120deg', '120deg'],
              }),
            },
          ],
        },
      ]}>
        <View style={styles.needle} />
      </Animated.View>

      <View style={styles.speedDisplay}>
        <Text style={styles.speedValue}>{speed.toFixed(0)}</Text>
        <Text style={styles.speedUnit}>km/h</Text>
      </View>
    </View>
  );
};

export const RPMGauge = ({ rpm = 0, maxRPM = 8000 }) => {
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(rotation, {
      toValue: (rpm / maxRPM) * 240 - 120,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [rpm, maxRPM, rotation]);

  const rpmPercentage = (rpm / maxRPM) * 100;
  let color = Colors.success;
  if (rpmPercentage > 70) color = Colors.critical;
  else if (rpmPercentage > 50) color = Colors.accent;

  return (
    <View style={styles.gaugeContainer}>
      <Svg width={240} height={240} viewBox="0 0 240 240">
        <Circle cx="120" cy="120" r="110" fill={Colors.cardBg} stroke={Colors.primary} strokeWidth="2" opacity="0.3" />
        
        {/* RPM zones */}
        <Path d="M 120 10 A 110 110 0 0 1 210 120" stroke={Colors.success} strokeWidth="6" fill="none" />
        <Path d="M 210 120 A 110 110 0 0 1 120 230" stroke={Colors.accent} strokeWidth="6" fill="none" />
        <Path d="M 120 230 A 110 110 0 0 1 30 120" stroke={Colors.critical} strokeWidth="6" fill="none" />
        
        <Circle cx="120" cy="120" r="10" fill={color} />
      </Svg>

      <Animated.View style={[
        styles.needleContainer,
        {
          transform: [
            {
              rotate: rotation.interpolate({
                inputRange: [-120, 120],
                outputRange: ['-120deg', '120deg'],
              }),
            },
          ],
        },
      ]}>
        <View style={[styles.needle, { backgroundColor: color }]} />
      </Animated.View>

      <View style={styles.rpmDisplay}>
        <Text style={styles.rpmValue}>{(rpm / 1000).toFixed(1)}k</Text>
        <Text style={styles.rpmUnit}>RPM</Text>
      </View>
    </View>
  );
};

export const TemperatureGauge = ({ temperature = 0 }) => {
  let color = Colors.success;
  if (temperature > 100) color = Colors.critical;
  else if (temperature > 90) color = Colors.accent;

  return (
    <View style={styles.linearGaugeContainer}>
      <View style={styles.gaugeLabel}>
        <Text style={styles.gaugeLabelText}>Engine Temperature</Text>
        <Text style={[styles.gaugeValue, { color }]}>{temperature.toFixed(0)}°C</Text>
      </View>
      
      <View style={styles.linearGaugeBar}>
        <View style={[
          styles.linearGaugeFill,
          {
            width: `${Math.min((temperature / 120) * 100, 100)}%`,
            backgroundColor: color,
          },
        ]} />
      </View>

      <View style={styles.gaugeScaleLabels}>
        <Text style={styles.scaleLabel}>0°C</Text>
        <Text style={styles.scaleLabel}>60°C</Text>
        <Text style={styles.scaleLabel}>120°C</Text>
      </View>
    </View>
  );
};

export const FuelGauge = ({ fuel = 50 }) => {
  let color = Colors.success;
  if (fuel < 20) color = Colors.critical;
  else if (fuel < 40) color = Colors.accent;

  return (
    <View style={styles.linearGaugeContainer}>
      <View style={styles.gaugeLabel}>
        <Text style={styles.gaugeLabelText}>Fuel Level</Text>
        <Text style={[styles.gaugeValue, { color }]}>{fuel.toFixed(0)}%</Text>
      </View>
      
      <View style={styles.linearGaugeBar}>
        <View style={[
          styles.linearGaugeFill,
          {
            width: `${fuel}%`,
            backgroundColor: color,
          },
        ]} />
      </View>

      <View style={styles.gaugeScaleLabels}>
        <Text style={styles.scaleLabel}>Empty</Text>
        <Text style={styles.scaleLabel}>Half</Text>
        <Text style={styles.scaleLabel}>Full</Text>
      </View>
    </View>
  );
};

export const BatteryVoltageGauge = ({ voltage = 12.5 }) => {
  let color = Colors.success;
  if (voltage < 11.5) color = Colors.critical;
  else if (voltage < 12.0) color = Colors.accent;

  return (
    <View style={styles.linearGaugeContainer}>
      <View style={styles.gaugeLabel}>
        <Text style={styles.gaugeLabelText}>Battery Voltage</Text>
        <Text style={[styles.gaugeValue, { color }]}>{voltage.toFixed(2)}V</Text>
      </View>
      
      <View style={styles.linearGaugeBar}>
        <View style={[
          styles.linearGaugeFill,
          {
            width: `${Math.min(((voltage - 10) / 5) * 100, 100)}%`,
            backgroundColor: color,
          },
        ]} />
      </View>

      <View style={styles.gaugeScaleLabels}>
        <Text style={styles.scaleLabel}>10V</Text>
        <Text style={styles.scaleLabel}>12.5V</Text>
        <Text style={styles.scaleLabel}>15V</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  gaugeContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: Sizes.lg,
    position: 'relative',
    height: 300,
  },
  needleContainer: {
    position: 'absolute',
    width: 120,
    height: 120,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  needle: {
    width: 4,
    height: 80,
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  speedDisplay: {
    position: 'absolute',
    bottom: 30,
    alignItems: 'center',
  },
  speedValue: {
    color: Colors.primary,
    fontSize: 48,
    fontWeight: 'bold',
  },
  speedUnit: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontMd,
  },
  rpmDisplay: {
    position: 'absolute',
    bottom: 20,
    alignItems: 'center',
  },
  rpmValue: {
    color: Colors.primary,
    fontSize: 36,
    fontWeight: 'bold',
  },
  rpmUnit: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
  },
  linearGaugeContainer: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    marginVertical: Sizes.md,
  },
  gaugeLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Sizes.md,
  },
  gaugeLabelText: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontMd,
  },
  gaugeValue: {
    fontSize: Sizes.fontXl,
    fontWeight: 'bold',
  },
  linearGaugeBar: {
    backgroundColor: Colors.surfaceBg,
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
    marginVertical: Sizes.md,
  },
  linearGaugeFill: {
    height: '100%',
    borderRadius: 6,
  },
  gaugeScaleLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  scaleLabel: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
  },
});
