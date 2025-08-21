import React, { useMemo, useState, useCallback } from "react";
import {
  Alert,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Platform,
  Modal,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

// ✅ 新增：使用统一数据服务（MMKV + AsyncStorage + Supabase 同步）
import { addTx } from "../../services/transactions";

/** -------------------- 类型 -------------------- */
type TxType = "income" | "expense";
type TabKey = "expense" | "web3" | "web2";

/** -------------------- 辅助 -------------------- */
const fmtCNY = (n: number) => `¥${Number(n || 0).toLocaleString("zh-CN", { maximumFractionDigits: 2 })}`;
const todayStr = () => {
  const d = new Date();
  const YYYY = d.getFullYear();
  const MM = String(d.getMonth() + 1).padStart(2, "0");
  const DD = String(d.getDate()).padStart(2, "0");
  return `${YYYY}/${MM}/${DD}`;
};
const nowTime = () => {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
};

/** -------------------- 分类（参照你的网页） -------------------- */
const expenseCategories = [
  { id: "food", name: "餐饮", icon: "utensils", bg: "#FDEAD7", fg: "#F59E0B" },
  { id: "transport", name: "交通", icon: "truck", bg: "#DBEAFE", fg: "#2563EB" },
  { id: "shopping", name: "购物", icon: "shopping-bag", bg: "#EDE9FE", fg: "#7C3AED" },
  { id: "housing", name: "住房", icon: "home", bg: "#DCFCE7", fg: "#16A34A" },
  { id: "coffee", name: "咖啡", icon: "coffee", bg: "#FEF3C7", fg: "#D97706" },
  { id: "entertainment", name: "娱乐", icon: "film", bg: "#FFE4E6", fg: "#E11D48" },
  { id: "medical", name: "医疗", icon: "heart", bg: "#FFE4E6", fg: "#DC2626" },
  { id: "education", name: "教育", icon: "book", bg: "#E0E7FF", fg: "#4F46E5" },
  { id: "utilities", name: "水电费", icon: "zap", bg: "#E0F2FE", fg: "#0284C7" },
  { id: "clothes", name: "服装", icon: "shopping-cart", bg: "#F3E8FF", fg: "#8B5CF6" },
  { id: "travel", name: "旅行", icon: "send", bg: "#E0E7FF", fg: "#4338CA" },
  { id: "fitness", name: "健身", icon: "activity", bg: "#DCFCE7", fg: "#16A34A" },
  { id: "beauty", name: "美容", icon: "smile", bg: "#FFE4E6", fg: "#F43F5E" },
  { id: "devices", name: "数码产品", icon: "cpu", bg: "#E2E8F0", fg: "#1F2937" },
  { id: "insurance", name: "保险", icon: "shield", bg: "#E0E7FF", fg: "#1D4ED8" },
  { id: "pets", name: "宠物", icon: "heart", bg: "#FFEDD5", fg: "#F97316" },
  { id: "gifts", name: "礼品", icon: "gift", bg: "#FEF9C3", fg: "#CA8A04" },
  { id: "charity", name: "慈善", icon: "handshake", bg: "#D1FAE5", fg: "#059669" },
  { id: "other", name: "其他", icon: "more-horizontal", bg: "#F1F5F9", fg: "#475569" },
];

const incomeCategories = [
  { id: "salary", name: "工资", icon: "dollar-sign", bg: "#DCFCE7", fg: "#16A34A" },
  { id: "parttime", name: "兼职", icon: "briefcase", bg: "#DBEAFE", fg: "#2563EB" },
  { id: "investment", name: "投资", icon: "trending-up", bg: "#F3E8FF", fg: "#7C3AED" },
  { id: "bonus", name: "奖金", icon: "gift", bg: "#FEF3C7", fg: "#D97706" },
  { id: "sidebusiness", name: "生意收入", icon: "building", bg: "#E0E7FF", fg: "#4F46E5" },
  { id: "other_income", name: "其他收入", icon: "plus-circle", bg: "#F1F5F9", fg: "#475569" },
];

/** -------------------- 小组件 -------------------- */
const Chip = ({ label, onPress }: { label: string; onPress: () => void }) => (
  <TouchableOpacity onPress={onPress} style={styles.chip}>
    <Text style={styles.chipText}>{label}</Text>
  </TouchableOpacity>
);

const SegTabs = ({
  value,
  onChange,
}: {
  value: TabKey;
  onChange: (v: TabKey) => void;
}) => {
  const tabs: { key: TabKey; label: string; icon: string }[] = [
    { key: "expense", label: "收支记录", icon: "file-text" },
    { key: "web3", label: "数字资产", icon: "credit-card" },
    { key: "web2", label: "传统资产", icon: "briefcase" },
  ];

  return (
    <View style={styles.tabsWrap}>
      {tabs.map((t) => (
        <TouchableOpacity
          key={t.key}
          onPress={() => onChange(t.key)}
          style={[styles.tabBtn, value === t.key && styles.tabBtnActive]}
          activeOpacity={0.9}
        >
          <Feather
            name={t.icon as any}
            size={14}
            color={value === t.key ? "#2563EB" : "#475569"}
          />
          <Text
            style={[
              styles.tabText,
              value === t.key && { color: "#2563EB", fontWeight: "700" },
            ]}
          >
            {t.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const SummaryCard = ({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) => (
  <View style={styles.summaryCard}>
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
      <Text style={styles.summaryTitle}>{title}</Text>
      <View style={{ flexDirection: "row", gap: 8 }}>
        <TouchableOpacity style={styles.roundBtn}>
          <Feather name="eye" size={16} color="#0f172a" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.roundBtn}>
          <Feather name="refresh-ccw" size={16} color="#0f172a" />
        </TouchableOpacity>
      </View>
    </View>
    {children}
  </View>
);

const CategoryCell = ({
  name,
  icon,
  bg,
  fg,
  selected,
  onPress,
}: {
  name: string;
  icon: string;
  bg: string;
  fg: string;
  selected: boolean;
  onPress: () => void;
}) => (
  <TouchableOpacity
    onPress={onPress}
    style={[
      styles.catCell,
      { borderColor: selected ? "#3B82F6" : "rgba(226,232,240,1)", backgroundColor: "#fff" },
      selected && { shadowOpacity: 0.15, shadowRadius: 10, elevation: 2 },
    ]}
    activeOpacity={0.9}
  >
    <View style={[styles.catIconWrap, { backgroundColor: bg }]}>
      <Feather name={icon as any} size={16} color={fg} />
    </View>
    <Text style={styles.catName} numberOfLines={1}>
      {name}
    </Text>
  </TouchableOpacity>
);

/** -------------------- 页面 -------------------- */
export default function AccountingScreen() {
  const nav = useNavigation<any>();

  // tabs & tx type
  const [tab, setTab] = useState<TabKey>("expense");
  const [txType, setTxType] = useState<TxType>("expense");

  // form
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(todayStr());
  const [time, setTime] = useState(nowTime());

  // 选择器（为了不引第三方，先用简易 Modal 手输）
  const [dateModal, setDateModal] = useState(false);
  const [timeModal, setTimeModal] = useState(false);

  const currentCategories = txType === "income" ? incomeCategories : expenseCategories;

  const totalInThisTab = 0; // 真实数据接后端/本地时计算

  const onSave = useCallback(async () => {
    const n = parseFloat(amount);
    if (!amount || isNaN(n) || n <= 0 || !categoryId) {
      Alert.alert("提示", "请输入正确金额并选择分类");
      return;
    }

    // ✅ 使用统一数据层：本地（MMKV+AS）持久化 & 已登录时自动 upsert 到 Supabase
    await addTx({
      type: txType,
      amount: n,
      categoryId,
      note: note?.trim(),
      date,
      time,
    });

    // 复位表单
    setAmount("");
    setCategoryId("");
    setNote("");
    setDate(todayStr());
    setTime(nowTime());

    Alert.alert("成功", `${txType === "income" ? "收入" : "支出"}已保存`);
  }, [amount, txType, categoryId, note, date, time]);

  const onAddAsset = useCallback(
    (mode: "digital" | "traditional") => {
      if (nav?.navigate) {
        try {
          nav.navigate("AddAsset", { mode });
          return;
        } catch {
          // ignore
        }
      }
      Alert.alert("提示", "未注册 AddAsset 路由，请稍后在导航中添加。");
    },
    [nav]
  );

  // 快捷金额
  const quicks = useMemo(() => ["10", "25", "50", "100"], []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#EEF2FF" }}>
      {/* 头部 */}
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => nav.goBack()}>
            <Ionicons name="chevron-back" size={22} color="#334155" />
          </TouchableOpacity>
          <View>
            <Text style={styles.h1}>记录收支</Text>
            <Text style={styles.h2}>添加收变或支出记录</Text>
          </View>
        </View>
      </View>

      {/* 标签 */}
      <SegTabs value={tab} onChange={setTab} />

      {/* 内容 */}
      {tab === "expense" ? (
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          <View style={styles.card}>
            {/* 收入/支出切换 */}
            <View style={styles.typeSwitch}>
              <TouchableOpacity
                style={[styles.typeBtn, txType === "expense" && styles.typeActiveExpense]}
                onPress={() => {
                  setTxType("expense");
                  setCategoryId("");
                }}
                activeOpacity={0.9}
              >
                <Feather name="minus" size={16} color={txType === "expense" ? "#DC2626" : "#64748B"} />
                <Text style={[styles.typeText, txType === "expense" && { color: "#DC2626", fontWeight: "700" }]}>
                  支出
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.typeBtn, txType === "income" && styles.typeActiveIncome]}
                onPress={() => {
                  setTxType("income");
                  setCategoryId("");
                }}
                activeOpacity={0.9}
              >
                <Feather name="plus" size={16} color={txType === "income" ? "#16A34A" : "#64748B"} />
                <Text style={[styles.typeText, txType === "income" && { color: "#16A34A", fontWeight: "700" }]}>
                  收入
                </Text>
              </TouchableOpacity>
            </View>

            {/* 金额 */}
            <Text style={styles.label}>金额</Text>
            <View style={styles.amountBox}>
              <TextInput
                value={amount}
                onChangeText={setAmount}
                placeholder="0.00"
                placeholderTextColor="#94a3b8"
                keyboardType="decimal-pad"
                style={styles.amountInput}
              />
              <Text style={styles.amountSymbol}>¥</Text>
            </View>
            <View style={styles.quickRow}>
              {quicks.map((q) => (
                <Chip key={q} label={`¥${q}`} onPress={() => setAmount(q)} />
              ))}
            </View>

            {/* 分类 */}
            <Text style={[styles.label, { marginTop: 14 }]}>分类</Text>
            <View style={styles.catGrid}>
              {currentCategories.map((c) => (
                <CategoryCell
                  key={c.id}
                  name={c.name}
                  icon={c.icon}
                  bg={c.bg}
                  fg={c.fg}
                  selected={categoryId === c.id}
                  onPress={() => setCategoryId(c.id)}
                />
              ))}
            </View>

            {/* 备注 */}
            <Text style={[styles.label, { marginTop: 8 }]}>备注（可选）</Text>
            <TextInput
              value={note}
              onChangeText={setNote}
              placeholder="为此次交易添加备注…"
              placeholderTextColor="#94a3b8"
              style={styles.noteInput}
            />

            {/* 日期 */}
            <Text style={[styles.label, { marginTop: 8 }]}>日期</Text>
            <TouchableOpacity onPress={() => setDateModal(true)} activeOpacity={0.8} style={styles.selectorRow}>
              <Text style={styles.selectorText}>{date}</Text>
              <Feather name="calendar" size={16} color="#334155" />
            </TouchableOpacity>

            {/* 时间 */}
            <Text style={[styles.label, { marginTop: 8 }]}>时间</Text>
            <TouchableOpacity onPress={() => setTimeModal(true)} activeOpacity={0.8} style={styles.selectorRow}>
              <Text style={styles.selectorText}>{time}</Text>
              <Feather name="clock" size={16} color="#334155" />
            </TouchableOpacity>

            {/* 保存 */}
            <TouchableOpacity
              style={[styles.saveBtn, { backgroundColor: "#6B7BFF" }]}
              onPress={onSave}
              activeOpacity={0.9}
            >
              <Feather name="check" size={16} color="#fff" />
              <Text style={styles.saveText}>保存</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          <View style={[styles.summaryWrap]}>
            <SummaryCard title={tab === "web3" ? "数字资产" : "传统资产"}>
              <View style={styles.overviewBox}>
                <Text style={styles.overviewLabel}>投资组合总价值</Text>
                <Text style={styles.overviewValue}>{fmtCNY(totalInThisTab)}</Text>
              </View>
              <View style={[styles.overviewRow]}>
                <View style={styles.overviewCell}>
                  <Text style={styles.overviewSmall}>24小时变化</Text>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                    <Feather name="trending-up" size={14} color="#059669" />
                    <Text style={[styles.overviewPct, { color: "#059669" }]}>0.00%</Text>
                  </View>
                </View>
                <View style={styles.overviewCell}>
                  <Text style={styles.overviewSmall}>资产数量</Text>
                  <Text style={styles.overviewBig}>0</Text>
                </View>
              </View>

              <View style={{ marginTop: 14, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <Text style={{ fontSize: 16, fontWeight: "700", color: "#0f172a" }}>投资组合持仓</Text>
                <TouchableOpacity
                  style={styles.addAssetBtn}
                  onPress={() => onAddAsset(tab === "web3" ? "digital" : "traditional")}
                >
                  <Feather name="plus" size={16} color="#fff" />
                  <Text style={{ color: "#fff", fontWeight: "700" }}>添加资产</Text>
                </TouchableOpacity>
              </View>

              {/* 空态 */}
              <View style={styles.holdingEmpty}>
                <View style={styles.holdingIcon}>
                  <Feather name="link" size={24} color="#94a3b8" />
                </View>
                <Text style={{ fontWeight: "800", color: "#0f172a", marginTop: 6, marginBottom: 4 }}>
                  开始构建您的投资组
                </Text>
                <Text style={{ color: "#64748b" }}>添加您的第一个资产</Text>

                <TouchableOpacity
                  style={[styles.addAssetBtn, { marginTop: 14 }]}
                  onPress={() => onAddAsset(tab === "web3" ? "digital" : "traditional")}
                >
                  <Feather name="plus" size={16} color="#fff" />
                  <Text style={{ color: "#fff", fontWeight: "700" }}>添加您的第一个资产</Text>
                </TouchableOpacity>
              </View>
            </SummaryCard>
          </View>
        </ScrollView>
      )}

      {/* 日期/时间 简易输入弹层（避免引第三方依赖） */}
      <Modal transparent visible={dateModal} animationType="fade" onRequestClose={() => setDateModal(false)}>
        <View style={styles.modalMask}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>输入日期（YYYY/MM/DD）</Text>
            <TextInput
              value={date}
              onChangeText={setDate}
              placeholder="2025/08/07"
              style={styles.modalInput}
              keyboardType={Platform.OS === "ios" ? "numbers-and-punctuation" : "default"}
            />
            <View style={styles.modalRow}>
              <TouchableOpacity style={styles.modalBtnGhost} onPress={() => setDateModal(false)}>
                <Text style={styles.modalGhostText}>取消</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalBtn} onPress={() => setDateModal(false)}>
                <Text style={styles.modalBtnText}>确定</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal transparent visible={timeModal} animationType="fade" onRequestClose={() => setTimeModal(false)}>
        <View style={styles.modalMask}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>输入时间（HH:mm）</Text>
            <TextInput
              value={time}
              onChangeText={setTime}
              placeholder="14:30"
              style={styles.modalInput}
              keyboardType={Platform.OS === "ios" ? "numbers-and-punctuation" : "default"}
            />
            <View style={styles.modalRow}>
              <TouchableOpacity style={styles.modalBtnGhost} onPress={() => setTimeModal(false)}>
                <Text style={styles.modalGhostText}>取消</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalBtn} onPress={() => setTimeModal(false)}>
                <Text style={styles.modalBtnText}>确定</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

/** -------------------- 样式 -------------------- */
const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 10,
    backgroundColor: "transparent",
    borderBottomWidth: 0,
  },
  iconBtn: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: "#f1f5f9", alignItems: "center", justifyContent: "center",
  },
  h1: { fontSize: 20, fontWeight: "800", color: "#0f172a" },
  h2: { fontSize: 12, color: "#64748b", marginTop: 2 },

  tabsWrap: {
    flexDirection: "row",
    margin: 16,
    padding: 4,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.8)",
    borderWidth: 1, borderColor: "rgba(255,255,255,0.5)",
  },
  tabBtn: {
    flex: 1, height: 40, borderRadius: 12,
    alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 6,
  },
  tabBtnActive: {
    backgroundColor: "#fff", shadowColor: "#000", shadowOpacity: 0.06, shadowRadius: 6, elevation: 3,
  },
  tabText: { fontSize: 13, color: "#475569", fontWeight: "600" },

  card: {
    marginHorizontal: 16, marginBottom: 14,
    backgroundColor: "rgba(255,255,255,0.88)", borderRadius: 16,
    padding: 16, borderWidth: 1, borderColor: "rgba(255,255,255,0.6)",
  },
  typeSwitch: { flexDirection: "row", backgroundColor: "#F1F5F9", borderRadius: 12, padding: 4, marginBottom: 12 },
  typeBtn: { flex: 1, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 6 },
  typeActiveExpense: { backgroundColor: "#fff" },
  typeActiveIncome: { backgroundColor: "#fff" },
  typeText: { fontSize: 14, color: "#64748B", fontWeight: "600" },

  label: { fontSize: 13, color: "#334155", fontWeight: "700", marginBottom: 8, marginTop: 6 },

  amountBox: {
    height: 64, borderRadius: 12, borderWidth: 1, borderColor: "#E2E8F0",
    backgroundColor: "#fff", paddingHorizontal: 12, justifyContent: "center",
  },
  amountInput: { fontSize: 28, fontWeight: "800", color: "#0f172a" },
  amountSymbol: { position: "absolute", right: 12, top: 18, fontSize: 18, color: "#64748b" },

  quickRow: { flexDirection: "row", gap: 8, marginTop: 10 },
  chip: { paddingHorizontal: 12, height: 36, backgroundColor: "#F1F5F9", borderRadius: 999, alignItems: "center", justifyContent: "center" },
  chipText: { color: "#334155", fontSize: 13, fontWeight: "600" },

  catGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  catCell: {
    width: "48%", padding: 14, borderRadius: 14, borderWidth: 2,
  },
  catIconWrap: {
    width: 36, height: 36, borderRadius: 999, alignItems: "center", justifyContent: "center", marginBottom: 8,
  },
  catName: { textAlign: "left", color: "#0f172a", fontWeight: "700" },

  noteInput: {
    height: 44, borderRadius: 10, paddingHorizontal: 12,
    backgroundColor: "#fff", borderWidth: 1, borderColor: "#E2E8F0",
  },

  selectorRow: {
    height: 44, borderRadius: 10, paddingHorizontal: 12,
    backgroundColor: "#fff", borderWidth: 1, borderColor: "#E2E8F0",
    alignItems: "center", justifyContent: "space-between", flexDirection: "row",
  },
  selectorText: { color: "#0f172a", fontWeight: "700" },

  saveBtn: {
    marginTop: 16, height: 48, borderRadius: 12,
    alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 8,
  },
  saveText: { color: "#fff", fontSize: 16, fontWeight: "800" },

  summaryWrap: { paddingHorizontal: 16, paddingTop: 8 },
  summaryCard: {
    backgroundColor: "rgba(255,255,255,0.86)", borderRadius: 18,
    borderWidth: 1, borderColor: "rgba(59,130,246,0.2)", padding: 14,
  },
  summaryTitle: { fontSize: 20, fontWeight: "900", color: "#0f172a" },

  overviewBox: {
    backgroundColor: "#fff", borderRadius: 14, padding: 16,
    borderWidth: 1, borderColor: "#E2E8F0", marginTop: 10,
  },
  overviewLabel: { color: "#64748b", fontWeight: "700" },
  overviewValue: { color: "#0f172a", fontSize: 26, fontWeight: "900", marginTop: 6 },

  overviewRow: { flexDirection: "row", gap: 10, marginTop: 10 },
  overviewCell: {
    flex: 1, backgroundColor: "#fff", borderRadius: 14, padding: 16,
    borderWidth: 1, borderColor: "#E2E8F0",
  },
  overviewSmall: { color: "#334155", fontWeight: "700" },
  overviewPct: { fontSize: 18, fontWeight: "900" },
  overviewBig: { fontSize: 22, fontWeight: "900", color: "#0f172a" },

  addAssetBtn: {
    height: 44, paddingHorizontal: 16, borderRadius: 12,
    backgroundColor: "#2563EB", flexDirection: "row", alignItems: "center", gap: 8,
  },
  holdingEmpty: {
    marginTop: 16, backgroundColor: "#fff", borderRadius: 20, padding: 20,
    borderWidth: 1, borderColor: "#E2E8F0", alignItems: "center",
  },
  holdingIcon: {
    width: 64, height: 64, borderRadius: 32, backgroundColor: "#F1F5F9",
    alignItems: "center", justifyContent: "center",
  },

  modalMask: { flex: 1, backgroundColor: "rgba(0,0,0,0.45)", alignItems: "center", justifyContent: "center" },
  modalCard: { width: "86%", backgroundColor: "#fff", borderRadius: 16, padding: 16 },
  modalTitle: { fontSize: 16, fontWeight: "800", color: "#0f172a", marginBottom: 8 },
  modalInput: {
    height: 44, borderRadius: 10, paddingHorizontal: 12,
    backgroundColor: "#fff", borderWidth: 1, borderColor: "#E2E8F0",
  },
  modalRow: { flexDirection: "row", justifyContent: "flex-end", gap: 10, marginTop: 12 },
  modalBtn: { paddingHorizontal: 14, height: 40, borderRadius: 10, backgroundColor: "#3B82F6", alignItems: "center", justifyContent: "center" },
  modalBtnText: { color: "#fff", fontWeight: "800" },
  modalBtnGhost: { paddingHorizontal: 14, height: 40, borderRadius: 10, backgroundColor: "#F1F5F9", alignItems: "center", justifyContent: "center" },
  modalGhostText: { color: "#334155", fontWeight: "700" },
});