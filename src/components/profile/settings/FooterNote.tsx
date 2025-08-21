import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { C } from "../styles";
import { METRICS } from "./metrics";

type Props = { text: string };

const FooterNote: React.FC<Props> = ({ text }) => (
  <View style={sx.wrap}>
    <Text style={sx.text}>{text}</Text>
  </View>
);

const sx = StyleSheet.create({
  wrap: {
    paddingHorizontal: METRICS.rowPadH,
    paddingVertical: 10,
  },
  text: { color: C.sub, fontSize: 12, lineHeight: 18 },
});

export default FooterNote;