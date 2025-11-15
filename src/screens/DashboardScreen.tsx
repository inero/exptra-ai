import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useApp} from '../context/AppContext';
import {COLORS, SIZES, SPACING} from '../constants/theme';
import {formatCurrency, calculateBudgetProgress} from '../utils/helpers';

const DashboardScreen = ({navigation}: any) => {
  const {user, settings, transactions} = useApp();
  const [refreshing, setRefreshing] = useState(false);
  const [totalExpense, setTotalExpense] = useState(0);
  const [totalIncome, setTotalIncome] = useState(0);
  const [budgetProgress, setBudgetProgress] = useState(0);

  useEffect(() => {
    calculateTotals();
  }, [transactions, settings]);

  const calculateTotals = () => {
    const expense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    setTotalExpense(expense);
    setTotalIncome(income);

    if (settings?.monthlyBudget) {
      setBudgetProgress(calculateBudgetProgress(expense, settings.monthlyBudget));
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    // Refresh data logic here
    setTimeout(() => setRefreshing(false), 1000);
  };

  const getProgressColor = () => {
    if (budgetProgress < 70) return COLORS.speedometerGreen;
    if (budgetProgress < 90) return COLORS.speedometerYellow;
    return COLORS.speedometerRed;
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, {settings?.nickname || 'User'}!</Text>
        <Text style={styles.subtitle}>Here's your expense overview</Text>
      </View>

      {/* Budget Speedometer */}
      <View style={styles.budgetCard}>
        <Text style={styles.cardTitle}>Monthly Budget</Text>
        <View style={styles.speedometerContainer}>
          <View
            style={[
              styles.progressCircle,
              {borderColor: getProgressColor()},
            ]}>
            <Text style={styles.progressPercentage}>
              {budgetProgress.toFixed(0)}%
            </Text>
            <Text style={styles.progressLabel}>Used</Text>
          </View>
        </View>
        <Text style={styles.budgetText}>
          {formatCurrency(totalExpense)} / {formatCurrency(settings?.monthlyBudget || 0)}
        </Text>
        <Text style={styles.remainingText}>
          Remaining: {formatCurrency((settings?.monthlyBudget || 0) - totalExpense)}
        </Text>
      </View>

      {/* Summary Cards */}
      <View style={styles.summaryRow}>
        <View style={styles.summaryCard}>
          <Icon name="visibility-off" size={24} color={COLORS.textSecondary} />
          <Text style={styles.summaryValue}>
            {settings?.showBalance ? formatCurrency(totalIncome - totalExpense) : '****'}
          </Text>
          <Text style={styles.summaryLabel}>Balance</Text>
        </View>

        <View style={styles.summaryCard}>
          <Icon name="receipt" size={24} color={COLORS.warning} />
          <Text style={styles.summaryValue}>{formatCurrency(0)}</Text>
          <Text style={styles.summaryLabel}>Pending Bills</Text>
        </View>

        <View style={styles.summaryCard}>
          <Icon name="trending-down" size={24} color={COLORS.expense} />
          <Text style={styles.summaryValue}>{formatCurrency(totalExpense)}</Text>
          <Text style={styles.summaryLabel}>Total Spent</Text>
        </View>
      </View>

      {/* Recent Transactions */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Transactions')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {transactions.slice(0, 5).map((transaction, index) => (
          <View key={index} style={styles.transactionItem}>
            <Icon
              name={transaction.type === 'income' ? 'arrow-downward' : 'arrow-upward'}
              size={24}
              color={transaction.type === 'income' ? COLORS.income : COLORS.expense}
            />
            <View style={styles.transactionDetails}>
              <Text style={styles.transactionCategory}>{transaction.category}</Text>
              <Text style={styles.transactionDate}>
                {new Date(transaction.date).toLocaleDateString()}
              </Text>
            </View>
            <Text
              style={[
                styles.transactionAmount,
                {color: transaction.type === 'income' ? COLORS.income : COLORS.expense},
              ]}>
              {transaction.type === 'income' ? '+' : '-'}
              {formatCurrency(transaction.amount)}
            </Text>
          </View>
        ))}

        {transactions.length === 0 && (
          <Text style={styles.emptyText}>No transactions yet</Text>
        )}
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('AddTransaction')}>
          <Icon name="add" size={24} color={COLORS.onPrimary} />
          <Text style={styles.actionText}>Add Transaction</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('SpendSummary')}>
          <Icon name="analytics" size={24} color={COLORS.onPrimary} />
          <Text style={styles.actionText}>View Summary</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: SPACING.xl,
    backgroundColor: COLORS.primary,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.onPrimary,
  },
  subtitle: {
    fontSize: SIZES.medium,
    color: COLORS.onPrimary,
    marginTop: SPACING.xs,
  },
  budgetCard: {
    margin: SPACING.md,
    padding: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadius,
    elevation: 2,
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: SIZES.large,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  speedometerContainer: {
    marginVertical: SPACING.lg,
  },
  progressCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressPercentage: {
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  progressLabel: {
    fontSize: SIZES.font,
    color: COLORS.textSecondary,
  },
  budgetText: {
    fontSize: SIZES.medium,
    color: COLORS.textPrimary,
    marginTop: SPACING.md,
  },
  remainingText: {
    fontSize: SIZES.font,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  summaryRow: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.md,
    gap: SPACING.sm,
  },
  summaryCard: {
    flex: 1,
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadius,
    elevation: 2,
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: SIZES.large,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginTop: SPACING.sm,
  },
  summaryLabel: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  section: {
    margin: SPACING.md,
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.borderRadius,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: SIZES.large,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  seeAll: {
    fontSize: SIZES.font,
    color: COLORS.primary,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  transactionDetails: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  transactionCategory: {
    fontSize: SIZES.medium,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  transactionDate: {
    fontSize: SIZES.small,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  transactionAmount: {
    fontSize: SIZES.medium,
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    padding: SPACING.lg,
  },
  quickActions: {
    flexDirection: 'row',
    padding: SPACING.md,
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: SIZES.borderRadius,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  actionText: {
    color: COLORS.onPrimary,
    fontSize: SIZES.font,
    fontWeight: 'bold',
  },
});

export default DashboardScreen;
