import React from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import Feather from "react-native-vector-icons/Feather";

export const CategoryCell = ({
  name,
  icon,
  bg,
  fg,
  selected,
  onPress,
}: {
  name: string;
  icon: string;
  bg: string;
  fg: string;
  selected: boolean;
  onPress: () => void;
}) => (
  <TouchableOpacity
    onPress={onPress}
    style={[s.cell, { borderColor: selected ? "#3B82F6" : "rgba(226,232,240,1)" }, selected && { shadowOpacity: 0.15, shadowRadius: 10, elevation: 2 }]}
    activeOpacity={0.9}
  >
    <View style={[s.iconWrap, { backgroundColor: bg }]}>
      <Feather name={icon as any} size={16} color={fg} />
    </View>
    <Text style={s.name} numberOfLines={1}>
      {name}
    </Text>
  </TouchableOpacity>
);

const s = StyleSheet.create({
  cell: { width: "48%", padding: 14, borderRadius: 14, borderWidth: 2, backgroundColor: "#fff" },
  iconWrap: { width: 36, height: 36, borderRadius: 999, alignItems: "center", justifyContent: "center", marginBottom: 8 },
  name: { textAlign: "left", color: "#0f172a", fontWeight: "700" },
});