import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = {
  label: string;
  valueText: string;
  assetCount: number;
  updateTime: string;
  color?: string; // 可传不同主题色
};

const SummaryCard: React.FC<Props> = ({
  label,
  valueText,
  assetCount,
  updateTime,
  color = "#6D5DF6",
}) => {
  return (
    <View style={[styles.card, { backgroundColor: color }]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{valueText}</Text>
      <View style={styles.foot}>
        <Text style={styles.footText}>{`${assetCount} 种资产 · 实时价格同步`}</Text>
        <Text style={styles.footText}>资产更新时间：{updateTime}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { marginHorizontal: 16, borderRadius: 20, padding: 16, marginBottom: 14 },
  label: { color: "rgba(255,255,255,0.85)", fontSize: 12 },
  value: { color: "#fff", fontSize: 26, fontWeight: "800", marginVertical: 4 },
  foot: { flexDirection: "row", justifyContent: "space-between" },
  footText: { color: "rgba(255,255,255,0.8)", fontSize: 12 },
});

export default SummaryCard;