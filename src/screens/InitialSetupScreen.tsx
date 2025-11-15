import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import {useApp} from '../context/AppContext';
import {saveSettings} from '../services/firestoreService';
import {COLORS, SIZES, SPACING} from '../constants/theme';

const InitialSetupScreen = ({navigation}: any) => {
  const {user} = useApp();
  const [nickname, setNickname] = useState('');
  const [budget, setBudget] = useState('');
  const [monthStartDate, setMonthStartDate] = useState('1');

  const handleSave = async () => {
    if (!nickname || !budget || !monthStartDate) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const budgetNum = parseFloat(budget);
    const dateNum = parseInt(monthStartDate, 10);

    if (isNaN(budgetNum) || budgetNum <= 0) {
      Alert.alert('Error', 'Please enter a valid budget');
      return;
    }

    if (isNaN(dateNum) || dateNum < 1 || dateNum > 28) {
      Alert.alert('Error', 'Month start date must be between 1 and 28');
      return;
    }

    try {
      const settings = {
        userId: user?.uid || '',
        nickname,
        monthlyBudget: budgetNum,
        monthStartDate: dateNum,
        showBalance: true,
        pinEnabled: false,
        backupEnabled: false,
      };

      await saveSettings(user?.uid || '', settings);
      navigation.replace('Main');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const handleSkip = () => {
    Alert.alert(
      'Skip Setup',
      'You can configure these settings later from the Settings menu.',
      [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Skip', onPress: () => navigation.replace('Main')},
      ],
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Initial Setup</Text>
        <Text style={styles.subtitle}>
          Let's personalize your expense tracking experience
        </Text>

        <View style={styles.form}>
          <Text style={styles.label}>Nickname</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your nickname"
            placeholderTextColor={COLORS.textSecondary}
            value={nickname}
            onChangeText={setNickname}
          />

          <Text style={styles.label}>Monthly Budget (₹)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your monthly budget"
            placeholderTextColor={COLORS.textSecondary}
            value={budget}
            onChangeText={setBudget}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Month Start Date</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter date (1-28)"
            placeholderTextColor={COLORS.textSecondary}
            value={monthStartDate}
            onChangeText={setMonthStartDate}
            keyboardType="numeric"
          />
          <Text style={styles.hint}>
            This is the date when your monthly expense cycle begins (e.g.,
            salary credit date)
          </Text>

          <TouchableOpacity style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>Save & Continue</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.xl,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: SIZES.medium,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xl,
  },
  form: {
    width: '100%',
  },
  label: {
    fontSize: SIZES.medium,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    fontWeight: '600',
  },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.divider,
    borderRadius: SIZES.borderRadius,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    fontSize: SIZES.font,
    color: COLORS.textPrimary,
  },
  hint: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginBottom: SPACING.lg,
    marginTop: -SPACING.sm,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: SIZES.borderRadius,
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  buttonText: {
    color: COLORS.onPrimary,
    fontSize: SIZES.medium,
    fontWeight: 'bold',
  },
  skipButton: {
    marginTop: SPACING.lg,
    alignItems: 'center',
  },
  skipText: {
    color: COLORS.primary,
    fontSize: SIZES.font,
  },
});

export default InitialSetupScreen;
