import React, { useEffect, useState } from "react";
import { Modal, View, Text, Switch, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { Btn } from "../atoms/Row";
import { C } from "../styles";

export const PrivacyModal = ({
  visible, onClose, value, onChange,
}: { visible: boolean; onClose: () => void; value: boolean; onChange: (v: boolean) => void; }) => {
  const [v, setV] = useState(value);
  useEffect(() => setV(value), [value]);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={S.mask}>
        <View style={S.card}>
          <Text style={S.title}>隐私模式</Text>
          <Text style={S.hint}>开启后，应用内将隐藏所有金额显示。</Text>
          <View style={[S.row]}>
            <Ionicons name="eye-off-outline" size={18} color={C.brand} />
            <Text style={S.rowText}>隐藏金额</Text>
            <View style={{ flex: 1 }} />
            <Switch value={v} onValueChange={setV} />
          </View>
          <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
            <Btn text="保存" fill color={C.brand} onPress={() => { onChange(v); onClose(); }} />
            <Btn text="取消" onPress={onClose} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const S = StyleSheet.create({
  mask: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", alignItems: "center", justifyContent: "center" },
  card: { width: "86%", backgroundColor: "#fff", borderRadius: 16, padding: 16, borderWidth: 1, borderColor: C.border },
  title: { fontSize: 16, fontWeight: "800", color: C.title },
  hint: { marginTop: 6, color: C.sub },
  row: { marginTop: 12, flexDirection: "row", alignItems: "center" },
  rowText: { marginLeft: 8, color: C.title, fontWeight: "700" },
});