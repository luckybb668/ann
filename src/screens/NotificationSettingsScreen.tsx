import React, { useState } from "react";
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, Switch } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

export default function NotificationsScreen() {
  const nav = useNavigation<any>();
  const [push, setPush] = useState(true);
  const [sound, setSound] = useState(true);
  const [haptics, setHaptics] = useState(false);

  const anyOn = push || sound || haptics;

  return (
    <SafeAreaView style={sx.page}>
      <View style={sx.nav}>
        <TouchableOpacity onPress={() => nav.goBack()} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="chevron-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={sx.navTitle}>通知</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={sx.card}>
        <Row icon="notifications-outline" title="总开关" sub={anyOn ? "开" : "关"}
             right={<Switch value={anyOn} onValueChange={(v)=>{ setPush(v); setSound(v); setHaptics(v); }} />} />
        <Divider />
        <Row icon="megaphone-outline" title="推送提醒" right={<Switch value={push} onValueChange={setPush} />} />
        <Divider />
        <Row icon="volume-high-outline" title="提示音" right={<Switch value={sound} onValueChange={setSound} />} />
        <Divider />
        <Row icon="phone-portrait-outline" title="触感反馈" right={<Switch value={haptics} onValueChange={setHaptics} />} />
      </View>
    </SafeAreaView>
  );
}

function Row({
  icon, title, sub, right,
}: { icon: string; title: string; sub?: string; right?: React.ReactNode }) {
  return (
    <View style={sx.row}>
      <Ionicons name={icon as any} size={20} color="#2563eb" style={{ marginRight: 10 }} />
      <View style={{ flex: 1 }}>
        <Text style={sx.title}>{title}</Text>
        {!!sub && <Text style={sx.sub}>{sub}</Text>}
      </View>
      {right ?? <Ionicons name="chevron-forward" size={18} color="#94a3b8" />}
    </View>
  );
}

function Divider() {
  return <View style={sx.divider} />;
}

const sx = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#F6F7FB" },
  nav: {
    height: 48,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  navTitle: { fontSize: 16, fontWeight: "800", color: "#111827" },
  card: {
    margin: 12,
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    overflow: "hidden",
  },
  row: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
  },
  title: { fontSize: 15, fontWeight: "800", color: "#0f172a" },
  sub: { marginTop: 4, fontSize: 13, color: "#64748b", fontWeight: "600" },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginLeft: 16 + 20 + 10,
    opacity: 0.9,
  },
});