import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Feather from "react-native-vector-icons/Feather";

type Props = { mode: "digital" | "traditional"; onAdd: () => void };

const EmptyState: React.FC<Props> = ({ mode, onAdd }) => {
  const isDigital = mode === "digital";
  return (
    <View style={styles.card}>
      <View style={styles.iconWrap}>
        <Feather name={isDigital ? "database" : "file-text"} size={40} color="#cbd5e1" />
      </View>
      <Text style={styles.title}>{isDigital ? "还没有数字资产" : "还没有传统资产"}</Text>
      <Text style={styles.desc}>
        {isDigital ? "添加你的第一笔加密货币投资" : "添加你的股票、现金或其他投资"}
      </Text>
      <TouchableOpacity
        style={[styles.addBtn, isDigital ? styles.addBtnPurple : styles.addBtnBlue]}
        onPress={onAdd}
        activeOpacity={0.9}
      >
        <Feather name="plus" size={16} color="#fff" />
        <Text style={styles.addText}>{isDigital ? "添加数字资产" : "添加传统资产"}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16, marginTop: 8, backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 20, paddingHorizontal: 16, paddingVertical: 28,
    borderWidth: 1, borderColor: "rgba(255,255,255,0.6)", alignItems: "center",
  },
  iconWrap: {
    width: 64, height: 64, borderRadius: 32, backgroundColor: "#f1f5f9",
    alignItems: "center", justifyContent: "center", marginBottom: 10,
  },
  title: { fontSize: 16, color: "#0f172a", fontWeight: "700", marginBottom: 4 },
  desc: { fontSize: 13, color: "#475569", marginBottom: 16 },
  addBtn: {
    height: 44, paddingHorizontal: 16, borderRadius: 12,
    flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8,
  },
  addBtnPurple: { backgroundColor: "#7c3aed" },
  addBtnBlue: { backgroundColor: "#2563eb" },
  addText: { color: "#fff", fontSize: 15, fontWeight: "700" },
});

export default EmptyState;