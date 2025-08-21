import React from "react";
import { View, TextInput, Text, StyleSheet } from "react-native";
import { C } from "../styles";

export const AmountInput = ({
  value,
  onChange,
  currencySign = "¥",
}: {
  value: string;
  onChange: (v: string) => void;
  currencySign?: string;
}) => (
  <View style={s.box}>
    <TextInput
      value={value}
      onChangeText={onChange}
      placeholder="0.00"
      placeholderTextColor="#94a3b8"
      keyboardType="decimal-pad"
      style={s.input}
    />
    <Text style={s.sign}>{currencySign}</Text>
  </View>
);

const s = StyleSheet.create({
  box: {
    height: 64,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    justifyContent: "center",
  },
  input: { fontSize: 28, fontWeight: "800", color: C.title },
  sign: { position: "absolute", right: 12, top: 18, fontSize: 18, color: C.sub },
});