import React from "react";
import { View, Text, SectionList, StyleSheet } from "react-native";
import { C } from "../styles";
import { Tx } from "../types";
import { CAT_NAME } from "../utils/categories";
import { fmtCNY } from "../utils/format";

export const HistorySectionList = ({
  sections,
}: {
  sections: { title: string; data: Tx[] }[];
}) => (
  <View style={{ paddingHorizontal: 16, marginTop: 8 }}>
    <SectionList
      sections={sections}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ paddingTop: 10, paddingBottom: 20 }}
      stickySectionHeadersEnabled
      renderSectionHeader={({ section: { title } }) => (
        <View style={s.section}>
          <Text style={s.sectionText}>{title}</Text>
        </View>
      )}
      renderItem={({ item }) => (
        <View style={s.txItem}>
          <View style={{ flex: 1 }}>
            <Text style={{ color: C.title, fontWeight: "800" }}>
              {CAT_NAME[item.categoryId] || item.categoryId}
            </Text>
            <Text style={{ color: C.sub, marginTop: 2 }}>
              {item.time} · {item.note || "—"}
            </Text>
          </View>
          <Text style={{ fontWeight: "900", color: item.type === "income" ? "#059669" : C.title }}>
            {item.type === "income" ? "+" : "-"}
            {fmtCNY(item.amount)}
          </Text>
        </View>
      )}
      ListEmptyComponent={
        <View style={{ alignItems: "center", marginTop: 16 }}>
          <Text>暂无历史记录</Text>
        </View>
      }
    />
  </View>
);

const s = StyleSheet.create({
  section: { backgroundColor: "transparent", paddingTop: 16, paddingBottom: 6 },
  sectionText: { color: C.text, fontWeight: "800" },
  txItem: {
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});