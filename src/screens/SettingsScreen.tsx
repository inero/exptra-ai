import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useApp} from '../context/AppContext';
import {COLORS, SIZES, SPACING} from '../constants/theme';

const SettingsScreen = ({navigation}: any) => {
  const {settings, logout} = useApp();
  const [showBalance, setShowBalance] = useState(settings?.showBalance || true);
  const [pinEnabled, setPinEnabled] = useState(settings?.pinEnabled || false);
  const [backupEnabled, setBackupEnabled] = useState(settings?.backupEnabled || false);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            await logout();
          } catch (error: any) {
            Alert.alert('Error', error.message);
          }
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Profile</Text>

        <TouchableOpacity
          style={styles.settingItem}
          onPress={() => navigation.navigate('InitialSetup')}>
          <Icon name="person" size={24} color={COLORS.textPrimary} />
          <Text style={styles.settingText}>Edit Profile</Text>
          <Icon name="chevron-right" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>

        <View style={styles.settingItem}>
          <Icon name="visibility" size={24} color={COLORS.textPrimary} />
          <Text style={styles.settingText}>Show Balance</Text>
          <Switch value={showBalance} onValueChange={setShowBalance} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Security</Text>

        <View style={styles.settingItem}>
          <Icon name="lock" size={24} color={COLORS.textPrimary} />
          <Text style={styles.settingText}>PIN Lock</Text>
          <Switch value={pinEnabled} onValueChange={setPinEnabled} />
        </View>

        {pinEnabled && (
          <TouchableOpacity style={styles.settingItem}>
            <Icon name="vpn-key" size={24} color={COLORS.textPrimary} />
            <Text style={styles.settingText}>Change PIN</Text>
            <Icon name="chevron-right" size={24} color={COLORS.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data</Text>

        <View style={styles.settingItem}>
          <Icon name="cloud-upload" size={24} color={COLORS.textPrimary} />
          <Text style={styles.settingText}>Auto Backup</Text>
          <Switch value={backupEnabled} onValueChange={setBackupEnabled} />
        </View>

        <TouchableOpacity style={styles.settingItem}>
          <Icon name="refresh" size={24} color={COLORS.textPrimary} />
          <Text style={styles.settingText}>Refresh SMS Data</Text>
          <Icon name="chevron-right" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>

        <TouchableOpacity style={styles.settingItem}>
          <Icon name="info" size={24} color={COLORS.textPrimary} />
          <Text style={styles.settingText}>App Version</Text>
          <Text style={styles.versionText}>1.0.0</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem}>
          <Icon name="help" size={24} color={COLORS.textPrimary} />
          <Text style={styles.settingText}>Help & Support</Text>
          <Icon name="chevron-right" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Icon name="logout" size={24} color={COLORS.error} />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    elevation: 2,
  },
  title: {
    fontSize: SIZES.extraLarge,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  section: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.surface,
    paddingVertical: SPACING.sm,
  },
  sectionTitle: {
    fontSize: SIZES.font,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  settingText: {
    flex: 1,
    fontSize: SIZES.medium,
    color: COLORS.textPrimary,
    marginLeft: SPACING.md,
  },
  versionText: {
    fontSize: SIZES.font,
    color: COLORS.textSecondary,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    margin: SPACING.xl,
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadius,
    borderWidth: 1,
    borderColor: COLORS.error,
  },
  logoutText: {
    fontSize: SIZES.medium,
    color: COLORS.error,
    marginLeft: SPACING.sm,
    fontWeight: 'bold',
  },
});

export default SettingsScreen;
