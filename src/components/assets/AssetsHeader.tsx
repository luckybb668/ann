import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

type Props = {
  title?: string;
  subtitle?: string;
  onTogglePrivacy?: () => void;
  onRefresh?: () => void;
  onAdd?: () => void;
};

const C = {
  title: "#0F172A",
  sub: "#64748B",
  border: "#E6EAF5",
  chipBg: "#F2F6FF",
  chipIcon: "#334155",
};

export default function AssetsHeader({
  title = "我的资产",
  subtitle = "智能资产管理平台",
  onTogglePrivacy,
  onRefresh,
  onAdd,
}: Props) {
  return (
    <View style={s.wrap}>
      {/* 左侧：标题区 */}
      <View style={s.left}>
        {/* 你也可以换成头像/品牌Logo */}
        <View style={s.logo}>
          <Ionicons name="wallet-outline" size={16} color="#fff" />
        </View>
        <View>
          <Text style={s.h1}>{title}</Text>
          <Text style={s.h2}>{subtitle}</Text>
        </View>
      </View>

      {/* 右侧：功能按钮 */}
      <View style={s.actions}>
        <IconChip onPress={onTogglePrivacy} icon="eye-outline" />
        <IconChip onPress={onRefresh} icon="refresh-outline" />
        <IconChip onPress={onAdd} icon="add" primary />
      </View>
    </View>
  );
}

function IconChip({
  icon,
  onPress,
  primary,
}: {
  icon: string;
  onPress?: () => void;
  primary?: boolean;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[s.chip, primary && s.chipPrimary]}
    >
      <Ionicons
        name={icon as any}
        size={18}
        color={primary ? "#fff" : C.chipIcon}
      />
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  wrap: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  left: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  logo: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#6B7BFF",
    alignItems: "center",
    justifyContent: "center",
  },
  h1: { fontSize: 20, fontWeight: "900", color: C.title },
  h2: { marginTop: 2, fontSize: 12, color: C.sub },
  actions: { flexDirection: "row", gap: 8 },
  chip: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: C.chipBg,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
  },
  chipPrimary: { backgroundColor: "#6B7BFF", borderColor: "#6B7BFF" },
});