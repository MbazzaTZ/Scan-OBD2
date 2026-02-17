import React, { useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Animated,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Sizes } from '../styles/theme';

const { width, height } = Dimensions.get('window');

export const SplashScreen = ({ navigation }) => {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const scaleAnim = React.useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation, fadeAnim, scaleAnim]);

  return (
    <LinearGradient
      colors={[Colors.darkBg, Colors.cardBg]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Animated.View 
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Car Icon Animation */}
        <View style={styles.iconContainer}>
          <Text style={styles.carEmoji}>🚗</Text>
        </View>

        {/* Logo */}
        <Text style={styles.logo}>OBD2 Scanner</Text>
        <Text style={styles.tagline}>Professional Vehicle Diagnostic</Text>

        {/* Loading Animation */}
        <View style={styles.loadingContainer}>
          <View style={[styles.loadingDot, { marginLeft: 0 }]} />
          <View style={[styles.loadingDot, { marginLeft: 8 }]} />
          <View style={[styles.loadingDot, { marginLeft: 8 }]} />
        </View>

        {/* Version */}
        <Text style={styles.version}>v1.0.0</Text>
      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: Sizes.xxl,
  },
  carEmoji: {
    fontSize: 80,
  },
  logo: {
    fontSize: 42,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: Sizes.md,
    textShadowColor: Colors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  tagline: {
    fontSize: Sizes.fontMd,
    color: Colors.textSecondary,
    marginBottom: Sizes.xxl,
  },
  loadingContainer: {
    flexDirection: 'row',
    marginTop: Sizes.xl,
    marginBottom: Sizes.xxl,
  },
  loadingDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.secondary,
  },
  version: {
    color: Colors.textSecondary,
    fontSize: Sizes.fontSm,
    marginTop: Sizes.xl,
  },
});

export default SplashScreen;
