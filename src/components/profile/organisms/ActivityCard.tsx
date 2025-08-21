import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import Feather from "react-native-vector-icons/Feather";
import { C, R } from "../styles";
import { Tx, CAT_NAME } from "../types";

export const ActivityCard = ({
  tx, onPressAll, maskMoney, currencyFmt,
}: {
  tx: Tx[]; onPressAll: () => void; maskMoney: (s: string) => string; currencyFmt: (n: number) => string;
}) => {
  const first = tx[0];
  return (
    <View style={S.card}>
      <View style={[S.row, { alignItems: "center" }]}>
        <View style={S.dot}><Text style={S.dotQ}>?</Text></View>
        <Text style={S.cardTitle}>最近活动</Text>
        <View style={{ flex: 1 }} />
        {first ? <Text style={S.dateText}>{first.date}</Text> : null}
      </View>

      {first ? (
        <View style={S.item}>
          <View style={{ flex: 1 }}>
            <Text style={S.itemTitle}>{CAT_NAME[first.categoryId] || first.categoryId}</Text>
            <Text style={S.itemSub}>{first.time}  ·  {first.note || "—"}</Text>
          </View>
          <Text style={[S.itemAmt, { color: first.type === "income" ? C.success : C.title }]}>
            {first.type === "income" ? "+" : "-"}{maskMoney(currencyFmt(first.amount))}
          </Text>
        </View>
      ) : (
        <View style={S.empty}>
          <Feather name="activity" size={22} color="#94A3B8" />
          <Text style={S.emptyTitle}>暂无最近活动</Text>
          <Text style={S.emptySub}>您的交易和操作记录将出现在这里</Text>
        </View>
      )}

      <TouchableOpacity style={S.cta} onPress={onPressAll} activeOpacity={0.9}>
        <View style={S.ctaLeft}>
          <Ionicons name="folder-open-outline" size={16} color={C.brand} />
          <Text style={S.ctaText}>查看完整记录</Text>
        </View>
        <Ionicons name="chevron-forward" size={16} color={C.brand} />
      </TouchableOpacity>
    </View>
  );
};

const S = StyleSheet.create({
  card: { backgroundColor: "#fff", marginTop: 12, marginHorizontal: 12, borderRadius: R.card, padding: 14, borderWidth: 1, borderColor: C.border },
  row: { flexDirection: "row" },
  dot: { width: 18, height: 18, borderRadius: 9, backgroundColor: "#EEF2FF", alignItems: "center", justifyContent: "center", marginRight: 8 },
  dotQ: { fontSize: 12, color: C.brand, fontWeight: "700" },
  cardTitle: { fontSize: 16, fontWeight: "800", color: C.title },
  dateText: { color: C.sub, fontSize: 12 },

  item: { marginTop: 10, borderRadius: 16, borderWidth: 1, borderColor: C.border, padding: 12, flexDirection: "row", alignItems: "center" },
  itemTitle: { fontWeight: "700", color: C.title },
  itemSub: { marginTop: 2, color: C.sub, fontSize: 12 },
  itemAmt: { fontWeight: "800" },

  empty: { marginTop: 10, borderRadius: 16, borderWidth: 1, borderColor: C.border, alignItems: "center", padding: 24, gap: 6 },
  emptyTitle: { color: C.title, fontWeight: "800" },
  emptySub: { color: C.sub },

  cta: { marginTop: 12, borderRadius: 12, height: 44, borderWidth: 1, borderColor: "#DDE7FF", backgroundColor: "#F7FAFF", flexDirection: "row", alignItems: "center", paddingHorizontal: 12, justifyContent: "space-between" },
  ctaLeft: { flexDirection: "row", alignItems: "center", gap: 8 },
  ctaText: { color: C.brand, fontWeight: "700" },
});