import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CurrencyText from './CurrencyText';

interface Props {
  showBalances: boolean;
  income: number;
  expense: number;
  netChange: number;
  investmentGains: number;
}

const TodayChangesCard: React.FC<Props> = ({
  showBalances,
  income,
  expense,
  netChange,
  investmentGains,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>今日变化</Text>
        {/* 右上角占位“概览/详情”切换，后续补交互 */}
        <View style={styles.pill}>
          <Text style={styles.pillText}>概览</Text>
        </View>
      </View>

      <View style={styles.grid}>
        <Metric
          color="#059669"
          bg="rgba(16,185,129,0.10)"
          icon="arrow-up-outline"
          label="总收入"
          value={income}
          hidden={!showBalances}
          sign="+"
        />
        <Metric
          color="#DC2626"
          bg="rgba(239,68,68,0.10)"
          icon="arrow-down-outline"
          label="总支出"
          value={expense}
          hidden={!showBalances}
          sign="-"
        />
        <Metric
          color={netChange >= 0 ? '#2563eb' : '#DC2626'}
          bg="rgba(37,99,235,0.10)"
          icon={netChange >= 0 ? 'trending-up-outline' : 'trending-down-outline'}
          label="净利润"
          value={Math.abs(netChange)}
          hidden={!showBalances}
          sign={netChange >= 0 ? '+' : '-'}
        />
        <Metric
          color="#7C3AED"
          bg="rgba(124,58,237,0.10)"
          icon="stats-chart-outline"
          label="投资收益"
          value={investmentGains}
          hidden={!showBalances}
          sign="+"
        />
      </View>

      {/* 进度条可视化（收入 vs 支出） */}
      <View style={styles.progressWrap}>
        <View style={styles.progressTopRow}>
          <Text style={styles.progressLabel}>今日资金变动</Text>
          <Text style={styles.progressHint}>收入 vs 支出</Text>
        </View>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressIncome,
              {
                width: `${(income + expense) > 0 ? (income / (income + expense)) * 100 : 0}%`,
              },
            ]}
          />
          <View
            style={[
              styles.progressExpense,
              {
                width: `${(income + expense) > 0 ? (expense / (income + expense)) * 100 : 0}%`,
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
};

export default TodayChangesCard;

const Metric = ({
  color, bg, icon, label, value, hidden, sign,
}: { color: string; bg: string; icon: string; label: string; value: number; hidden: boolean; sign?: '+' | '-' }) => (
  <View style={[styles.metricBox, { backgroundColor: bg, borderColor: `${bg.replace('0.10', '0.25')}` }]}>
    <View style={styles.metricTop}>
      <View style={[styles.iconCircle, { backgroundColor: `${bg.replace('0.10', '0.25')}` }]}>
        <Ionicons name={icon as any} size={16} color={color} />
      </View>
      <Ionicons name="chevron-forward-outline" size={14} color="#94a3b8" />
    </View>
    <Text style={styles.metricLabel}>{label}</Text>
    <Text style={[styles.metricValue, { color }]}>
      {sign}{' '}
      <CurrencyText amount={value} currency="CNY" hidden={hidden} maximumFractionDigits={0} />
    </Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 18,
    padding: 14,
    borderWidth: 0.5,
    borderColor: 'rgba(226,232,240,0.8)',
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 16, fontWeight: '900', color: '#0f172a' },
  pill: { backgroundColor: '#EEF2FF', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  pillText: { color: '#4F46E5', fontWeight: '700', fontSize: 12 },
  grid: { marginTop: 10, gap: 10 },
  metricBox: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
  },
  metricTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  iconCircle: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  metricLabel: { marginTop: 8, fontSize: 12, color: '#475569', fontWeight: '700' },
  metricValue: { marginTop: 6, fontSize: 20, fontWeight: '900' },
  progressWrap: { marginTop: 12, backgroundColor: '#F8FAFC', padding: 10, borderRadius: 12 },
  progressTopRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progressLabel: { fontSize: 12, color: '#334155', fontWeight: '700' },
  progressHint: { fontSize: 12, color: '#94a3b8' },
  progressBar: { height: 10, backgroundColor: '#E2E8F0', borderRadius: 6, overflow: 'hidden', flexDirection: 'row' },
  progressIncome: { backgroundColor: '#10B981', height: '100%' },
  progressExpense: { backgroundColor: '#EF4444', height: '100%', marginLeft: 'auto' },
});