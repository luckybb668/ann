import React, { useEffect, useState } from "react";
import { Modal, View, Text, StyleSheet } from "react-native";
import { Btn } from "../atoms/Row";
import { C } from "../styles";
import { Prefs } from "../types";

const Segment = ({ items, value, onChange }: { items: { label: string; value: string }[]; value: string; onChange: (v: string) => void; }) => (
  <View style={S.segment}>
    {items.map((it) => {
      const active = it.value === value;
      return (
        <View key={it.value} style={[S.segBtn, active && S.segBtnActive]}>
          <Text style={[S.segText, active && S.segTextActive]} onPress={() => onChange(it.value)}>{it.label}</Text>
        </View>
      );
    })}
  </View>
);

export const LangCurrencyModal = ({
  visible, onClose, value, onChange,
}: { visible: boolean; onClose: () => void; value: Prefs; onChange: (next: Partial<Prefs>) => void; }) => {
  const [lang, setLang] = useState<Prefs["language"]>(value.language);
  const [cur, setCur] = useState<Prefs["currency"]>(value.currency);
  useEffect(() => { setLang(value.language); setCur(value.currency); }, [value]);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={S.mask}>
        <View style={S.card}>
          <Text style={S.title}>语言与货币</Text>
          <View style={{ marginTop: 10 }}>
            <Text style={S.label}>语言</Text>
            <Segment items={[{ label: "中文", value: "zh-CN" }, { label: "English", value: "en-US" }]} value={lang} onChange={(v) => setLang(v as any)} />
          </View>
          <View style={{ marginTop: 10 }}>
            <Text style={S.label}>货币</Text>
            <Segment items={[{ label: "CNY", value: "CNY" }, { label: "USD", value: "USD" }, { label: "EUR", value: "EUR" }]} value={cur} onChange={(v) => setCur(v as any)} />
          </View>
          <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
            <Btn text="保存" fill color={C.brand} onPress={() => { onChange({ language: lang, currency: cur }); onClose(); }} />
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
  label: { marginTop: 6, color: C.sub, marginBottom: 6 },

  segment: { backgroundColor: "#F2F6FF", borderRadius: 10, borderWidth: 1, borderColor: "#E5ECFF", padding: 4, flexDirection: "row" },
  segBtn: { flex: 1, paddingVertical: 8, borderRadius: 8, alignItems: "center" },
  segBtnActive: { backgroundColor: "#fff" },
  segText: { color: C.text, fontWeight: "600" },
  segTextActive: { color: C.brand, fontWeight: "800" },
});