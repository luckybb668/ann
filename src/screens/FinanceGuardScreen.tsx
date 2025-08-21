// src/screens/FinanceGuardScreen.tsx
import React, { useEffect, useMemo, useState, useCallback } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  ScrollView,
  Platform,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';

const C = {
  bg: '#EEF2FF',
  card: '#fff',
  title: '#0f172a',
  text: '#111827',
  sub: '#6b7280',
  border: '#E5E7EB',
  soft: '#F3F4F6',
  brand: '#6366F1',
  good: '#10b981',
  bad: '#ef4444',
  warn: '#F59E0B',
  link: '#2563EB',
};

type RuleKey =
  | 'budget'
  | 'cashflow'
  | 'drawdown'
  | 'runway'
  | 'concentration';

type Rule = {
  key: RuleKey;
  title: string;
  desc: string; // 展示用
  unit?: 'amount' | 'day' | 'percent';
  enabled: boolean;
  value: number; // 门槛值
};

type AlertItem = {
  id: string;
  type: 'info' | 'warn' | 'danger';
  title: string;
  subtitle: string;
  time: string;
  read: boolean;
  enabled: boolean; // 单条是否参与提醒
};

const STORAGE_KEY = 'AR_fin_guard_v1';

let AsyncStorage: any = null;
try {
  AsyncStorage = require('@react-native-async-storage/async-storage').default;
} catch {}

