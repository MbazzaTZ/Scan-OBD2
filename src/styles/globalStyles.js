import { StyleSheet } from 'react-native';
import { Colors, Sizes, Shadows } from './theme';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBg,
  },
  safeContainer: {
    flex: 1,
    backgroundColor: Colors.darkBg,
  },
  scrollView: {
    flex: 1,
    backgroundColor: Colors.darkBg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  column: {
    flexDirection: 'column',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  spaceBetween: {
    justifyContent: 'space-between',
  },
  spaceAround: {
    justifyContent: 'space-around',
  },
  screenPadding: {
    padding: Sizes.lg,
  },
  card: {
    backgroundColor: Colors.cardBg,
    borderRadius: Sizes.radiusMd,
    padding: Sizes.lg,
    ...Shadows.medium,
  },
  cardBorder: {
    borderWidth: 1,
    borderColor: Colors.primary,
    opacity: 0.3,
  },
  button: {
    paddingHorizontal: Sizes.xl,
    paddingVertical: Sizes.md,
    borderRadius: Sizes.radiusMd,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: Colors.primary,
  },
  buttonSecondary: {
    backgroundColor: Colors.secondary,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  text: {
    color: Colors.textPrimary,
  },
  textSecondary: {
    color: Colors.textSecondary,
  },
  inputField: {
    backgroundColor: Colors.surfaceBg,
    borderRadius: Sizes.radiusSm,
    paddingHorizontal: Sizes.md,
    paddingVertical: Sizes.md,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.primary,
    opacity: 0.3,
  },
});

export const headerStyles = StyleSheet.create({
  header: {
    backgroundColor: Colors.darkBg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.primary,
    opacity: 0.2,
    paddingVertical: Sizes.md,
  },
  headerTitle: {
    fontSize: Sizes.fontXl,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
});

export default {
  globalStyles,
  headerStyles,
};
