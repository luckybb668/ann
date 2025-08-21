import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { Holding } from "../types";
import { HoldingCard } from "./HoldingCard";
import { C } from "../styles";

export const HoldingsList = ({
  list,
  onRemove,
}: {
  list: Holding[];
  onRemove: (id: string) => void;
}) =>
  list.length === 0 ? (
    <View style={s.empty}>
      <View style={s.logo}>
        <Feather name="link" size={24} color="#94a3b8" />
      </View>
      <Text style={{ fontWeight: "800", color: C.title, marginTop: 6, marginBottom: 4 }}>开始构建您的投资组</Text>
      <Text style={{ color: C.sub }}>添加您的第一个资产</Text>
    </View>
  ) : (
    <View style={{ marginTop: 12 }}>
      {list.map((h) => (
        <HoldingCard key={h.id} h={h} onRemove={() => onRemove(h.id)} />
      ))}
    </View>
  );

const s = StyleSheet.create({
  empty: { marginTop: 16, backgroundColor: "#fff", borderRadius: 20, padding: 20, borderWidth: 1, borderColor: "#E2E8F0", alignItems: "center" },
  logo: { width: 64, height: 64, borderRadius: 32, backgroundColor: "#F1F5F9", alignItems: "center", justifyContent: "center" },
});