export const Colors = {
  // Primary Colors
  primary: '#00D4FF',      // Neon cyan
  secondary: '#00FF88',    // Neon green
  tertiary: '#FF006E',     // Hot pink
  accent: '#FFD60A',       // Bright yellow
  
  // Background Colors
  darkBg: '#0A0E27',       // Very dark navy
  cardBg: '#1A1E3F',       // Dark blue-gray
  surfaceBg: '#151932',    // Darker navy
  
  // Text Colors
  textPrimary: '#FFFFFF',
  textSecondary: '#A0AEC0',
  textTertiary: '#718096',
  
  // Status Colors
  success: '#00FF88',
  warning: '#FFD60A',
  critical: '#FF006E',
  info: '#00D4FF',
  error: '#FF4444',
  
  // Gauge Colors
  gaugeGood: '#00FF88',
  gaugeWarning: '#FFD60A',
  gaugeCritical: '#FF006E',
  
  // Transparency
  overlay: 'rgba(10, 14, 39, 0.8)',
  shadow: 'rgba(0, 0, 0, 0.5)',
};

export const Sizes = {
  // Spacing
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  
  // Font Sizes
  fontXs: 12,
  fontSm: 14,
  fontMd: 16,
  fontLg: 18,
  fontXl: 24,
  fontXxl: 32,
  fontHuge: 48,
  
  // Border Radius
  radiusSm: 8,
  radiusMd: 12,
  radiusLg: 16,
  radiusXl: 20,
  radiusRound: 50,
};

export const Shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  glow: {
    shadowColor: '#00D4FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 8,
  },
};

export const FontWeights = {
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
};

export default {
  Colors,
  Sizes,
  Shadows,
  FontWeights,
};
