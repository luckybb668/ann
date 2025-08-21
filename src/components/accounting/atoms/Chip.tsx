import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { C } from "../styles";

export const Chip = ({ label, onPress }: { label: string; onPress: () => void }) => (
  <TouchableOpacity onPress={onPress} style={s.chip}>
    <Text style={s.chipText}>{label}</Text>
  </TouchableOpacity>
);

const s = StyleSheet.create({
  chip: {
    paddingHorizontal: 12,
    height: 36,
    backgroundColor: "#F1F5F9",
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  chipText: { color: C.text, fontSize: 13, fontWeight: "600" },
});