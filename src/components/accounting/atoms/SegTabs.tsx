import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { C } from "../styles";
import { TabKey } from "../types";

export const SegTabs = ({
  value,
  onChange,
}: {
  value: TabKey;
  onChange: (v: TabKey) => void;
}) => {
  const tabs = [
    { key: "expense", label: "收支记录", icon: "file-text" },
    { key: "web3", label: "数字资产", icon: "credit-card" },
    { key: "web2", label: "传统资产", icon: "briefcase" },
  ] as const;

  return (
    <View style={s.wrap}>
      {tabs.map((t) => {
        const active = value === t.key;
        return (
          <TouchableOpacity
            key={t.key}
            onPress={() => onChange(t.key as TabKey)}
            style={[s.btn, active && s.active]}
            activeOpacity={0.9}
          >
            <Feather
              name={t.icon as any}
              size={16}
              color={active ? "#6D5DF6" : "#475569"}
            />
            <Text style={[s.txt, active && s.txtActive]}>{t.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const s = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginTop: 8,
    padding: 6,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.90)",
    borderWidth: 1,
    borderColor: "#E8EDFF",
  },
  btn: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
  },
  active: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  txt: { fontSize: 14, color: "#475569", fontWeight: "700" },
  txtActive: { color: "#6D5DF6", fontWeight: "800" },
});