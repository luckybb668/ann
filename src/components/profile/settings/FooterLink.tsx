import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { C } from "../styles";
import { METRICS } from "./metrics";

type Props = { text: string; onPress?: () => void };

const FooterLink: React.FC<Props> = ({ text, onPress }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
    <View style={sx.wrap}>
      <Text style={sx.text}>{text}</Text>
      <Ionicons name="chevron-forward" size={14} color={C.sub} />
    </View>
  </TouchableOpacity>
);

const sx = StyleSheet.create({
  wrap: {
    paddingHorizontal: METRICS.rowPadH,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  text: { color: C.brand, fontSize: 13, fontWeight: "700" },
});

export default FooterLink;