import React from "react";
import { View, StyleSheet } from "react-native";
import { C } from "../styles";
import { METRICS } from "./metrics";

// 左侧缩进的分割线：与文字起始位置对齐
const DividerInset = () => <View style={sx.divider} />;

const sx = StyleSheet.create({
  divider: {
    height: 1,
    backgroundColor: C.divider,
    opacity: METRICS.dividerOpacity,
    marginLeft: METRICS.rowPadH + METRICS.iconSize + METRICS.gap,
  },
});

export default DividerInset;