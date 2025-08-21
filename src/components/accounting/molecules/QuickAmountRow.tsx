import React from "react";
import { View, StyleSheet } from "react-native";
import { Chip } from "../atoms/Chip";

export const QuickAmountRow = ({ values, onPick }: { values: string[]; onPick: (v: string) => void }) => (
  <View style={s.row}>
    {values.map((q) => (
      <Chip key={q} label={`¥${q}`} onPress={() => onPick(q)} />
    ))}
  </View>
);

const s = StyleSheet.create({ row: { flexDirection: "row", gap: 8, marginTop: 10 } });