// src/screens/ReportsScreen.tsx
import React, { useEffect, useMemo, useState, useCallback } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Share,
  RefreshControl,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';

/** ===================== 基础类型/存储键 ===================== */
type TxType = 'income' | 'expense';
type Tx = {
  id: string;
  type: TxType;
  amount: number;
  categoryId: string;
  note?: string;
  date: string;   // YYYY/MM/DD
  time: string;   // HH:mm
  createdAt: string;
};

type HoldingBase = { id: string; name: string; totalValue: number; symbol?: string };
type Web3Holding = HoldingBase & { kind: 'web3' };
type Web2Holding = HoldingBase & { kind: 'web2'; template: 'stock'|'cash'|'fund'|'savings'|'bond'|'custom' };
type Holding = Web3Holding | Web2Holding;

const STORAGE_KEY = 'AR_transactions';
const HOLDING_KEY_WEB3 = 'AR_holdings_web3_v2';
const HOLDING_KEY_WEB2  = 'AR_holdings_web2_v2';

let AsyncStorage: any = null;
try { AsyncStorage = require('@react-native-async-storage/async-storage').default; } catch {}

/** ===================== 工具函数 ===================== */
const C = {
  bg: '#EEF2FF',
  card: '#FFFFFF',
  divider: '#E5E9FE',
  title: '#0F172A',
  text: '#334155',
  sub: '#64748B',
  brand: '#6D5DF6',
  danger: '#EF4444',
  success: '#10B981',
  line: '#CBD5E1',
};

const fmtCNY = (n: number) => `¥${Number(n || 0).toLocaleString('zh-CN', { maximumFractionDigits: 2 })}`;
const dayKey = (isoOrYmd: string) => {
  // 兼容 'YYYY/MM/DD' 和 ISO
  if (isoOrYmd.includes('/')) return isoOrYmd;
  const d = new Date(isoOrYmd);
  return `${d.getFullYear()}/${String(d.getMonth()+1).padStart(2,'0')}/${String(d.getDate()).padStart(2,'0')}`;
};

const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);
const endOfMonth   = (d: Date) => new Date(d.getFullYear(), d.getMonth()+1, 0);
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate()+n);
const rangeDays = (from: Date, to: Date) => {
  const arr: string[] = [];
  let cur = new Date(from);
  while (cur <= to) {
    arr.push(dayKey(cur.toISOString()));
    cur = addDays(cur, 1);
  }
  return arr;
};

/** 分类名（与记账页一致） */
const CAT_NAME: Record<string, string> = {
  food: '餐饮', transport: '交通', shopping: '购物', housing: '住房', coffee: '咖啡', entertainment: '娱乐',
  medical: '医疗', education: '教育', utilities: '水电费', clothes: '服装', travel: '旅行', fitness: '健身',
  beauty: '美容', devices: '数码产品', insurance: '保险', pets: '宠物', gifts: '礼品', charity: '慈善',
  other: '其他', salary: '工资', parttime: '兼职', investment: '投资', bonus: '奖金', sidebusiness: '生意收入',
  other_income: '其他收入',
};

/** ===================== 页面组件 ===================== */
type Mode = 'ledger' | 'assets';
type Period = 'this' | 'last' | '30d';

