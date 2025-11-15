import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {COLORS, SIZES, SPACING} from '../constants/theme';

const SpendSummaryScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Spend Summary</Text>
      <Text style={styles.subtitle}>Coming Soon...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  title: {
    fontSize: SIZES.extraLarge,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  subtitle: {
    fontSize: SIZES.medium,
    color: COLORS.textSecondary,
    marginTop: SPACING.md,
  },
});

export default SpendSummaryScreen;