export default function FinanceGuardScreen() {
  const [masterOn, setMasterOn] = useState(true);

  // 规则
  const [rules, setRules] = useState<Rule[]>([
    {
      key: 'budget',
      title: '预算超额',
      desc: '本月支出超过阈值时提醒',
      unit: 'amount',
      enabled: true,
      value: 3000,
    },
    {
      key: 'cashflow',
      title: '连续负现金流',
      desc: '最近 N 天净现金流为负',
      unit: 'day',
      enabled: true,
      value: 3,
    },
    {
      key: 'drawdown',
      title: '净值下跌',
      desc: '总资产较上周期下跌≥阈值',
      unit: 'percent',
      enabled: true,
      value: 5,
    },
    {
      key: 'runway',
      title: '资金跑道',
      desc: '现金可支撑天数小于阈值',
      unit: 'day',
      enabled: true,
      value: 30,
    },
    {
      key: 'concentration',
      title: '持仓集中度',
      desc: '单一持仓占比≥阈值',
      unit: 'percent',
      enabled: true,
      value: 40,
    },
  ]);

  // 当前提醒（示例一条）
  const [alerts, setAlerts] = useState<AlertItem[]>([
    {
      id: 'a1',
      type: 'warn',
      title: '信用卡还款 即将到期',
      subtitle: '还有 2 天 · 应付 ¥1,200',
      time: new Date().toLocaleString('zh-CN'),
      read: false,
      enabled: true,
    },
  ]);

  // 状态持久化
  const load = useCallback(async () => {
    try {
      const raw = (await AsyncStorage?.getItem(STORAGE_KEY)) || '{}';
      const saved = JSON.parse(raw);
      if (typeof saved.masterOn === 'boolean') setMasterOn(saved.masterOn);
      if (Array.isArray(saved.rules)) setRules(saved.rules);
      if (Array.isArray(saved.alerts)) setAlerts(saved.alerts);
    } catch {}
  }, []);

  const save = useCallback(async () => {
    try {
      await AsyncStorage?.setItem(
        STORAGE_KEY,
        JSON.stringify({ masterOn, rules, alerts })
      );
    } catch {}
  }, [masterOn, rules, alerts]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    save();
  }, [save]);

  // 刷新（后续可接入服务端检测）
  const onRefresh = () => {
    // 这里可以触发一次规则扫描任务
    Alert.alert('已触发检查', '稍后将在此显示最新提醒');
  };

  // rule 开关
  const toggleRule = (key: RuleKey, v: boolean) => {
    setRules((rs) => rs.map((r) => (r.key === key ? { ...r, enabled: v } : r)));
  };

  // 编辑阈值
  const [editVisible, setEditVisible] = useState(false);
  const [editing, setEditing] = useState<Rule | null>(null);
  const [editValue, setEditValue] = useState('');

  const openEdit = (r: Rule) => {
    setEditing(r);
    setEditValue(String(r.value));
    setEditVisible(true);
  };
  const commitEdit = () => {
    if (!editing) return;
    const v = Number(editValue);
    if (Number.isNaN(v)) {
      Alert.alert('请输入数字');
      return;
    }
    setRules((rs) =>
      rs.map((r) => (r.key === editing.key ? { ...r, value: v } : r))
    );
    setEditVisible(false);
  };

  // 提醒操作
  const markRead = (id: string) =>
    setAlerts((as) => as.map((a) => (a.id === id ? { ...a, read: true } : a)));
  const snooze = (id: string) =>
    Alert.alert('稍后提醒', '将于 24 小时后再次提醒（示例）');

  const statusText = useMemo(() => {
    if (!masterOn) return '提醒关闭';
    if (alerts.some((a) => !a.read && a.enabled)) return '发现问题，请查看';
    return '全部正常';
  }, [masterOn, alerts]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      {/* 顶部 */}
      <View style={sx.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={sx.logo}>
            <Ionicons name="shield-checkmark" size={18} color="#fff" />
          </View>
          <View>
            <Text style={sx.h1}>财务守护中心</Text>
            <Text style={[sx.h2, { color: statusText === '全部正常' ? C.good : C.sub }]}>
              {statusText}
            </Text>
          </View>
        </View>
        <TouchableOpacity style={sx.iconBtn} onPress={onRefresh}>
          <Feather name="refresh-ccw" size={18} color={C.title} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* 主开关 */}
        <View style={sx.card}>
          <View style={sx.row}>
            <View>
              <Text style={sx.k}>提醒开启</Text>
              <Text style={sx.sub}>开启后将自动检查并提醒</Text>
            </View>
            <Switch
              value={masterOn}
              onValueChange={setMasterOn}
              thumbColor={Platform.OS === 'android' ? '#fff' : undefined}
              trackColor={{ false: '#CBD5E1', true: '#22C55E' }}
            />
          </View>
        </View>

        {/* 风险与提醒 */}
        <SectionTitle title="风险与提醒" />
        <View style={[sx.card, { paddingTop: 8 }]}>
          {alerts.length === 0 ? (
            <View style={{ paddingVertical: 8 }}>
              <Text style={[sx.sub, { textAlign: 'center' }]}>暂无数据</Text>
            </View>
          ) : (
            alerts.map((a, idx) => (
              <View key={a.id} style={[sx.alertItem, idx > 0 && { borderTopWidth: 1, borderTopColor: C.border }]}>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <View
                      style={[
                        sx.dot,
                        {
                          backgroundColor:
                            a.type === 'danger' ? C.bad : a.type === 'warn' ? C.warn : C.brand,
                        },
                      ]}
                    />
                    <Text style={[sx.k, a.read && { color: C.sub }]}>{a.title}</Text>
                  </View>
                  <Text style={[sx.sub, { marginTop: 6 }]}>{a.subtitle}</Text>
                  <Text style={[sx.sub, { marginTop: 4 }]}>{a.time}</Text>
                </View>

                <View style={{ alignItems: 'flex-end', gap: 8 }}>
                  <Switch
                    value={a.enabled}
                    onValueChange={(v) =>
                      setAlerts((as) => as.map((x) => (x.id === a.id ? { ...x, enabled: v } : x)))
                    }
                    thumbColor={Platform.OS === 'android' ? '#fff' : undefined}
                    trackColor={{ false: '#CBD5E1', true: '#22C55E' }}
                  />
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    <SmallBtn title="已读" onPress={() => markRead(a.id)} />
                    <SmallBtn title="稍后" type="ghost" onPress={() => snooze(a.id)} />
                  </View>
                </View>
              </View>
            ))
          )}
        </View>

        {/* 规则与阈值 */}
        <SectionTitle title="规则与阈值" />
        <View style={sx.card}>
          {rules.map((r, idx) => (
            <TouchableOpacity
              key={r.key}
              activeOpacity={0.8}
              onPress={() => openEdit(r)}
              style={[sx.ruleRow, idx > 0 && { borderTopWidth: 1, borderTopColor: C.border }]}
            >
              <View style={{ flex: 1 }}>
                <Text style={sx.k}>{r.title}</Text>
                <Text style={[sx.sub, { marginTop: 4 }]}>{renderRuleDesc(r)}</Text>
              </View>
              <View style={{ alignItems: 'flex-end', gap: 8 }}>
                <Switch
                  value={r.enabled}
                  onValueChange={(v) => toggleRule(r.key, v)}
                  thumbColor={Platform.OS === 'android' ? '#fff' : undefined}
                  trackColor={{ false: '#CBD5E1', true: '#22C55E' }}
                />
                <Text style={sx.badge}>{renderRuleBadge(r)}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* 编辑阈值弹窗 */}
      <Modal visible={editVisible} transparent animationType="fade" onRequestClose={() => setEditVisible(false)}>
        <View style={sx.mask}>
          <View style={sx.modal}>
            <Text style={sx.mTitle}>设置阈值</Text>
            <Text style={[sx.sub, { marginBottom: 10 }]}>{editing?.title}</Text>

            <View style={sx.inputRow}>
              <TextInput
                value={editValue}
                onChangeText={setEditValue}
                keyboardType="numeric"
                placeholder="输入数值"
                style={sx.input}
              />
              <Text style={sx.unit}>{editing ? unitText(editing.unit) : ''}</Text>
            </View>

            <View style={sx.mRow}>
              <TouchableOpacity style={sx.mGhost} onPress={() => setEditVisible(false)}>
                <Text style={sx.mGhostText}>取消</Text>
              </TouchableOpacity>
              <TouchableOpacity style={sx.mPrimary} onPress={commitEdit}>
                <Text style={sx.mPrimaryText}>保存</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

/* ---------- 小组件 ---------- */
const SectionTitle = ({ title }: { title: string }) => (
  <View style={{ marginTop: 12, marginBottom: 8 }}>
    <Text style={{ color: C.title, fontSize: 16, fontWeight: '900' }}>{title}</Text>
  </View>
);

const SmallBtn = ({ title, onPress, type }: { title: string; onPress: () => void; type?: 'ghost' | 'solid' }) => {
  if (type === 'ghost') {
    return (
      <TouchableOpacity onPress={onPress} style={[sx.sGhost]}>
        <Text style={[sx.sGhostText]}>{title}</Text>
      </TouchableOpacity>
    );
  }
  return (
    <TouchableOpacity onPress={onPress} style={sx.sPrimary}>
      <Text style={sx.sPrimaryText}>{title}</Text>
    </TouchableOpacity>
  );
};

/* ---------- 辅助 ---------- */
const unitText = (u?: Rule['unit']) =>
  u === 'day' ? '天' : u === 'percent' ? '%' : u === 'amount' ? '¥' : '';

const renderRuleDesc = (r: Rule) => {
  switch (r.key) {
    case 'budget':
      return '本月支出超过预算时提醒';
    case 'cashflow':
      return `最近 ${r.value} 天净现金流为负`;
    case 'drawdown':
      return `总资产较上周期下跌 ≥ ${r.value}%`;
    case 'runway':
      return `现金可支撑天数 < ${r.value} 天`;
    case 'concentration':
      return `单一持仓占比 ≥ ${r.value}%`;
    default:
      return r.desc;
  }
};

const renderRuleBadge = (r: Rule) => {
  switch (r.unit) {
    case 'amount':
      return `¥${Number(r.value).toLocaleString('zh-CN')}`;
    case 'percent':
      return `${r.value}%`;
    case 'day':
      return `${r.value} 天`;
    default:
      return String(r.value);
  }
};

/* ---------- 样式 ---------- */
const sx = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: { width: 36, height: 36, borderRadius: 10, backgroundColor: C.brand, alignItems: 'center', justifyContent: 'center' },
  h1: { fontSize: 20, fontWeight: '900', color: C.title },
  h2: { fontSize: 12, color: C.sub, marginTop: 2 },
  iconBtn: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: '#f1f5f9', alignItems: 'center', justifyContent: 'center',
  },

  card: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },

  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },

  k: { color: C.title, fontWeight: '800' },
  sub: { color: C.sub },

  alertItem: { flexDirection: 'row', gap: 12, paddingVertical: 12 },
  dot: { width: 8, height: 8, borderRadius: 4 },

  sPrimary: {
    height: 32, paddingHorizontal: 12, borderRadius: 8,
    backgroundColor: C.link, alignItems: 'center', justifyContent: 'center',
  },
  sPrimaryText: { color: '#fff', fontWeight: '800' },
  sGhost: {
    height: 32, paddingHorizontal: 12, borderRadius: 8,
    backgroundColor: '#EFF6FF', alignItems: 'center', justifyContent: 'center',
  },
  sGhostText: { color: C.link, fontWeight: '800' },

  ruleRow: { paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 12 },
  badge: {
    paddingHorizontal: 8, height: 24, borderRadius: 6, backgroundColor: '#F1F5F9',
    color: C.title, fontWeight: '700', textAlignVertical: 'center',
  },

  // modal
  mask: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', alignItems: 'center', justifyContent: 'center' },
  modal: { width: '88%', backgroundColor: '#fff', borderRadius: 16, padding: 16 },
  mTitle: { fontSize: 16, fontWeight: '900', color: C.title, marginBottom: 6 },
  inputRow: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    borderWidth: 1, borderColor: C.border, borderRadius: 10, paddingHorizontal: 12, height: 44,
  },
  input: { flex: 1, color: C.title, fontSize: 16, fontWeight: '800' },
  unit: { color: C.sub, fontWeight: '700' },
  mRow: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 14 },
  mGhost: {
    paddingHorizontal: 14, height: 40, borderRadius: 10,
    backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center',
  },
  mGhostText: { color: C.title, fontWeight: '800' },
  mPrimary: {
    paddingHorizontal: 14, height: 40, borderRadius: 10,
    backgroundColor: C.brand, alignItems: 'center', justifyContent: 'center',
  },
  mPrimaryText: { color: '#fff', fontWeight: '800' },
});