// src/screens/AboutSupportScreen.tsx
import React from "react";
import { SafeAreaView, ScrollView, View, Text, StyleSheet, Linking, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function AboutSupportScreen() {
  return (
    <SafeAreaView style={sx.container}>
      <ScrollView contentContainerStyle={sx.content}>
        {/* 标题 */}
        <Text style={sx.title}>关于与支持</Text>
        <Text style={sx.sub}>感谢使用 AssetRadar，下面是常用信息与支持方式。</Text>

        {/* 基本信息 */}
        <View style={sx.card}>
          <Row icon="information-circle-outline" title="应用版本" value="v1.0.0" />
          <Divider />
          <Row
            icon="globe-outline"
            title="官方网站"
            value="assetradar.com"
            onPress={() => Linking.openURL("https://assetradar.com")}
          />
          <Divider />
          <Row
            icon="mail-open-outline"
            title="邮箱支持"
            value="support@assetradar.com"
            onPress={() => Linking.openURL("mailto:support@assetradar.com")}
          />
        </View>

        {/* FAQ 示例 */}
        <Text style={[sx.title, { marginTop: 20 }]}>常见问题</Text>
        <View style={sx.card}>
          <QA q="可以随时取消订阅吗？" a="可以。您可在账户设置中取消订阅，取消后仍可使用至当前计费周期结束。" />
          <Divider />
          <QA q="支持哪些支付方式？" a="支持微信支付、支付宝、银行卡等多种方式，确保安全便捷。" />
          <Divider />
          <QA q="是否提供试用？" a="新用户可享受 7 天免费试用基础版功能。" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ------------- 子组件 ------------- */
const Row = ({ icon, title, value, onPress }: { icon: string; title: string; value?: string; onPress?: () => void }) => (
  <TouchableOpacity activeOpacity={onPress ? 0.8 : 1} onPress={onPress} style={sx.row}>
    <Ionicons name={icon as any} size={20} color="#2563eb" />
    <Text style={sx.rowTitle}>{title}</Text>
    {!!value && <Text style={sx.rowValue}>{value}</Text>}
    {onPress && <Ionicons name="chevron-forward" size={16} color="#94A3B8" />}
  </TouchableOpacity>
);

const QA = ({ q, a }: { q: string; a: string }) => (
  <View style={{ paddingVertical: 10 }}>
    <Text style={sx.q}>{q}</Text>
    <Text style={sx.a}>{a}</Text>
  </View>
);

const Divider = () => <View style={sx.divider} />;

/* ------------- 样式 ------------- */
const sx = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F7FB" },
  content: { padding: 16, paddingBottom: 32 },
  title: { fontSize: 18, fontWeight: "800", color: "#0f172a" },
  sub: { marginTop: 6, color: "#64748b" },
  card: {
    marginTop: 12,
    backgroundColor: "#fff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    overflow: "hidden",
  },
  row: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 14, paddingVertical: 14 },
  rowTitle: { fontSize: 15, fontWeight: "700", color: "#0f172a", flex: 1 },
  rowValue: { color: "#2563eb", fontWeight: "600", marginRight: 6 },
  divider: { height: 1, backgroundColor: "#EEF2F7" },
  q: { fontWeight: "800", color: "#0f172a", marginBottom: 6 },
  a: { color: "#475569", lineHeight: 20 },
});