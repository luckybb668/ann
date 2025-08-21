import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { C, R } from "../styles";
import { OverviewPills } from "../molecules/OverviewPills";
import { MetricRow } from "../molecules/MetricRow";

export const OverviewCard = ({
  digitalPct, monthChange, pnl, score, maskedMoney,
}: { digitalPct: number; monthChange: number; pnl: number; score: number; maskedMoney: (n: number) => string }) => (
  <View style={S.card}>
    <View style={S.titleRow}>
      <View style={S.dot}><Text style={S.dotQ}>?</Text></View>
      <Text style={S.cardTitle}>资产概览</Text>
    </View>

    <OverviewPills digitalPct={digitalPct} />

    <MetricRow
      icon="pulse-outline"
      title="月度收益"
      value={`${monthChange >= 0 ? "+" : ""}${(monthChange || 0).toFixed(1)}%`}
      valueColor={monthChange >= 0 ? C.success : C.danger}
    />
    <MetricRow icon="time-outline" title="总收益" value={maskedMoney(pnl)} />
    <MetricRow icon="shield-checkmark-outline" title="投资组合评分" value={`${score}/100`} />
  </View>
);

const S = StyleSheet.create({
  card: { backgroundColor: "#fff", marginTop: 12, marginHorizontal: 12, borderRadius: R.card, padding: 14, borderWidth: 1, borderColor: C.border },
  titleRow: { flexDirection: "row", alignItems: "center" },
  dot: { width: 18, height: 18, borderRadius: 9, backgroundColor: "#EEF2FF", alignItems: "center", justifyContent: "center", marginRight: 8 },
  dotQ: { fontSize: 12, color: C.brand, fontWeight: "700" },
  cardTitle: { fontSize: 16, fontWeight: "800", color: C.title },
});