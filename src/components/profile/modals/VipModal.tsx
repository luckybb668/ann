import React from "react";
import { Modal, View, Text, StyleSheet } from "react-native";
import { Btn } from "../atoms/Row";
import { C } from "../styles";

export const VipModal = ({ visible, onClose }: { visible: boolean; onClose: () => void }) => (
  <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
    <View style={S.mask}>
      <View style={S.card}>
        <Text style={S.title}>会员中心</Text>
        <Text style={S.hint}>升级后解锁更多功能（更高 API 限额、更多资产模板等）。</Text>
        <View style={{ flexDirection: "row", gap: 10, marginTop: 10 }}>
          <Btn text="去升级" fill color="#7C3AED" onPress={onClose} />
          <Btn text="关闭" onPress={onClose} />
        </View>
      </View>
    </View>
  </Modal>
);

const S = StyleSheet.create({
  mask: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)", alignItems: "center", justifyContent: "center" },
  card: { width: "86%", backgroundColor: "#fff", borderRadius: 16, padding: 16, borderWidth: 1, borderColor: C.border },
  title: { fontSize: 16, fontWeight: "800", color: C.title },
  hint: { marginTop: 6, color: C.sub },
});