import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { C } from "../styles";
import { METRICS } from "./metrics";

type Props = { text: string };

const GroupTitle: React.FC<Props> = ({ text }) => (
  <View style={sx.wrap}>
    <Text style={sx.text}>{text}</Text>
  </View>
);

const sx = StyleSheet.create({
  wrap: { marginTop: 10, marginBottom: 6, marginLeft: 16 },
  text: { color: C.sub, fontWeight: "700", fontSize: 12 },
});

export default GroupTitle;