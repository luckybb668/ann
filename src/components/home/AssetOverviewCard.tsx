import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CurrencyText from './CurrencyText';

interface Props {
  showBalances: boolean;
  totalValue: number;
  web3Value: number;
  web2Value: number;
  lastUpdated?: string;
}

type TabKey = 'all' | 'web3' | 'web2';

const AssetOverviewCard: React.FC<Props> = ({
  showBalances,
  totalValue,
  web3Value,
  web2Value,
  lastUpdated,
}) => {
  const [tab, setTab] = useState<TabKey>('all');

  const { value, label } = useMemo(() => {
    switch (tab) {
      case 'web3':
        return { value: web3Value, label: '数字资产' };
      case 'web2':
        return { value: web2Value, label: '传统资产' };
      default:
        return { value: totalValue, label: '总资产' };
    }
  }, [tab, totalValue, web3Value, web2Value]);

  const web3Pct = totalValue > 0 ? Math.round((web3Value / totalValue) * 100) : 0;
  const web2Pct = totalValue > 0 ? Math.round((web2Value / totalValue) * 100) : (totalValue === 0 ? 100 : 0);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>资产概览</Text>

      {/* 分类切换 */}
      <View style={styles.switchWrap}>
        <SwitchButton active={tab === 'all'} onPress={() => setTab('all')} icon="cash-outline" label="全部" />
        <SwitchButton active={tab === 'web3'} onPress={() => setTab('web3')} icon="wallet-outline" label="数字资产" />
        <SwitchButton active={tab === 'web2'} onPress={() => setTab('web2')} icon="trending-up-outline" label="传统资产" />
      </View>

      {/* 数值 */}
      <View style={{ alignItems: 'center', marginTop: 10 }}>
        <CurrencyText
          amount={value}
          currency="CNY"
          hidden={!showBalances}
          style={styles.amount}
          maximumFractionDigits={0}
        />
        <Text style={styles.amountSub}>{label}</Text>
      </View>

      {/* 配置概览（仅全部时显示） */}
      {tab === 'all' && (
        <View style={styles.splitRow}>
          <TagStat tint="purple" label="数字资产" amount={web3Value} percent={web3Pct} hidden={!showBalances} />
          <TagStat tint="blue" label="传统资产" amount={web2Value} percent={web2Pct} hidden={!showBalances} />
        </View>
      )}

      {!!lastUpdated && (
        <Text style={styles.last}>
          最后更新：{new Date(lastUpdated).toLocaleString()}
        </Text>
      )}
    </View>
  );
};

export default AssetOverviewCard;

const SwitchButton = ({
  active, onPress, icon, label,
}: { active: boolean; onPress: () => void; icon: string; label: string }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={[styles.switchBtn, active && styles.switchBtnActive]}>
    <Ionicons name={icon as any} size={14} color={active ? '#2563eb' : '#64748b'} />
    <Text style={[styles.switchText, active && { color: '#2563eb', fontWeight: '700' }]}>{label}</Text>
  </TouchableOpacity>
);

const TagStat = ({
  tint, label, amount, percent, hidden,
}: { tint: 'purple' | 'blue'; label: string; amount: number; percent: number; hidden: boolean }) => {
  const bg = tint === 'purple' ? 'rgba(168,85,247,0.10)' : 'rgba(59,130,246,0.10)';
  const border = tint === 'purple' ? 'rgba(168,85,247,0.25)' : 'rgba(59,130,246,0.25)';
  const txt = tint === 'purple' ? '#7c3aed' : '#2563eb';

  return (
    <View style={[styles.tagBox, { backgroundColor: bg, borderColor: border }]}>
      <Text style={[styles.tagLabel, { color: txt }]}>{label}</Text>
      <CurrencyText amount={amount} currency="CNY" hidden={hidden} style={[styles.tagAmount, { color: txt }]} />
      <Text style={{ fontSize: 12, color: '#94a3b8' }}>{percent}%</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 18,
    padding: 14,
    borderWidth: 0.5,
    borderColor: 'rgba(226,232,240,0.8)',
  },
  title: { fontSize: 16, fontWeight: '800', color: '#0f172a' },
  switchWrap: {
    marginTop: 10,
    backgroundColor: '#F1F5F9',
    borderRadius: 14,
    padding: 6,
    flexDirection: 'row',
  },
  switchBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 8, borderRadius: 10,
  },
  switchBtnActive: { backgroundColor: '#fff', elevation: 1 },
  switchText: { marginLeft: 6, fontSize: 12, color: '#64748b', fontWeight: '600' },
  amount: { fontWeight: '900', fontSize: 28, color: '#0f172a' },
  amountSub: { marginTop: 4, color: '#64748b', fontWeight: '600' },
  splitRow: { flexDirection: 'row', marginTop: 14, gap: 10 },
  tagBox: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: 'center',
  },
  tagLabel: { fontSize: 12, fontWeight: '700' },
  tagAmount: { fontSize: 16, fontWeight: '800', marginTop: 6 },
  last: { marginTop: 12, fontSize: 12, color: '#94a3b8', textAlign: 'center' },
});