import React, { useState, useMemo } from 'react';
import { SafeAreaView, ScrollView, View, StyleSheet, StatusBar, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomeHeader from '../components/home/HomeHeader';
import AssetOverviewCard from '../components/home/AssetOverviewCard';
import TodayChangesCard from '../components/home/TodayChangesCard';
import QuickActionsGrid from '../components/home/QuickActionsGrid';

const HomeScreen: React.FC = () => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const [showBalances, setShowBalances] = useState(true);

  // 这里先用静态数据占位，后面接入真实数据时只改这里和子组件 props
  const data = useMemo(
    () => ({
      totalValue: 0,
      web3Value: 0,
      web2Value: 0,
      todayIncome: 0,
      todayExpense: 0,
      netChange: 0,
      investmentGains: 0,
      lastUpdated: new Date().toISOString(),
    }),
    []
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle={Platform.OS === 'ios' ? 'dark-content' : 'default'} />
      {/* 背景装饰（模拟蓝紫渐变氛围，不引第三方库） */}
      <View style={styles.bgWrap} pointerEvents="none">
        <View style={[styles.bgBlob, { backgroundColor: 'rgba(59,130,246,0.14)', top: 40, left: -30 }]} />
        <View style={[styles.bgBlob, { backgroundColor: 'rgba(139,92,246,0.12)', top: 180, right: -40 }]} />
        <View style={[styles.bgBlob, { backgroundColor: 'rgba(99,102,241,0.10)', bottom: 140, left: 40 }]} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 8,
          // 用安全区计算底部内边距，避免出现“大片白边”
          paddingBottom: Math.max(insets.bottom, 8) + 8,
        }}
      >
        <HomeHeader
          title="AssetRadar"
          subtitle={t('app.subtitle', '全球资产管理助手')}
          showBalances={showBalances}
          onToggleShow={() => setShowBalances(s => !s)}
          onRefresh={() => {
            console.log('refresh prices clicked');
          }}
        />

        <View style={styles.section}>
          <AssetOverviewCard
            showBalances={showBalances}
            totalValue={data.totalValue}
            web3Value={data.web3Value}
            web2Value={data.web2Value}
            lastUpdated={data.lastUpdated}
          />
        </View>

        <View style={styles.section}>
          <TodayChangesCard
            showBalances={showBalances}
            income={data.todayIncome}
            expense={data.todayExpense}
            netChange={data.netChange}
            investmentGains={data.investmentGains}
          />
        </View>

        <View style={styles.section}>
          <QuickActionsGrid />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F7F8FB' },
  bgWrap: { position: 'absolute', inset: 0 },
  bgBlob: {
    position: 'absolute',
    width: 200, height: 200, borderRadius: 100,
  },
  section: { marginTop: 12 },
});