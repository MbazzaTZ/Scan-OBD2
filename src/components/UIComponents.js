import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Colors, Sizes } from '../styles/theme';

export const Button = ({ 
  label, 
  onPress, 
  variant = 'primary', 
  size = 'medium',
  disabled = false,
  loading = false,
  style,
}) => {
  const getBackgroundColor = () => {
    if (disabled) return Colors.textSecondary;
    switch (variant) {
      case 'secondary':
        return Colors.secondary;
      case 'danger':
        return Colors.tertiary;
      case 'success':
        return Colors.success;
      default:
        return Colors.primary;
    }
  };

  const getPadding = () => {
    switch (size) {
      case 'small':
        return { paddingHorizontal: Sizes.md, paddingVertical: Sizes.sm };
      case 'large':
        return { paddingHorizontal: Sizes.xxl, paddingVertical: Sizes.lg };
      default:
        return { paddingHorizontal: Sizes.xl, paddingVertical: Sizes.md };
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.button,
        { backgroundColor: getBackgroundColor(), ...getPadding() },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={Colors.darkBg} size="small" />
      ) : (
        <Text style={styles.buttonText}>{label}</Text>
      )}
    </TouchableOpacity>
  );
};

export const GaugeCard = ({ label, value, unit, max = 100, color = Colors.primary }) => {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <View style={styles.gaugeCard}>
      <Text style={styles.gaugeLabel}>{label}</Text>
      <View style={styles.gaugeContainer}>
        <View style={[
          styles.gaugeBar,
          {
            width: `${percentage}%`,
            backgroundColor: color,
          },
        ]} />
      </View>
      <Text style={styles.gaugeValue}>
        {value.toFixed(1)} {unit}
      </Text>
    </View>
  );
};

export const StatusIndicator = ({ status, label }) => {
  const getColor = () => {
    switch (status) {
      case 'connected':
        return Colors.success;
      case 'connecting':
        return Colors.accent;
      case 'disconnected':
        return Colors.critical;
      default:
        return Colors.textSecondary;
    }
  };

  return (
    <View style={[styles.statusIndicator, { borderColor: getColor() }]}>
      <View style={[styles.statusDot, { backgroundColor: getColor() }]} />
      <Text style={styles.statusLabel}>{label}</Text>
    </View>
  );
};

export const DataCard = ({ title, value, unit, icon }) => (
  <View style={styles.dataCard}>
    <Text style={styles.dataLabel}>{title}</Text>
    <View style={styles.dataValueContainer}>
      <Text style={styles.dataValue}>{value}</Text>
      <Text style={styles.dataUnit}>{unit}</Text>
    </View>
  </View>
);

export const FaultCodeBadge = ({ code, severity }) => {
  const getSeverityColor = () => {
    switch (severity) {
      case 'critical':
        return Colors.critical;
      case 'warning':
        return Colors.accent;
      default:
        return Colors.success;
    }
  };

  return (
    <View style={[styles.faultBadge, { borderColor: getSeverityColor() }]}>
      <Text style={[styles.faultCode, { color: getSeverityColor() }]}>{code}</Text>
    </View>
  );
};

export const ConnectionStatus = ({ isConnected, type }) => (
  <View style={[
    styles.connectionStatus,
    { backgroundColor: isConnected ? Colors.success : Colors.critical }
  ]}>
    <View style={styles.statusPulse} />
    <Text style={styles.connectionText}>
      {isConnected ? `Connected via ${type}` : 'Not Connected'}
    </Text>
  </View>
);

export const LoadingOverlay = ({ visible }) => {
  if (!visible) return null;

  return (
    <View style={styles.loadingOverlay}>
      <ActivityIndicator size="large" color={Colors.primary} />
      <Text style={styles.loadingText}>Scanning...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: Sizes.radiusMd,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: Sizes.sm,
  },
  buttonText: {
    color: Colors.darkBg,
    fontWeight: 'bold',
    fontSize: Sizes.fontMd,
  },
  gaugeCard: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    marginVertical: Sizes.md,
  },
  gaugeLabel: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
    marginBottom: Sizes.sm,
  },
  gaugeContainer: {
    backgroundColor: Colors.surfaceBg,
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginVertical: Sizes.md,
  },
  gaugeBar: {
    height: '100%',
    borderRadius: 4,
  },
  gaugeValue: {
    color: Colors.textPrimary,
    fontSize: Sizes.fontLg,
    fontWeight: 'bold',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: Sizes.radiusMd,
    paddingHorizontal: Sizes.md,
    paddingVertical: Sizes.sm,
    marginVertical: Sizes.md,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Sizes.md,
  },
  statusLabel: {
    color: Colors.textPrimary,
    fontSize: Sizes.fontMd,
  },
  dataCard: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.md,
    marginVertical: Sizes.sm,
    flex: 1,
  },
  dataLabel: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
  },
  dataValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: Sizes.md,
  },
  dataValue: {
    color: Colors.primary,
    fontSize: Sizes.fontXl,
    fontWeight: 'bold',
  },
  dataUnit: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontMd,
    marginLeft: Sizes.sm,
  },
  faultBadge: {
    borderWidth: 2,
    borderRadius: Sizes.radiusSm,
    paddingHorizontal: Sizes.md,
    paddingVertical: Sizes.sm,
    marginHorizontal: Sizes.sm,
    marginVertical: Sizes.sm,
  },
  faultCode: {
    fontWeight: 'bold',
    fontSize: Sizes.fontMd,
  },
  connectionStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Sizes.lg,
    paddingVertical: Sizes.md,
    borderRadius: Sizes.radiusMd,
    marginVertical: Sizes.md,
  },
  statusPulse: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.darkBg,
    marginRight: Sizes.md,
  },
  connectionText: {
    color: Colors.darkBg,
    fontWeight: 'bold',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  loadingText: {
    color: Colors.primary,
    marginTop: Sizes.lg,
    fontSize: Sizes.fontMd,
  },
});
