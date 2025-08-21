import React from "react";
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet, Platform } from "react-native";

export const DateInputModal = ({
  visible,
  value,
  onChange,
  onClose,
}: {
  visible: boolean;
  value: string;
  onChange: (v: string) => void;
  onClose: () => void;
}) => (
  <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
    <View style={s.mask}>
      <View style={s.card}>
        <Text style={s.title}>输入日期（YYYY/MM/DD）</Text>
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder="2025/08/10"
          style={s.input}
          keyboardType={Platform.OS === "ios" ? "numbers-and-punctuation" : "default"}
        />
        <View style={s.row}>
          <TouchableOpacity style={s.ghost} onPress={onClose}>
            <Text style={s.ghostText}>关闭</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.primary} onPress={onClose}>
            <Text style={s.primaryText}>确定</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
);

const s = StyleSheet.create({
  mask: { flex: 1, backgroundColor: "rgba(0,0,0,0.45)", alignItems: "center", justifyContent: "center" },
  card: { width: "86%", backgroundColor: "#fff", borderRadius: 16, padding: 16 },
  title: { fontSize: 16, fontWeight: "800", color: "#0f172a", marginBottom: 8 },
  input: { height: 44, borderRadius: 10, paddingHorizontal: 12, backgroundColor: "#fff", borderWidth: 1, borderColor: "#E2E8F0" },
  row: { flexDirection: "row", justifyContent: "flex-end", gap: 10, marginTop: 12 },
  primary: { paddingHorizontal: 14, height: 40, borderRadius: 10, backgroundColor: "#3B82F6", alignItems: "center", justifyContent: "center" },
  primaryText: { color: "#fff", fontWeight: "800" },
  ghost: { paddingHorizontal: 14, height: 40, borderRadius: 10, backgroundColor: "#F1F5F9", alignItems: "center", justifyContent: "center" },
  ghostText: { color: "#334155", fontWeight: "700" },
});