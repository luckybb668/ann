import React from "react";
import { View, StyleSheet } from "react-native";
import { CategoryCell } from "../atoms/CategoryCell";

export const CategoryGrid = ({
  data,
  selectedId,
  onSelect,
}: {
  data: { id: string; name: string; icon: string; bg: string; fg: string }[];
  selectedId?: string;
  onSelect: (id: string) => void;
}) => (
  <View style={s.grid}>
    {data.map((c) => (
      <CategoryCell
        key={c.id}
        name={c.name}
        icon={c.icon}
        bg={c.bg}
        fg={c.fg}
        selected={selectedId === c.id}
        onPress={() => onSelect(c.id)}
      />
    ))}
  </View>
);

const s = StyleSheet.create({ grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 } });