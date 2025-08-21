import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { TxType } from "../types";

export const TypeSwitch = ({ value, onChange }: { value: TxType; onChange: (v: TxType) => void }) => (
  <View style={s.wrap}>
    <TouchableOpacity
      style={[s.btn, value === "expense" && s.active]}
      onPress={() => onChange("expense")}
      activeOpacity={0.9}
    >
      <Feather name="minus" size={16} color={value === "expense" ? "#DC2626" : "#64748B"} />
      <Text style={[s.txt, value === "expense" && { color: "#DC2626", fontWeight: "700" }]}>支出</Text>
    </TouchableOpacity>
    <TouchableOpacity
      style={[s.btn, value === "income" && s.active]}
      onPress={() => onChange("income")}
      activeOpacity={0.9}
    >
      <Feather name="plus" size={16} color={value === "income" ? "#16A34A" : "#64748B"} />
      <Text style={[s.txt, value === "income" && { color: "#16A34A", fontWeight: "700" }]}>收入</Text>
    </TouchableOpacity>
  </View>
);

const s = StyleSheet.create({
  wrap: { flexDirection: "row", backgroundColor: "#F1F5F9", borderRadius: 12, padding: 4, marginBottom: 12 },
  btn: { flex: 1, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 6 },
  active: { backgroundColor: "#fff" },
  txt: { fontSize: 14, color: "#64748B", fontWeight: "600" },
});