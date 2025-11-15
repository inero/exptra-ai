import React from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useApp} from '../context/AppContext';
import {COLORS, SIZES, SPACING} from '../constants/theme';
import {formatCurrency} from '../utils/helpers';

const BillsScreen = ({navigation}: any) => {
  const {bills} = useApp();

  const renderBill = ({item}: any) => (
    <View style={styles.billItem}>
      <Icon name="receipt" size={24} color={COLORS.primary} />
      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.date}>Due: {item.dueDate} of every month</Text>
      </View>
      <Text style={styles.amount}>{formatCurrency(item.amount)}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Bills & EMI</Text>
        <TouchableOpacity onPress={() => navigation.navigate('AddBill')}>
          <Icon name="add" size={28} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={bills}
        renderItem={renderBill}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No bills added yet</Text>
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
  billItem: {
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
  name: {
    fontSize: SIZES.medium,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  category: {
    fontSize: SIZES.font,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  date: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  amount: {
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

export default BillsScreen;