export default function ReportsScreen() {
  const [mode, setMode] = useState<Mode>('ledger');
  const [period, setPeriod] = useState<Period>('this');

  const [tx, setTx] = useState<Tx[]>([]);
  const [web3, setWeb3] = useState<Web3Holding[]>([]);
  const [web2, setWeb2] = useState<Web2Holding[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadAll = useCallback(async () => {
    setRefreshing(true);
    try {
      const tRaw = (AsyncStorage && await AsyncStorage.getItem(STORAGE_KEY)) || '[]';
      const w3Raw = (AsyncStorage && await AsyncStorage.getItem(HOLDING_KEY_WEB3)) || '[]';
      const w2Raw = (AsyncStorage && await AsyncStorage.getItem(HOLDING_KEY_WEB2)) || '[]';
      setTx(JSON.parse(tRaw));
      setWeb3(JSON.parse(w3Raw));
      setWeb2(JSON.parse(w2Raw));
    } catch {
      // demo 空
      setTx([]);
      setWeb3([]); setWeb2([]);
    } finally {
      setRefreshing(false);
    }
  }, []);
  useEffect(() => { loadAll(); }, [loadAll]);

  /** ======== 时间范围解析 ======== */
  const now = new Date();
  const { from, to, label } = useMemo(() => {
    if (period === 'this') {
      return { from: startOfMonth(now), to: now, label: '本月' };
    } else if (period === 'last') {
      const first = startOfMonth(now);
      const lastMonthEnd = addDays(first, -1);
      return { from: startOfMonth(lastMonthEnd), to: endOfMonth(lastMonthEnd), label: '上月' };
    }
    return { from: addDays(now, -29), to: now, label: '近30天' };
  }, [period]);

  /** ======== 收支区间过滤与统计 ======== */
  const txInRange = useMemo(() => {
    const start = from.getTime();
    const end = to.getTime();
    return tx.filter(t => {
      const ts = new Date(t.createdAt || `${t.date}T${t.time || '00:00'}`).getTime();
      return ts >= start && ts <= end;
    });
  }, [tx, from, to]);

  const sums = useMemo(() => {
    let income = 0, expense = 0;
    txInRange.forEach(t => t.type === 'income' ? income += t.amount : expense += t.amount);
    return { income, expense, net: income - expense };
  }, [txInRange]);

  const share = useMemo(() => {
    const total = sums.income + sums.expense;
    return total > 0 ? (sums.income / total) : 0;
  }, [sums]);

  /** 分类支出 Top5 */
  const top5 = useMemo(() => {
    const m: Record<string, number> = {};
    txInRange.forEach(t => {
      if (t.type === 'expense') m[t.categoryId] = (m[t.categoryId] || 0) + t.amount;
    });
    return Object.entries(m)
      .sort((a,b) => b[1]-a[1])
      .slice(0,5)
      .map(([cid, amt]) => ({ cid, name: CAT_NAME[cid] || cid, amount: amt }));
  }, [txInRange]);

  /** 趋势（天粒度） */
  const days = useMemo(() => rangeDays(from, to), [from, to]);
  const trend = useMemo(() => {
    const map: Record<string, number> = {};
    days.forEach(d => map[d] = 0);
    txInRange.forEach(t => {
      const k = dayKey(t.date || t.createdAt);
      const v = t.type === 'income' ? t.amount : -t.amount;
      map[k] = (map[k] || 0) + v;
    });
    return days.map(d => map[d] || 0);
  }, [txInRange, days]);

  /** ======== 资产统计 ======== */
  const sum = (arr: Holding[]) => arr.reduce((s, i) => s + (i.totalValue || 0), 0);
  const assetStat = useMemo(() => {
    const s3 = sum(web3), s2 = sum(web2), total = s3 + s2;
    const alloc = total > 0 ? [
      { label: '数字资产', value: s3, pct: s3/total, color: '#7C3AED' },
      { label: '传统资产', value: s2, pct: s2/total, color: '#0EA5E9' },
    ] : [];
    // 前 6 持仓（按总值排序）
    const holdings = [...web3 as Holding[], ...web2 as Holding[]]
      .sort((a,b) => (b.totalValue||0)-(a.totalValue||0))
      .slice(0,6);
    return { total, s3, s2, alloc, holdings };
  }, [web3, web2]);

  /** 导出 */
  const onExport = async () => {
    if (mode === 'ledger') {
      const rows = [['id','type','amount','category','note','date','time']];
      txInRange.forEach(t => rows.push([
        t.id, t.type, String(t.amount), CAT_NAME[t.categoryId] || t.categoryId, t.note || '',
        t.date, t.time
      ]));
      const csv = rows.map(r => r.map(v => `"${String(v).replaceAll('"','""')}"`).join(',')).join('\n');
      try {
        await Share.share({ title: `收支报表-${label}`, message: csv });
      } catch {}
    } else {
      const payload = {
        generatedAt: new Date().toISOString(),
        total: assetStat.total,
        web3: web3.map(i => ({ name: i.name, symbol: i.symbol, totalValue: i.totalValue })),
        web2: web2.map(i => ({ name: i.name, symbol: i.symbol, totalValue: i.totalValue, template: i.template })),
      };
      try {
        await Share.share({ title: '资产快照(JSON)', message: JSON.stringify(payload, null, 2) });
      } catch {}
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadAll} />}
        contentContainerStyle={{ padding: 16, paddingBottom: 28 }}
        showsVerticalScrollIndicator={false}
      >
        {/* 头部 */}
        <View style={s.header}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={s.hIcon}><Feather name="bar-chart-2" size={18} color="#fff" /></View>
            <View>
              <Text style={s.h1}>报告与统计</Text>
              <Text style={s.h2}>数据驱动你的财富决策</Text>
            </View>
          </View>
          <TouchableOpacity onPress={onExport} activeOpacity={0.9} style={s.iconBtnLight}>
            <Ionicons name="download-outline" size={18} color="#334155" />
          </TouchableOpacity>
        </View>

        {/* 顶部 Tabs：收支 / 资产 */}
        <Segment
          items={[{label:'收支', value:'ledger'}, {label:'资产', value:'assets'}]}
          value={mode}
          onChange={(v) => setMode(v as Mode)}
        />

        {/* 时间段选择（收支模式下显示；资产也可保留用作持仓快照标题） */}
        <ChipGroup
          items={[{k:'this',t:'本月'}, {k:'last',t:'上月'}, {k:'30d',t:'近30天'}]}
          value={period}
          onChange={(v) => setPeriod(v as Period)}
        />

        {mode === 'ledger' ? (
          <>
            {/* 汇总卡片 */}
            <View style={s.card}>
              <Text style={s.cardTitle}>当期汇总</Text>
              <View style={{ flexDirection:'row', justifyContent:'space-between', marginTop:8 }}>
                <KV label="总收入" value={fmtCNY(sums.income)} color={C.success} />
                <KV label="总支出" value={fmtCNY(sums.expense)} color={C.danger} />
                <KV label="结余" value={fmtCNY(sums.net)} />
              </View>

              {/* 收支占比 */}
              <Text style={s.subTitle}>收支占比</Text>
              <ProgressBar leftPct={share} leftColor={C.success} rightColor={C.danger} />
              <View style={{ flexDirection:'row', gap:16, marginTop:8 }}>
                <Legend color={C.success} text={`收入 ${(share*100||0).toFixed(0)}%`} />
                <Legend color={C.danger} text={`支出 ${((1-share)*100||0).toFixed(0)}%`} />
              </View>
            </View>

            {/* Top5 分类支出 */}
            <View style={s.card}>
              <View style={s.rowBetween}>
                <Text style={s.cardTitle}>分类支出 Top 5</Text>
                <TouchableOpacity activeOpacity={0.8} onPress={() => {}}>
                  <View style={{ flexDirection:'row', alignItems:'center', gap:4 }}>
                    <Text style={{ color:'#2563EB', fontWeight:'700' }}>去查看明细</Text>
                    <Ionicons name="chevron-forward" size={14} color="#2563EB" />
                  </View>
                </TouchableOpacity>
              </View>
              {top5.length === 0 ? (
                <EmptyHint />
              ) : (
                <View style={{ marginTop: 6 }}>
                  {top5.map((it, idx) => (
                    <TopItem key={it.cid} index={idx+1} name={it.name} amount={it.amount} />
                  ))}
                </View>
              )}
            </View>

            {/* 趋势 */}
            <View style={s.card}>
              <Text style={s.cardTitle}>按日趋势</Text>
              <Text style={s.smallSub}>正值为净收入，负值为净支出</Text>
              <Bars data={trend} height={120} />
            </View>
          </>
        ) : (
          <>
            {/* 资产汇总 */}
            <View style={s.card}>
              <Text style={s.cardTitle}>资产总览</Text>
              <View style={{ flexDirection:'row', justifyContent:'space-between', marginTop:8 }}>
                <KV label="资产总价值" value={fmtCNY(assetStat.total)} />
                <KV label="数字资产" value={fmtCNY(assetStat.s3)} color="#7C3AED" />
                <KV label="传统资产" value={fmtCNY(assetStat.s2)} color="#0EA5E9" />
              </View>

              <Text style={s.subTitle}>资产配置</Text>
              {assetStat.alloc.length === 0 ? (
                <EmptyHint />
              ) : (
                <>
                  <StackBar parts={assetStat.alloc.map(a => ({ pct: a.pct, color: a.color }))} />
                  <View style={{ flexDirection:'row', gap:16, marginTop:8, flexWrap:'wrap' }}>
                    {assetStat.alloc.map(a => (
                      <Legend key={a.label} color={a.color} text={`${a.label} ${(a.pct*100).toFixed(0)}%`} />
                    ))}
                  </View>
                </>
              )}
            </View>

            {/* 持仓 Top6 */}
            <View style={s.card}>
              <Text style={s.cardTitle}>主要持仓</Text>
              {assetStat.holdings.length === 0 ? (
                <EmptyHint />
              ) : (
                <View style={{ marginTop: 6 }}>
                  {assetStat.holdings.map((h, i) => (
                    <HoldingRow key={h.id} name={h.name} symbol={h.symbol} value={h.totalValue} />
                  ))}
                </View>
              )}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

/** ===================== 小组件 ===================== */

const Segment = ({
  items, value, onChange,
}: { items: {label:string; value:string}[]; value: string; onChange: (v:string)=>void }) => (
  <View style={s.seg}>
    {items.map(it => {
      const active = it.value === value;
      return (
        <TouchableOpacity key={it.value} onPress={() => onChange(it.value)} activeOpacity={0.9}
          style={[s.segBtn, active && s.segActive]}>
          <Text style={[s.segText, active && s.segTextActive]}>{it.label}</Text>
        </TouchableOpacity>
      );
    })}
  </View>
);

const ChipGroup = ({
  items, value, onChange,
}: { items:{k:string;t:string}[]; value:string; onChange:(v:string)=>void }) => (
  <View style={{ flexDirection:'row', gap:8, marginTop:10 }}>
    {items.map(it => {
      const active = it.k === value;
      return (
        <TouchableOpacity key={it.k} onPress={() => onChange(it.k)} activeOpacity={0.9}
          style={[s.chip, active && s.chipActive]}>
          <Text style={[s.chipText, active && s.chipTextActive]}>{it.t}</Text>
        </TouchableOpacity>
      );
    })}
  </View>
);

const KV = ({ label, value, color }: { label: string; value: string; color?: string }) => (
  <View style={{ alignItems:'center', flex:1 }}>
    <Text style={{ color: C.sub, fontWeight:'700' }}>{label}</Text>
    <Text style={[{ color: C.title, fontWeight:'900', marginTop:6 }, color ? { color } : null]}>{value}</Text>
  </View>
);

const ProgressBar = ({ leftPct, leftColor, rightColor }: { leftPct: number; leftColor: string; rightColor: string }) => (
  <View style={s.progWrap}>
    <View style={[s.progLeft, { width: `${Math.min(100, Math.max(0, leftPct*100))}%`, backgroundColor: leftColor }]} />
    <View style={[s.progRight, { backgroundColor: rightColor }]} />
  </View>
);

const Legend = ({ color, text }: { color: string; text: string }) => (
  <View style={{ flexDirection:'row', alignItems:'center', gap:6 }}>
    <View style={{ width:10, height:10, borderRadius:5, backgroundColor: color }} />
    <Text style={{ color: C.sub, fontWeight:'700' }}>{text}</Text>
  </View>
);

const TopItem = ({ index, name, amount }: { index: number; name: string; amount: number }) => (
  <View style={s.topRow}>
    <View style={[s.rank, { backgroundColor: 'rgba(99,102,241,0.12)'}]}>
      <Text style={{ color: '#4F46E5', fontWeight:'900' }}>{index}</Text>
    </View>
    <Text style={{ flex:1, color: C.title, fontWeight:'800' }}>{name}</Text>
    <Text style={{ color: C.title, fontWeight:'900' }}>{fmtCNY(amount)}</Text>
  </View>
);

const Bars = ({ data, height=120 }: { data: number[]; height?: number }) => {
  const maxAbs = Math.max(1, ...data.map(v => Math.abs(v)));
  return (
    <View style={[s.bars, { height }]}>
      {data.map((v, i) => {
        const h = Math.max(2, Math.round(Math.abs(v) / maxAbs * (height/2)));
        const isPos = v >= 0;
        return (
          <View key={i} style={s.barCol}>
            <View style={[s.bar, { height: isPos ? h : 0, backgroundColor: C.success }]} />
            <View style={s.axis} />
            <View style={[s.bar, { height: !isPos ? h : 0, backgroundColor: C.danger }]} />
          </View>
        );
      })}
    </View>
  );
};

const StackBar = ({ parts }: { parts: { pct: number; color: string }[] }) => (
  <View style={s.stackWrap}>
    {parts.map((p, idx) => (
      <View key={idx} style={{ width: `${p.pct*100}%`, backgroundColor: p.color, height: '100%' }} />
    ))}
  </View>
);

const HoldingRow = ({ name, symbol, value }: { name: string; symbol?: string; value: number }) => (
  <View style={s.hRow}>
    <View style={s.avatar}>
      <Text style={{ color:'#fff', fontWeight:'900' }}>{(symbol || name).slice(0,2).toUpperCase()}</Text>
    </View>
    <Text style={{ flex:1, color: C.title, fontWeight:'800' }} numberOfLines={1}>{name}</Text>
    <Text style={{ color: C.title, fontWeight:'900' }}>{fmtCNY(value)}</Text>
  </View>
);

const EmptyHint = () => (
  <View style={s.empty}>
    <Text style={{ color: C.sub }}>暂无数据</Text>
  </View>
);

/** ===================== 样式 ===================== */
const s = StyleSheet.create({
  header: {
    paddingVertical: 6,
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
  },
  hIcon: { width:36, height:36, borderRadius:10, backgroundColor:'#6366F1', alignItems:'center', justifyContent:'center' },
  h1: { fontSize: 20, color: C.title, fontWeight:'900' },
  h2: { fontSize: 12, color: C.sub, marginTop: 2 },
  iconBtnLight: { width:36, height:36, borderRadius:10, backgroundColor:'rgba(255,255,255,0.85)', alignItems:'center', justifyContent:'center', borderWidth:1, borderColor:'#E5E9FE' },

  seg: {
    marginTop: 12,
    backgroundColor:'#F1F5FF',
    borderRadius: 12,
    borderWidth:1, borderColor:'#E6EBFF',
    padding: 4, flexDirection:'row',
  },
  segBtn: { flex:1, height:40, borderRadius:10, alignItems:'center', justifyContent:'center' },
  segActive: { backgroundColor:'#fff', shadowColor:'#000', shadowOpacity:0.06, shadowRadius:6, elevation:3 },
  segText: { color: C.text, fontWeight:'700' },
  segTextActive: { color:'#2563EB', fontWeight:'900' },

  chip: { height:32, paddingHorizontal:12, borderRadius:999, backgroundColor:'#EEF2FF', alignItems:'center', justifyContent:'center', borderWidth:1, borderColor:'#E6EBFF' },
  chipActive: { backgroundColor:'#DBEAFE' },
  chipText: { color: C.text, fontWeight:'700' },
  chipTextActive: { color:'#2563EB', fontWeight:'900' },

  card: { backgroundColor:'#fff', borderRadius:16, borderWidth:1, borderColor:'#E6EAFF', padding:14, marginTop:12 },
  cardTitle: { color: C.title, fontWeight:'900' },
  subTitle: { color: C.sub, marginTop: 12, marginBottom: 6, fontWeight:'700' },
  smallSub: { color: C.sub, marginTop: 6 },

  progWrap: { height: 10, borderRadius: 999, backgroundColor:'#F1F5F9', overflow:'hidden', flexDirection:'row', marginTop:6 },
  progLeft: { height:'100%' },
  progRight: { height:'100%', flex:1 },

  rowBetween: { flexDirection:'row', justifyContent:'space-between', alignItems:'center' },

  topRow: { flexDirection:'row', alignItems:'center', paddingVertical:10, borderBottomWidth:1, borderBottomColor:'#F1F5F9' },
  rank: { width:28, height:28, borderRadius:8, alignItems:'center', justifyContent:'center', marginRight:10 },

  bars: { flexDirection:'row', alignItems:'center', marginTop:10 },
  barCol: { flex:1, alignItems:'center', justifyContent:'center' },
  bar: { width:6, borderRadius:3 },
  axis: { width:6, height:2, backgroundColor: C.line, borderRadius:1, marginVertical:2 },

  stackWrap: { height:12, borderRadius:999, backgroundColor:'#F1F5F9', overflow:'hidden', marginTop:6, borderWidth:1, borderColor:'#EAF0FF' },

  hRow: { flexDirection:'row', alignItems:'center', gap:10, paddingVertical:10, borderBottomWidth:1, borderBottomColor:'#F1F5F9' },
  avatar: { width:36, height:36, borderRadius:10, backgroundColor:'#6366F1', alignItems:'center', justifyContent:'center' },

  empty: { paddingVertical:20, alignItems:'center' },
});