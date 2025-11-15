import React from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useApp} from '../context/AppContext';
import {COLORS, SIZES, SPACING} from '../constants/theme';
import {formatCurrency, maskAccountNumber} from '../utils/helpers';

const AccountsScreen = ({navigation}: any) => {
  const {accounts} = useApp();

  const renderAccount = ({item}: any) => (
    <View style={styles.accountItem}>
      <Icon name="account-balance" size={24} color={COLORS.primary} />
      <View style={styles.details}>
        <Text style={styles.bankName}>{item.bankName}</Text>
        <Text style={styles.accountNumber}>
          {maskAccountNumber(item.accountNumber)}
        </Text>
        <Text style={styles.accountType}>{item.accountType}</Text>
      </View>
      <Text style={styles.balance}>{formatCurrency(item.balance)}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Accounts</Text>
        <TouchableOpacity onPress={() => navigation.navigate('AddAccount')}>
          <Icon name="add" size={28} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={accounts}
        renderItem={renderAccount}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No accounts added yet</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    elevation: 2,
  },
  title: {
    fontSize: SIZES.extraLarge,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  list: {
    padding: SPACING.md,
  },
  accountItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadius,
    marginBottom: SPACING.md,
    elevation: 1,
  },
  details: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  bankName: {
    fontSize: SIZES.medium,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  accountNumber: {
    fontSize: SIZES.font,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  accountType: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  balance: {
    fontSize: SIZES.large,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    marginTop: SPACING.xxl,
  },
});

export default AccountsScreen;
