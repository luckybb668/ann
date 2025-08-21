import React from "react";
import { View, StyleSheet } from "react-native";
import { GradientPill } from "../atoms/Pills";

export const OverviewPills = ({ digitalPct }: { digitalPct: number }) => (
  <View style={S.pillsRow}>
    <GradientPill tone="blue" value={"0"} caption={"资产类型"} />
    <GradientPill tone="purple" value={`${digitalPct}%`} caption={"数字资产占比"} />
  </View>
);

const S = StyleSheet.create({
  pillsRow: { flexDirection: "row", gap: 12, marginTop: 12 },
});