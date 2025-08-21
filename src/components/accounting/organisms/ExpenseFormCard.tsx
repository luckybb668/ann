import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { C } from "../styles";
import { TxType } from "../types";
import { TypeSwitch } from "../molecules/TypeSwitch";
import { AmountInput } from "../molecules/AmountInput";
import { QuickAmountRow } from "../molecules/QuickAmountRow";
import { CategoryGrid } from "../molecules/CategoryGrid";
import { SelectorRow } from "../molecules/SelectorRow";

export const ExpenseFormCard = ({
  txType,
  setTxType,
  amount,
  setAmount,
  quickAmounts,
  categories,
  categoryId,
  setCategoryId,
  noteSlot,
  date,
  onPickDate,
  time,
  onPickTime,
  onSave,
}: {
  txType: TxType;
  setTxType: (v: TxType) => void;
  amount: string;
  setAmount: (v: string) => void;
  quickAmounts: string[];
  categories: { id: string; name: string; icon: string; bg: string; fg: string }[];
  categoryId?: string;
  setCategoryId: (id: string) => void;
  noteSlot: React.ReactNode;
  date: string;
  onPickDate: () => void;
  time: string;
  onPickTime: () => void;
  onSave: () => void;
}) => (
  <View style={s.card}>
    {/* 收/支切换（保持你现有组件） */}
    <TypeSwitch
      value={txType}
      onChange={(v) => {
        setTxType(v);
        setCategoryId("");
      }}
    />

    <Text style={s.label}>金额</Text>
    <AmountInput value={amount} onChange={setAmount} />

    <QuickAmountRow values={quickAmounts} onPick={setAmount} />

    <Text style={[s.label, { marginTop: 14 }]}>分类</Text>
    <CategoryGrid data={categories} selectedId={categoryId} onSelect={setCategoryId} />

    <Text style={[s.label, { marginTop: 8 }]}>备注（可选）</Text>
    {noteSlot}

    <SelectorRow label="日期" value={date} icon="calendar" onPress={onPickDate} />
    <SelectorRow label="时间" value={time} icon="clock" onPress={onPickTime} />

    <TouchableOpacity
      style={[s.saveBtn, { backgroundColor: "#6D5DF6" }]}
      onPress={onSave}
      activeOpacity={0.9}
    >
      <Feather name="check" size={16} color="#fff" />
      <Text style={s.saveText}>保存</Text>
    </TouchableOpacity>
  </View>
);

const s = StyleSheet.create({
  // 更贴近资产页：淡白底 + 更清晰的淡蓝描边
  card: {
    marginHorizontal: 16,
    marginBottom: 14,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E8EDFF",
  },
  label: { fontSize: 13, color: C.text, fontWeight: "700", marginBottom: 8, marginTop: 6 },

  // 主按钮与资产页统一主色
  saveBtn: {
    marginTop: 16,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  saveText: { color: "#fff", fontSize: 16, fontWeight: "800" },
});