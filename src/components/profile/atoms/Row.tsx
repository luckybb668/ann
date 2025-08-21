import React from "react";
import { View, Text, TouchableOpacity, Switch, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { C } from "../styles";

export const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <View style={{ marginTop: 12 }}>
    <Text style={{ marginLeft: 16, marginBottom: 8, color: C.text, fontWeight: "700" }}>{title}</Text>
    <View style={{ backgroundColor: "#fff", borderTopWidth: 1, borderBottomWidth: 1, borderColor: C.border }}>{children}</View>
  </View>
);

export const Cell = ({
  icon, title, sub, onPress, danger,
}: { icon: string; title: string; sub?: string; onPress?: () => void; danger?: boolean }) => {
  const Content = (
    <View style={S.cell}>
      <Ionicons name={icon as any} size={18} color={danger ? C.danger : C.brand} />
      <Text style={[S.cellTitle, danger && { color: C.danger }]}>{title}</Text>
      {!!sub && <Text style={S.cellSub}>{sub}</Text>}
      {onPress ? <Ionicons name="chevron-forward" size={16} color="#94A3B8" /> : null}
    </View>
  );
  return onPress ? (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>{Content}</TouchableOpacity>
  ) : (
    <View>{Content}</View>
  );
};

export const RowSwitch = ({
  icon, title, value, onValueChange,
}: { icon: string; title: string; value: boolean; onValueChange: (v: boolean) => void }) => (
  <View style={S.cell}>
    <Ionicons name={icon as any} size={18} color={C.brand} />
    <Text style={S.cellTitle}>{title}</Text>
    <View style={{ flex: 1 }} />
    <Switch value={value} onValueChange={onValueChange} />
  </View>
);

export const Btn = ({
  text, onPress, fill, color,
}: { text: string; onPress: () => void; fill?: boolean; color?: string }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.9}
    style={[
      { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderColor: color || C.border, backgroundColor: fill ? (color || "#fff") : "#fff" },
    ]}
  >
    <Text style={{ color: fill ? "#fff" : (color || C.title), fontWeight: "600" }}>{text}</Text>
  </TouchableOpacity>
);

const S = StyleSheet.create({
  cell: { paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: C.divider, flexDirection: "row", alignItems: "center", backgroundColor: "#fff" },
  cellTitle: { marginLeft: 8, color: C.title, fontWeight: "700" },
  cellSub: { marginLeft: "auto", color: C.sub, marginRight: 8 },
});