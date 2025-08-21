import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { C } from "../styles";

export const MetricRow = ({ icon, title, value, valueColor }: { icon: string; title: string; value: string; valueColor?: string }) => (
  <View style={S.metricRow}>
    <View style={S.metricIcon}><Ionicons name={icon as any} size={16} color="#2563EB" /></View>
    <Text style={S.metricTitle}>{title}</Text>
    <View style={{ flex: 1 }} />
    <Text style={[S.metricValue, valueColor ? { color: valueColor } : null]}>{value}</Text>
  </View>
);

const S = StyleSheet.create({
  metricRow: { marginTop: 10, flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderWidth: 1, borderColor: C.border, borderRadius: 14, paddingHorizontal: 10, height: 48 },
  metricIcon: { width: 28, height: 28, borderRadius: 8, backgroundColor: "#EEF4FF", alignItems: "center", justifyContent: "center" },
  metricTitle: { marginLeft: 8, color: C.text, fontWeight: "700" },
  metricValue: { color: C.title, fontWeight: "800" },
});