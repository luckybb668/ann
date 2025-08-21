import React from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { C } from "../styles";

export const SelectorRow = ({
  label,
  value,
  icon,
  onPress,
}: {
  label: string;
  value: string;
  icon: string;
  onPress: () => void;
}) => (
  <>
    <Text style={s.label}>{label}</Text>
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={s.row}>
      <Text style={s.value}>{value}</Text>
      <Feather name={icon as any} size={16} color={C.title} />
    </TouchableOpacity>
  </>
);

const s = StyleSheet.create({
  label: { fontSize: 13, color: C.text, fontWeight: "700", marginBottom: 8, marginTop: 6 },
  row: {
    height: 44,
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
  },
  value: { color: C.title, fontWeight: "700" },
});