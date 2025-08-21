import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Feather from "react-native-vector-icons/Feather";

type Props = {
  active: "digital" | "traditional";
  onChange: (v: "digital" | "traditional") => void;
};

const AssetsSegment: React.FC<Props> = ({ active, onChange }) => {
  return (
    <View style={styles.segmentWrap}>
      <TouchableOpacity
        style={[styles.segmentBtn, active === "digital" && styles.segmentActive]}
        onPress={() => onChange("digital")}
        activeOpacity={0.9}
      >
        <Feather name="credit-card" size={14} color={active === "digital" ? "#7c3aed" : "#475569"} />
        <Text style={[styles.segmentText, active === "digital" && styles.segmentTextActive]}>
          数字资产
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.segmentBtn, active === "traditional" && styles.segmentActive]}
        onPress={() => onChange("traditional")}
        activeOpacity={0.9}
      >
        <Feather name="briefcase" size={14} color={active === "traditional" ? "#2563eb" : "#475569"} />
        <Text style={[styles.segmentText, active === "traditional" && styles.segmentTextActive]}>
          传统资产
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  segmentWrap: {
    flexDirection: "row", padding: 4, marginHorizontal: 16,
    borderRadius: 16, backgroundColor: "rgba(255,255,255,0.8)",
    marginBottom: 12, borderWidth: 1, borderColor: "rgba(255,255,255,0.5)",
  },
  segmentBtn: {
    flex: 1, height: 40, borderRadius: 12,
    alignItems: "center", justifyContent: "center",
    flexDirection: "row", gap: 6,
  },
  segmentActive: {
    backgroundColor: "#fff",
    shadowColor: "#000", shadowOpacity: 0.06,
    shadowRadius: 6, elevation: 3,
  },
  segmentText: { fontSize: 13, color: "#475569", fontWeight: "600" },
  segmentTextActive: { color: "#7c3aed" },
});

export default AssetsSegment;