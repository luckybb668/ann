import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { C } from "../styles";

export const StatCards = ({
  income,
  expense,
  net,
  renderMoney,
}: {
  income: number;
  expense: number;
  net: number;
  renderMoney: (n: number) => string;
}) => (
  <View style={s.row}>
    <View style={s.card}>
      <Text style={s.k}>收入</Text>
      <Text style={[s.v, { color: "#059669" }]}>{renderMoney(income)}</Text>
    </View>
    <View style={s.card}>
      <Text style={s.k}>支出</Text>
      <Text style={[s.v, { color: "#dc2626" }]}>{renderMoney(expense)}</Text>
    </View>
    <View style={s.card}>
      <Text style={s.k}>净额</Text>
      <Text style={s.v}>{renderMoney(net)}</Text>
    </View>
  </View>
);

const s = StyleSheet.create({
  row: { flexDirection: "row", gap: 10 },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: C.border,
  },
  k: { color: C.sub, fontWeight: "700" },
  v: { fontWeight: "900", fontSize: 18, color: C.title, marginTop: 6 },
});