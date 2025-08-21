import React, { useEffect, useState } from "react";
import { Modal, View, Text, StyleSheet } from "react-native";
import { Btn, RowSwitch } from "../atoms/Row";
import { C } from "../styles";
import { Prefs } from "../types";

export const NotifModal = ({
  visible, onClose, value, onChange,
}: { visible: boolean; onClose: () => void; value: Prefs["notifications"]; onChange: (v: Prefs["notifications"]) => void; }) => {
  const [n, setN] = useState(value);
  useEffect(() => setN(value), [value]);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={S.mask}>
        <View style={S.card}>
          <Text style={S.title}>通知设置</Text>
          <RowSwitch icon="notifications-outline" title="推送通知" value={n.push} onValueChange={(v) => setN((p) => ({ ...p, push: v }))} />
          <RowSwitch icon="volume-high-outline" title="声音提醒" value={n.sound} onValueChange={(v) => setN((p) => ({ ...p, sound: v }))} />
          <RowSwitch icon="phone-portrait-outline" title="震动反馈" value={n.haptics} onValueChange={(v) => setN((p) => ({ ...p, haptics: v }))} />
          <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
            <Btn text="保存" fill color={C.brand} onPress={() => { onChange(n); onClose(); }} />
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
});