import React from "react";
import { View, Text, StyleSheet } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { C } from "../styles";

export const GradientPill = ({
  tone, value, caption,
}: { tone: "blue" | "purple"; value: string; caption: string }) => {
  const colors = tone === "blue" ? ["#DCEBFF", "#EFF6FF"] : ["#F0E6FF", "#F8F1FF"];
  return (
    <View style={S.pillContainer}>
      <View style={S.pillOuter}>
        <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={S.pillInner}>
          <Text allowFontScaling={false} style={S.pillValue}>{value}</Text>
          <Text allowFontScaling={false} style={S.pillCap}>{caption}</Text>
        </LinearGradient>
      </View>
    </View>
  );
};

const S = StyleSheet.create({
  pillContainer: { flex: 1 },
  pillOuter: {
    borderRadius: 18, borderWidth: 1, borderColor: "#E6EAFF", padding: 4,
    backgroundColor: "#FFFFFF", overflow: "hidden",
  },
  pillInner: { height: 56, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  pillValue: { fontSize: 20, fontWeight: "800", color: C.title, lineHeight: 24 },
  pillCap: { marginTop: 2, color: C.sub, fontSize: 12, lineHeight: 16 },
});