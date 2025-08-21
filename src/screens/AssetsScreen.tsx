// src/screens/AssetsScreen.tsx
import React, { useMemo, useState, useCallback, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  SafeAreaView,
  RefreshControl,
  TouchableOpacity,
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

import { PortfolioAsset } from "../types/asset";
import {
  AssetsHeader,
  AssetsSegment,
  SummaryCard,
  EmptyState,
  AssetListItem,
} from "../components/assets";
import Skeleton from "../components/common/Skeleton";

/** ========== 工具 ========== */
const formatCNY = (v: number | undefined) =>
  `¥${Number(v || 0).toLocaleString("zh-CN", { maximumFractionDigits: 2 })}`;

/** 守护卡片的本地开关；24 小时内不再出现 */
const DISMISS_KEY = "AR_ASSETS_GUARD_DISMISSED_AT";
const DISMISS_TTL = 24 * 60 * 60 * 1000; // 24h，可按需改

export default function AssetsScreen() {
  const nav = useNavigation<any>();

  const [showBalances, setShowBalances] = useState(true);
  const [activeTab, setActiveTab] = useState<"digital" | "traditional">("digital");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // 守护卡片显隐
  const [showGuard, setShowGuard] = useState<boolean>(true);

  // 模拟分页数据（接你真实接口时替换）
  const pageRef = useRef(1);
  const [data, setData] = useState<PortfolioAsset[]>([]);

  /** 读取守护卡片关闭时间；未设置或超过 TTL 则显示 */
  useEffect(() => {
    (async () => {
      try {
        const at = await AsyncStorage.getItem(DISMISS_KEY);
        if (!at) {
          setShowGuard(true);
        } else {
          const passed = Date.now() - Number(at);
          setShowGuard(passed > DISMISS_TTL);
        }
      } catch {
        setShowGuard(true);
      }
    })();
  }, []);

  /** 关闭守护卡片（写入当前时间戳） */
  const dismissGuard = useCallback(async () => {
    try {
      await AsyncStorage.setItem(DISMISS_KEY, String(Date.now()));
    } finally {
      setShowGuard(false);
    }
  }, []);

  const openGuard = useCallback(() => {
    // 进入守护中心（已在 RootStack 注册为 "FinanceGuard"）
    nav.navigate("FinanceGuard");
  }, [nav]);

  const loadInitial = useCallback(async () => {
    setIsLoading(true);
    // TODO: 替换为真实接口
    await new Promise((r) => setTimeout(r, 800));
    setData([]); // 初始空
    setIsLoading(false);
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    pageRef.current = 1;
    // TODO: 拉取第一页数据
    await new Promise((r) => setTimeout(r, 600));
    setData([]); // 示例：保持空
    setRefreshing(false);
  }, []);

  const loadMore = useCallback(async () => {
    // TODO: 翻页加载
    // if (hasMore) { fetch next; setData(prev => [...prev, ...next]) }
  }, []);

  useEffect(() => {
    loadInitial();
  }, [loadInitial]);

  const digitalAssets = useMemo(() => data.filter((a) => a.type === "crypto"), [data]);
  const traditionalAssets = useMemo(
    () => data.filter((a) => ["stock", "cash", "savings", "fund"].includes(a.type)),
    [data]
  );

  const list = activeTab === "digital" ? digitalAssets : traditionalAssets;
  const total = list.reduce((s, a) => s + (a.totalValue || 0), 0);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (a) => a.name?.toLowerCase().includes(q) || a.symbol?.toLowerCase().includes(q)
    );
  }, [list, search]);

  const goAdd = () => nav.navigate("AddAsset", { mode: activeTab });
  const summaryColor = activeTab === "digital" ? "#6D5DF6" : "#2F9B7A";

  return (
    <SafeAreaView style={styles.safe}>
      <AssetsHeader
        showBalances={showBalances}
        onToggleBalances={() => setShowBalances((v) => !v)}
        // ✅ 首页不需要返回按钮：不再传 onBack
        onRefresh={onRefresh}
        onAdd={goAdd}
      />

      {/* 守护中心（VIP）卡片 —— 可关闭，24h 冷却 */}
      {showGuard && (
        <View style={g.card}>
          <View style={g.left}>
            <Text style={g.title}>财务守护中心（VIP）</Text>
            <Text style={g.sub} numberOfLines={2}>
              预算超支 · 账单到期 · 现金流风险 · 仓位集中 等智能提醒
            </Text>
          </View>

          <TouchableOpacity style={g.act} onPress={openGuard} activeOpacity={0.9}>
            <Text style={g.actText}>立即检测</Text>
          </TouchableOpacity>

          <TouchableOpacity style={g.close} onPress={dismissGuard} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Feather name="x" size={16} color="#64748b" />
          </TouchableOpacity>
        </View>
      )}

      {/* 搜索 */}
      <View style={styles.searchWrap}>
        <Feather name="search" size={16} color="#94a3b8" style={styles.searchIcon} />
        <TextInput
          placeholder="搜索资产…"
          placeholderTextColor="#94a3b8"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* 分段 */}
      <AssetsSegment active={activeTab} onChange={setActiveTab} />

      {/* 总览 */}
      <SummaryCard
        label={activeTab === "digital" ? "数字资产总价值" : "传统资产总价值"}
        valueText={showBalances ? formatCNY(total) : "••••••"}
        assetCount={list.length}
        updateTime={new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })}
        color={summaryColor}
      />

      {/* 骨架 / 列表 / 空态 */}
      {isLoading ? (
        <View style={{ paddingHorizontal: 16 }}>
          <Skeleton height={96} radius={20} style={{ marginBottom: 10 }} />
          <Skeleton height={96} radius={20} style={{ marginBottom: 10 }} />
          <Skeleton height={96} radius={20} style={{ marginBottom: 10 }} />
        </View>
      ) : filtered.length === 0 ? (
        <EmptyState mode={activeTab} onAdd={goAdd} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
          renderItem={({ item }) => (
            <AssetListItem asset={item} showBalances={showBalances} formatCurrency={formatCNY} />
          )}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          onEndReachedThreshold={0.15}
          onEndReached={loadMore}
          initialNumToRender={8}
          windowSize={7}
          removeClippedSubviews
          getItemLayout={(_, index) => ({ length: 96 + 10, offset: (96 + 10) * index, index })}
        />
      )}
    </SafeAreaView>
  );
}

/** ========== 样式 ========== */
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#eef2ff" },
  searchWrap: {
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 10,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
    justifyContent: "center",
  },
  searchIcon: { position: "absolute", left: 12 },
  searchInput: { paddingLeft: 26, color: "#0f172a", fontSize: 14 },
});

/** 守护卡片 */
const g = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: "#F0F9FF",
    borderColor: "#BFDBFE",
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  left: { flex: 1, paddingRight: 8 },
  title: { color: "#0f172a", fontSize: 16, fontWeight: "900" },
  sub: { marginTop: 6, color: "#334155", lineHeight: 18 },
  act: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: "#3B82F6",
    alignItems: "center",
    justifyContent: "center",
  },
  actText: { color: "#fff", fontWeight: "800" },
  close: { position: "absolute", right: 10, top: 10, width: 28, height: 28, borderRadius: 8, alignItems: "center", justifyContent: "center" },
});