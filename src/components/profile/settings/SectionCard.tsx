import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import { C } from "../styles";
import { METRICS } from "./metrics";

type Props = { children: React.ReactNode; style?: ViewStyle };

const SectionCard: React.FC<Props> = ({ children, style }) => {
  return <View style={[sx.card, style]}>{children}</View>;
};

const sx = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: METRICS.cardRadius,
    marginHorizontal: 12,
    borderWidth: 1,
    borderColor: C.border,
    overflow: "hidden",
  },
});

export default SectionCard;