// src/components/profile/molecules/HeaderCard.tsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Platform, StatusBar } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import Feather from "react-native-vector-icons/Feather";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { C, R } from "../styles";

export const HeaderCard = ({
  showAmount,
  onToggleAmount,
  tab,
  onChangeTab,
  kpis,
}: {
  showAmount: boolean;
  onToggleAmount: () => void;
  tab: "overview" | "settings";
  onChangeTab: (t: "overview" | "settings") => void;
  kpis: { label: string; value: string }[];
}) => {
  const insets = useSafeAreaInsets();

  /**
   * ✅ 安卓只整体“挪位置”，不改内部 padding，避免变形
   * 计算策略：
   * - 先取 insets.top 或 StatusBar.currentHeight 二者中可用的一个
   * - 做一个轻量补偿 +4，避免贴边
   * - 再做上限裁剪，防止某些 ROM 报很大的安全区
   */
  const baseTop = insets.top || StatusBar.currentHeight || 0;
  const headerMarginTop =
    Platform.OS === "android" ? Math.min(Math.max(baseTop + 4, 0), 24) : 0;
  // 说明：最终范围大致 0 ~ 24，更接近 iOS 的视觉

  return (
    <LinearGradient
      colors={["#4F8EF7", "#566DF7", "#6B59F7"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      locations={[0, 0.6, 1]}
      style={[S.header, headerMarginTop ? { marginTop: headerMarginTop } : null]}
    >
      {/* 内部 padding 固定，不再叠加 extraTop，避免被“撑高” */}
      <View style={S.headerInner}>
        {/* 顶部行 */}
        <View style={S.topRow}>
          <View style={S.avatar}>
            <Ionicons name="person" size={26} color={C.white90} />
          </View>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text style={S.nick}>游客用户</Text>
              <View style={S.tier}>
                <Text style={S.tierQ}>?</Text>
                <Text style={S.tierText}>免费版</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={S.eye} onPress={onToggleAmount}>
            <Feather name={showAmount ? "eye" : "eye-off"} size={16} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* 数据行 */}
        <View style={S.kpis}>
          {kpis.map((k) => (
            <View key={k.label} style={{ alignItems: "center", flex: 1, paddingHorizontal: 4 }}>
              <Text style={S.kpiLabel}>{k.label}</Text>
              <Text style={S.kpiValue}>{k.value}</Text>
            </View>
          ))}
        </View>

        {/* Tab 切换 */}
        <View style={S.tabCapsule}>
          <TabBtn text="概览" active={tab === "overview"} onPress={() => onChangeTab("overview")} />
          <TabBtn text="设置" active={tab === "settings"} onPress={() => onChangeTab("settings")} />
        </View>
      </View>
    </LinearGradient>
  );
};

const TabBtn = ({
  text,
  active,
  onPress,
}: {
  text: string;
  active: boolean;
  onPress: () => void;
}) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={[S.tab, active && S.tabActive]}>
    <Text style={[S.tabText, active && S.tabTextActive]}>{text}</Text>
  </TouchableOpacity>
);

const S = StyleSheet.create({
  header: {
    margin: 12,
    borderRadius: R.header,
    overflow: "hidden",
  },
  headerInner: {
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  nick: { color: "#fff", fontSize: 18, fontWeight: "800", marginRight: 8 },
  tier: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignItems: "center",
  },
  tierQ: { color: "#fff", marginRight: 4, fontWeight: "700" },
  tierText: { color: "#fff", fontWeight: "700" },
  eye: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  kpis: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    marginBottom: 14,
  },
  kpiLabel: { color: C.white90, fontSize: 13, marginBottom: 4 },
  kpiValue: { color: "#fff", fontSize: 20, fontWeight: "700" },
  tabCapsule: {
    backgroundColor: "rgba(255,255,255,0.18)",
    padding: 6,
    borderRadius: 14,
    flexDirection: "row",
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: "center",
  },
  tabActive: { backgroundColor: "#fff" },
  tabText: { color: "#E5E7EB", fontWeight: "600" },
  tabTextActive: { color: C.brand },
});