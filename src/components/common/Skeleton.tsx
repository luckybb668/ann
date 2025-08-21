import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";

type Props = { height?: number; radius?: number; style?: ViewStyle };

export default function Skeleton({ height = 16, radius = 8, style }: Props) {
  return <View style={[styles.base, { height, borderRadius: radius }, style]} />;
}

const styles = StyleSheet.create({
  base: { width: "100%", backgroundColor: "#E1E9EE" },
});