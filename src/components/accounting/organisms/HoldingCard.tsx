import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { C } from "../styles";
import { Holding } from "../types";
import { fmtCNY, fmtCurrency } from "../utils/format";

export const HoldingCard = ({ h, onRemove }: { h: Holding; onRemove: () => void }) => (
  <View style={s.item}>
    <View style={s.left}>
      <View style={[s.avatar, h.kind === "web3" ? { backgroundColor: "#6366f1" } : { backgroundColor: "#0ea5e9" }]}>
        <Text style={{ color: "#fff", fontWeight: "900" }}>{(h.symbol || h.name).slice(0, 2).toUpperCase()}</Text>
      </View>
      <View>
        <Text style={{ fontWeight: "900", color: C.title }}>{h.name}</Text>
        {h.kind === "web3" ? (
          <Text style={{ color: C.sub, marginTop: 2 }}>
            {h.qty} {h.symbol} @ {fmtCNY(h.unitPrice || 0)}
          </Text>
        ) : (
          <Text style={{ color: C.sub, marginTop: 2 }}>
            {h.template === "cash" || h.template === "savings"
              ? `${h.currency} 余额`
              : `${h.qty} ${(h.symbol || "").toUpperCase()}  @ ${fmtCurrency(h.unitPrice || 0, h.currency)}`}
          </Text>
        )}
      </View>
    </View>
    <View style={{ alignItems: "flex-end" }}>
      <Text style={{ fontWeight: "900", color: C.title }}>
        {h.kind === "web3" ? fmtCNY(h.totalValue) : fmtCurrency(h.totalValue, h.currency)}
      </Text>
      {"chainContract" in h && h.chainContract ? (
        <Text style={{ color: "#94a3b8", marginTop: 2 }}>
          {h.chainContract.slice(0, 6)}…{h.chainContract.slice(-4)}
        </Text>
      ) : (
        h.kind === "web2" && <Text style={{ color: "#10b981", marginTop: 2 }}>{h.template === "custom" ? "自定义" : h.template.toUpperCase()}</Text>
      )}
    </View>
    <TouchableOpacity style={s.del} onPress={onRemove}>
      <Feather name="x" size={16} color="#334155" />
    </TouchableOpacity>
  </View>
);

const s = StyleSheet.create({
  item: {
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.6)",
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  left: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  avatar: { width: 48, height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  del: { width: 32, height: 32, borderRadius: 8, alignItems: "center", justifyContent: "center", backgroundColor: "#F1F5F9", marginLeft: 8 },
});