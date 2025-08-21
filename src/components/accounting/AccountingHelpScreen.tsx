// src/components/accounting/AccountingHelpScreen.tsx
import React from "react";
import { SafeAreaView, ScrollView, View, Text, StyleSheet, Pressable } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { C } from "./styles";
import { IconButton } from "./atoms/IconButton";
import { useNavigation } from "@react-navigation/native";

const Row = ({
  icon,
  title,
  children,
  cta,
}: {
  icon: string;
  title: string;
  children: React.ReactNode;
  cta?: { text: string; onPress: () => void };
}) => (
  <View style={s.card}>
    <View style={s.cardHd}>
      <View style={s.iconBox}>
        <Ionicons name={icon as any} size={18} color={C.title} />
      </View>
      <Text style={s.h3}>{title}</Text>
    </View>
    <View style={{ marginTop: 8 }}>{children}</View>
    {cta ? (
      <Pressable onPress={cta.onPress} style={({ pressed }) => [s.ctaBtn, pressed && { opacity: 0.9 }]}>
        <Text style={s.ctaTxt}>{cta.text}</Text>
        <Ionicons name="chevron-forward" size={14} color={C.title} />
      </Pressable>
    ) : null}
  </View>
);

export default function AccountingHelpScreen() {
  const nav = useNavigation<any>();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={s.header}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View style={s.leading}>
            <Ionicons name="help-buoy-outline" size={20} color={C.title} />
          </View>
          <View>
            <Text style={s.h1}>页面帮助</Text>
            <Text style={s.h2}>快速上手 · 提升记账效率</Text>
          </View>
        </View>
        <IconButton onPress={() => nav.goBack()} style={s.trailing}>
          <Ionicons name="close" size={18} color={C.title} />
        </IconButton>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
        <Row
          icon="sparkles-outline"
          title="三步记一笔"
          cta={{ text: "去记一笔", onPress: () => nav.navigate("Records") }}
        >
          <Text style={s.p}>
            选择「支出/收入」→ 输入金额 → 选分类（可写备注/日期/时间）→ 保存。常用分类可在「分类管理」里设为常用。
          </Text>
        </Row>

        <Row
          icon="folder-open-outline"
          title="分类与预算"
          cta={{ text: "去分类管理", onPress: () => nav.navigate("CategoryManager") }}
        >
          <Text style={s.p}>
            可新增自定义分类、设为常用、设置月预算并获得超支提醒。支持隐藏不常用分类、合并相近分类。
          </Text>
        </Row>

        <Row
          icon="flash-outline"
          title="快捷模板"
          cta={{ text: "去模板管理", onPress: () => nav.navigate("TemplateManager", { tab: "quick" }) }}
        >
          <Text style={s.p}>
            为高频交易建立模板，一键记账或一键填入。可设置「每次询问金额」避免固定金额不准的问题。
          </Text>
        </Row>

        <Row
          icon="calendar-outline"
          title="循环模板"
          cta={{ text: "创建循环模板", onPress: () => nav.navigate("TemplateManager", { tab: "recurring" }) }}
        >
          <Text style={s.p}>
            支持每周/每月/工作日等循环规则，到点自动入账或提前提醒（需授予通知权限）。
          </Text>
        </Row>

        <Row
          icon="funnel-outline"
          title="智能规则"
          cta={{ text: "创建规则模板", onPress: () => nav.navigate("TemplateManager", { tab: "rule" }) }}
        >
          <Text style={s.p}>
            通过关键词、时间段、金额区间等条件，自动分类并预填信息。优先级高的规则会先匹配。
          </Text>
        </Row>

        <Row
          icon="stats-chart-outline"
          title="导出与报告"
          cta={{ text: "查看统计", onPress: () => nav.getParent()?.navigate?.("Reports") }}
        >
          <Text style={s.p}>
            提供日/周/月汇总、分类 Top、趋势线等报告。支持导出 CSV/PDF，注意在隐私模式下金额会被掩码。
          </Text>
        </Row>

        <Row icon="chatbubbles-outline" title="常见问题">
          <Text style={s.p}>
            金额隐私：可在「我的-设置」开启隐私模式。
            {"\n"}数据备份：支持本地备份，后续将接入云端同步。
            {"\n"}语言货币：支持中/英与多币种展示。
          </Text>
        </Row>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  leading: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: "#EEF2FF",
    alignItems: "center", justifyContent: "center",
  },
  trailing: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: "#EEF2FF",
    alignItems: "center", justifyContent: "center",
  },
  h1: { fontSize: 22, fontWeight: "800", color: C.title },
  h2: { fontSize: 12, color: C.sub, marginTop: 2 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(2,6,23,0.06)",
    padding: 14,
    marginBottom: 12,
  },
  cardHd: { flexDirection: "row", alignItems: "center", gap: 8 },
  iconBox: {
    width: 28, height: 28, borderRadius: 8, backgroundColor: "#EEF2FF",
    alignItems: "center", justifyContent: "center",
  },
  h3: { color: C.title, fontWeight: "800", fontSize: 16 },
  p: { color: C.text, lineHeight: 20 },
  ctaBtn: {
    marginTop: 10,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    backgroundColor: "#fff",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  ctaTxt: { color: C.title, fontWeight: "700" },
});