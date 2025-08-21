import React, { useMemo, useState } from "react";
import { Modal, View, Text, TextInput, FlatList, StyleSheet } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { Btn } from "../atoms/Row";
import { C } from "../styles";
import { Tx, CAT_NAME } from "../types";

export const HistoryModal = ({
  visible, onClose, allTx, onUpdate, money, mask,
}: {
  visible: boolean; onClose: () => void; allTx: Tx[];
  onUpdate: (next: Tx[]) => void; money: (n: number) => string; mask: (s: string) => string;
}) => {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    if (!q.trim()) return allTx;
    const s = q.toLowerCase();
    return allTx.filter(
      (t) =>
        (CAT_NAME[t.categoryId] || t.categoryId).toLowerCase().includes(s) ||
        (t.note || "").toLowerCase().includes(s)
    );
  }, [q, allTx]);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={S.mask}>
        <View style={S.card}>
          <Text style={S.title}>完整记录</Text>
          <View style={S.search}>
            <Feather name="search" size={16} color="#94A3B8" style={{ position: "absolute", left: 12 }} />
            <TextInput placeholder="搜索记录…" placeholderTextColor="#94A3B8" value={q} onChangeText={setQ} style={S.input} />
          </View>
          <FlatList
            data={list}
            keyExtractor={(i) => i.id}
            ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
            style={{ marginTop: 8 }}
            renderItem={({ item }) => (
              <View style={S.row}>
                <View style={{ flex: 1 }}>
                  <Text style={S.t1}>{CAT_NAME[item.categoryId] || item.categoryId}</Text>
                  <Text style={S.t2}>{item.date}  {item.time}  ·  {item.note || "—"}</Text>
                </View>
                <Text style={[S.amt, { color: item.type === "income" ? "#10B981" : C.title }]}>
                  {item.type === "income" ? "+" : "-"}{mask(money(item.amount))}
                </Text>
              </View>
            )}
          />
          <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
            <Btn text="关闭" onPress={onClose} />
            <Btn text="清空" onPress={() => onUpdate([])} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const S = StyleSheet.create({
  mask: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", alignItems: "center", justifyContent: "center" },
  card: { width: "92%", maxHeight: "80%", backgroundColor: "#fff", borderRadius: 16, padding: 16, borderWidth: 1, borderColor: C.border },
  title: { fontSize: 16, fontWeight: "800", color: C.title },
  search: { marginTop: 10, backgroundColor: "#F8FAFF", borderRadius: 12, borderWidth: 1, borderColor: C.border, height: 40, justifyContent: "center" },
  input: { paddingLeft: 34, color: C.title, fontSize: 14 },
  row: { backgroundColor: "#fff", borderWidth: 1, borderColor: C.border, borderRadius: 16, padding: 12, flexDirection: "row", alignItems: "center" },
  t1: { fontWeight: "700", color: C.title },
  t2: { marginTop: 2, color: C.sub, fontSize: 12 },
  amt: { fontWeight: "800" },
});