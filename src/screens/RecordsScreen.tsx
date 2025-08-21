import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert, SafeAreaView, TextInput, View, Text,
  SectionList, StyleSheet, Pressable, Dimensions
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  SegTabs, ExpenseFormCard, AssetTab, DateInputModal, TimeInputModal,
} from "../components/accounting";

import { useTransactions } from "../components/accounting/hooks/useTransactions";
import { useHoldings } from "../components/accounting/hooks/useHoldings";

import { ScreenHeader } from "../components/accounting/layouts/ScreenHeader";
import { TabKey, TxType } from "../components/accounting/types";
import { expenseCategories, incomeCategories, CAT_NAME } from "../components/accounting/utils/categories";
import { fmtCNY, nowTime, todayStr } from "../components/accounting/utils/format";
import { C } from "../components/accounting/styles";

const SCREEN_W = Dimensions.get("window").width;
const MENU_W = 220;

export default function RecordsScreen() {
  const nav = useNavigation<any>();
  const insets = useSafeAreaInsets();

  // 顶部 tabs
  const [tab, setTab] = useState<TabKey>("expense");
  // 收/支
  const [txType, setTxType] = useState<TxType>("expense");

  // 表单
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(todayStr());
  const [time, setTime] = useState(nowTime());
  const [dateModal, setDateModal] = useState(false);
  const [timeModal, setTimeModal] = useState(false);

  // 数据 hooks
  const { list, load, save, sections } = useTransactions();
  const { web3, web2, load: loadHoldings, removeHolding, sum } = useHoldings();

  useEffect(() => {
    load();
    loadHoldings();
  }, [load, loadHoldings]);

  const quicks = useMemo(() => ["10", "25", "50", "100"], []);
  const currentCategories = txType === "income" ? incomeCategories : expenseCategories;

  const onSave = async () => {
    const n = parseFloat(amount);
    if (!amount || isNaN(n) || n <= 0 || !categoryId) {
      Alert.alert("提示", "请输入正确金额并选择分类");
      return;
    }
    await save({
      id: `tx_${Date.now()}`,
      type: txType,
      amount: n,
      categoryId,
      note: note?.trim(),
      date,
      time,
      createdAt: new Date().toISOString(),
    });
    setAmount(""); setCategoryId(""); setNote(""); setDate(todayStr()); setTime(nowTime());
    Alert.alert("成功", `${txType === "income" ? "收入" : "支出"}已保存`);
  };

  /** -------- 顶部“更多”弹出菜单（锚定三点按钮） -------- */
  const moreRef = useRef<View>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [menuPos, setMenuPos] = useState<{ left: number; top: number }>({ left: SCREEN_W - MENU_W - 12, top: insets.top + 56 });

  const openMenu = () => {
    // 动态测量三点按钮在屏幕中的坐标
    moreRef.current?.measureInWindow?.((x, y, w, h) => {
      const top = Math.max(insets.top + 8, y + h + 6);
      // 让菜单右边与按钮右边对齐，且不越界
      const left = Math.min(
        Math.max(8, x + w - MENU_W),
        SCREEN_W - 8 - MENU_W
      );
      setMenuPos({ left, top });
      setMenuVisible(true);
    }) || setMenuVisible(true);
  };

  const closeMenu = () => setMenuVisible(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#EEF2FF" }}>
      {/* 顶栏：首页风格（无返回）——与“资产”页一致的布局 */}
      <ScreenHeader
        title="记录收支"
        subtitle="添加收变或支出记录"
        leadingIcon="document-text-outline"
        onHelp={() => Alert.alert("帮助", "这里放使用指引/FAQ")}
        onMore={openMenu}
        moreRef={moreRef}
      />

      <SegTabs value={tab} onChange={setTab} />

      {tab === "expense" ? (
        // SectionList 作为整页滚动容器
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 28 }}
          stickySectionHeadersEnabled
          ListHeaderComponent={
            <ExpenseFormCard
              txType={txType}
              setTxType={setTxType}
              amount={amount}
              setAmount={setAmount}
              quickAmounts={quicks}
              categories={currentCategories}
              categoryId={categoryId}
              setCategoryId={setCategoryId}
              noteSlot={
                <TextInput
                  value={note}
                  onChangeText={setNote}
                  placeholder="为此次交易添加备注…"
                  placeholderTextColor="#94a3b8"
                  style={{
                    height: 44,
                    borderRadius: 10,
                    paddingHorizontal: 12,
                    backgroundColor: "#fff",
                    borderWidth: 1,
                    borderColor: "#E2E8F0",
                  }}
                />
              }
              date={date}
              onPickDate={() => setDateModal(true)}
              time={time}
              onPickTime={() => setTimeModal(true)}
              onSave={onSave}
            />
          }
          renderSectionHeader={({ section: { title } }) => (
            <View style={sx.section}>
              <Text style={sx.sectionText}>{title}</Text>
            </View>
          )}
          renderItem={({ item }) => (
            <View style={sx.txItem}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: C.title, fontWeight: "800" }}>
                  {CAT_NAME[item.categoryId] || item.categoryId}
                </Text>
                <Text style={{ color: C.sub, marginTop: 2 }}>
                  {item.time} · {item.note || "—"}
                </Text>
              </View>
              <Text style={{ fontWeight: "900", color: item.type === "income" ? "#059669" : C.title }}>
                {item.type === "income" ? "+" : "-"}
                {fmtCNY(item.amount)}
              </Text>
            </View>
          )}
          ListEmptyComponent={
            <View style={{ alignItems: "center", marginTop: 12 }}>
              <Text style={{ color: C.sub }}>暂无历史记录</Text>
            </View>
          }
        />
      ) : tab === "web3" ? (
        <AssetTab mode="web3" list={web3} onAddPress={() => {}} onRemove={(id) => removeHolding("web3", id)} sum={sum} />
      ) : (
        <AssetTab mode="web2" list={web2} onAddPress={() => {}} onRemove={(id) => removeHolding("web2", id)} sum={sum} />
      )}

      {/* 弹窗 */}
      <DateInputModal visible={dateModal} value={date} onChange={setDate} onClose={() => setDateModal(false)} />
      <TimeInputModal visible={timeModal} value={time} onChange={setTime} onClose={() => setTimeModal(false)} />

      {/* 右上角“更多”菜单（锚定三点按钮） */}
      {menuVisible && (
        <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
          <Pressable style={StyleSheet.absoluteFill} onPress={closeMenu} />
          <View style={[sx.menu, { left: menuPos.left, top: menuPos.top }]}>
            <Pressable style={sx.menuItem} onPress={() => { closeMenu(); nav.navigate("Reports"); }}>
              <Ionicons name="stats-chart" size={18} color={C.title} />
              <Text style={sx.menuText}>查看统计</Text>
            </Pressable>

            <View style={sx.divider} />

            <Pressable style={sx.menuItem} onPress={() => { closeMenu(); nav.navigate("CategoryManager"); }}>
              <Ionicons name="folder-open-outline" size={18} color={C.title} />
              <Text style={sx.menuText}>分类管理</Text>
            </Pressable>

            <Pressable style={sx.menuItem} onPress={() => { closeMenu(); nav.navigate("TemplateManager"); }}>
              <Ionicons name="add-circle-outline" size={18} color={C.title} />
              <Text style={sx.menuText}>模板管理</Text>
            </Pressable>

            <View style={sx.divider} />

            <Pressable style={sx.menuItem} onPress={() => { closeMenu(); nav.navigate("AccountingHelp"); }}>
              <Ionicons name="help-circle-outline" size={18} color={C.title} />
              <Text style={sx.menuText}>页面帮助</Text>
            </Pressable>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const sx = StyleSheet.create({
  section: { backgroundColor: "transparent", paddingTop: 12, paddingBottom: 6, paddingHorizontal: 16 },
  sectionText: { color: C.text, fontWeight: "800" },
  txItem: {
    marginHorizontal: 16,
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1, borderColor: "#E2E8F0",
    marginBottom: 8,
    flexDirection: "row", alignItems: "center", gap: 10,
  },

  menu: {
    position: "absolute",
    width: MENU_W,
    borderRadius: 14,
    backgroundColor: "#fff",
    paddingVertical: 6,
    // 阴影
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
    borderWidth: 1,
    borderColor: "rgba(226,232,240,0.9)",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 10,
  },
  menuText: { color: C.title, fontSize: 15, fontWeight: "700" },
  divider: { height: 1, backgroundColor: "rgba(226,232,240,0.8)", marginVertical: 4 },
});