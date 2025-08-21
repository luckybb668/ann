import React from "react";
import { TouchableOpacity, StyleSheet } from "react-native";

export const IconButton = ({ children, onPress }: { children: React.ReactNode; onPress: () => void }) => (
  <TouchableOpacity style={s.btn} onPress={onPress}>
    {children}
  </TouchableOpacity>
);

const s = StyleSheet.create({
  btn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#f1f5f9",
    alignItems: "center",
    justifyContent: "center",
  },
});