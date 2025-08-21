import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { C } from "../styles";
import { Holding } from "../types";
import { HoldingsList } from "./HoldingsList";
import { fmtCNY, fmtCurrency } from "../utils/format";

export const AssetTab = ({
  mode,
  list,
  onAddPress,
  onRemove,
  sum,
}: {
  mode: "web3" | "web2";
  list: Holding[];
  onAddPress: () => void;
  onRemove: (id: string) => void;
  sum: (arr: Holding[]) => number;
}) => (
  <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
    <View style={s.sumCard}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text style={s.sumTitle}>{mode === "web3" ? "数字资产" : "传统资产"}</Text>
        <View style={{ flexDirection: "row", gap: 8 }}>
          <TouchableOpacity style={s.round}>
            <Feather name="eye" size={16} color={C.title} />
          </TouchableOpacity>
          <TouchableOpacity style={s.round}>
            <Feather name="refresh-ccw" size={16} color={C.title} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={s.box}>
        <Text style={{ color: "#64748b", fontWeight: "700" }}>投资组合总价值</Text>
        <Text style={s.big}>
          {mode === "web3" ? fmtCNY(sum(list)) : fmtCurrency(sum(list), "¥ 人民币")}
        </Text>
      </View>

      <View style={{ flexDirection: "row", gap: 10 }}>
        <View style={s.cell}>
          <Text style={s.small}>24小时变化</Text>
          <Text style={[s.big2, { color: "#059669" }]}>0.00%</Text>
        </View>
        <View style={s.cell}>
          <Text style={s.small}>资产数量</Text>
          <Text style={s.big2}>{list.length}</Text>
        </View>
      </View>

      <View style={{ marginTop: 14, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text style={{ fontSize: 16, fontWeight: "700", color: C.title }}>投资组合持仓</Text>
        <TouchableOpacity style={s.addBtn} onPress={onAddPress}>
          <Feather name="plus" size={16} color="#fff" />
          <Text style={{ color: "#fff", fontWeight: "700" }}>添加资产</Text>
        </TouchableOpacity>
      </View>

      <HoldingsList list={list} onRemove={onRemove} />
    </View>
  </View>
);

const s = StyleSheet.create({
  sumCard: { backgroundColor: "rgba(255,255,255,0.86)", borderRadius: 18, borderWidth: 1, borderColor: "rgba(59,130,246,0.2)", padding: 14 },
  sumTitle: { fontSize: 20, fontWeight: "900", color: C.title },
  round: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center", backgroundColor: "#f1f5f9" },
  box: { backgroundColor: "#fff", borderRadius: 14, padding: 16, borderWidth: 1, borderColor: "#E2E8F0", marginTop: 10 },
  big: { color: C.title, fontSize: 26, fontWeight: "900", marginTop: 6 },
  cell: { flex: 1, backgroundColor: "#fff", borderRadius: 14, padding: 16, borderWidth: 1, borderColor: "#E2E8F0", marginTop: 10 },
  small: { color: C.text, fontWeight: "700" },
  big2: { fontSize: 20, fontWeight: "900", color: C.title, marginTop: 6 },
  addBtn: { height: 44, paddingHorizontal: 16, borderRadius: 12, backgroundColor: C.brand, flexDirection: "row", alignItems: "center", gap: 8 },
});