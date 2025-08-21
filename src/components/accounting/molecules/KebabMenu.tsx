import React, { useState, useCallback } from "react";
import { Modal, Pressable, View, Text, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { C } from "../styles";

type Item = {
  key: string;
  label: string;
  icon?: React.ReactNode;
  onPress: () => void;
  danger?: boolean;
};

export default function KebabMenu({ items }: { items: Item[] }) {
  const [visible, setVisible] = useState(false);
  const close = useCallback(() => setVisible(false), []);

  const onItem = (fn: () => void) => {
    close();
    requestAnimationFrame(fn);
  };

  return (
    <>
      <Pressable onPress={() => setVisible(true)} style={sx.dotBtn}>
        <Ionicons name="ellipsis-horizontal" size={20} color="#334155" />
      </Pressable>

      <Modal visible={visible} transparent animationType="fade" onRequestClose={close}>
        <Pressable style={sx.mask} onPress={close}>
          <View />
        </Pressable>

        {/* 右上角下拉卡片 */}
        <View style={sx.popWrap}>
          <View style={sx.card}>
            {items.map((it, idx) => (
              <Pressable
                key={it.key}
                onPress={() => onItem(it.onPress)}
                android_ripple={{ color: "rgba(0,0,0,0.06)" }}
                style={[sx.row, idx !== items.length - 1 && sx.rowDivider]}
              >
                <View style={sx.rowLeft}>
                  {it.icon ? it.icon : null}
                  <Text style={[sx.rowText, it.danger && { color: "#dc2626" }]}>{it.label}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#94a3b8" />
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>
    </>
  );
}

const sx = StyleSheet.create({
  dotBtn: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: "#f1f5f9", alignItems: "center", justifyContent: "center",
  },
  mask: { position: "absolute", inset: 0 },
  popWrap: { position: "absolute", right: 12, top: 58 }, // 贴着 header 右上角
  card: {
    minWidth: 190,
    borderRadius: 14,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: C.border,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
    overflow: "hidden",
  },
  row: { paddingHorizontal: 12, height: 46, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  rowDivider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "#e5e7eb" },
  rowLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  rowText: { color: C.title, fontWeight: "700" },
});