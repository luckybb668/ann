import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, Alert } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function AddAssetScreen() {
  const nav = useNavigation<any>();
  const route = useRoute<any>();
  // 进入时可带 mode: "digital" | "traditional"
  const initMode: "digital" | "traditional" = route.params?.mode || "digital";
  const [mode, setMode] = useState<"digital" | "traditional">(initMode);

  const [name, setName] = useState("");
  const [symbol, setSymbol] = useState("");
  const [amount, setAmount] = useState("");
  const [price, setPrice] = useState("");
  const [addMode, setAddMode] = useState<"wallet" | "manual">("manual");
  const [wallet, setWallet] = useState("");
  const [institution, setInstitution] = useState("");

  const onSubmit = () => {
    if (!name.trim() || !symbol.trim()) {
      Alert.alert("提示", "请填写名称与符号");
      return;
    }
    const payload = {
      id: String(Date.now()),
      name: name.trim(),
      symbol: symbol.trim().toUpperCase(),
      type: mode === "digital" ? "crypto" : "stock",
      amount: Number(amount || 0),
      currentPrice: Number(price || 0),
      totalValue: Number(amount || 0) * Number(price || 0),
      metadata: {
        addMode,
        walletAddress: addMode === "wallet" ? wallet.trim() : undefined,
        institution: mode === "traditional" ? institution.trim() : undefined,
      },
    };
    // TODO: 接入你的 store/后端
    (global as any).onAddAsset?.(payload);

    Alert.alert("成功", "已添加资产");
    nav.goBack();
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* 头部 */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => nav.goBack()}>
          <Ionicons name="chevron-back" size={22} color="#334155" />
        </TouchableOpacity>
        <Text style={styles.title}>添加资产</Text>
        <View style={{ width: 36 }} />
      </View>

      {/* 分段 */}
      <View style={styles.segment}>
        <TouchableOpacity
          style={[styles.segmentBtn, mode === "digital" && styles.segmentActive]}
          onPress={() => setMode("digital")}
        >
          <Feather name="credit-card" size={14} color={mode === "digital" ? "#7c3aed" : "#475569"} />
          <Text style={[styles.segmentText, mode === "digital" && styles.segmentTextActive]}>数字资产</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.segmentBtn, mode === "traditional" && styles.segmentActive]}
          onPress={() => setMode("traditional")}
        >
          <Feather name="briefcase" size={14} color={mode === "traditional" ? "#2563eb" : "#475569"} />
          <Text style={[styles.segmentText, mode === "traditional" && styles.segmentTextActive]}>传统资产</Text>
        </TouchableOpacity>
      </View>

      {/* 表单 */}
      <View style={styles.form}>
        <Text style={styles.label}>名称</Text>
        <TextInput style={styles.input} placeholder="如：Bitcoin / Apple" value={name} onChangeText={setName} />

        <Text style={styles.label}>符号</Text>
        <TextInput style={styles.input} placeholder="如：BTC / AAPL" value={symbol} onChangeText={setSymbol} autoCapitalize="characters" />

        <Text style={styles.label}>数量</Text>
        <TextInput style={styles.input} placeholder="0" value={amount} onChangeText={setAmount} keyboardType="decimal-pad" />

        <Text style={styles.label}>当前单价</Text>
        <TextInput style={styles.input} placeholder="0" value={price} onChangeText={setPrice} keyboardType="decimal-pad" />

        {mode === "digital" ? (
          <>
            <Text style={styles.label}>添加方式</Text>
            <View style={styles.row}>
              <TouchableOpacity style={[styles.tag, addMode === "wallet" && styles.tagActive]} onPress={() => setAddMode("wallet")}>
                <Text style={[styles.tagText, addMode === "wallet" && styles.tagTextActive]}>钱包导入</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.tag, addMode === "manual" && styles.tagActive]} onPress={() => setAddMode("manual")}>
                <Text style={[styles.tagText, addMode === "manual" && styles.tagTextActive]}>手动添加</Text>
              </TouchableOpacity>
            </View>
            {addMode === "wallet" && (
              <>
                <Text style={styles.label}>钱包地址</Text>
                <TextInput style={styles.input} placeholder="0x..." value={wallet} onChangeText={setWallet} autoCapitalize="none" />
              </>
            )}
          </>
        ) : (
          <>
            <Text style={styles.label}>机构/账户</Text>
            <TextInput style={styles.input} placeholder="如：券商、银行" value={institution} onChangeText={setInstitution} />
          </>
        )}
      </View>

      {/* 提交 */}
      <TouchableOpacity style={styles.submit} onPress={onSubmit} activeOpacity={0.9}>
        <Text style={styles.submitText}>保存</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#eef2ff" },
  header: {
    paddingHorizontal: 16, paddingTop: 4, paddingBottom: 12,
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
  },
  iconBtn: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center", backgroundColor: "#f1f5f9" },
  title: { fontSize: 18, fontWeight: "700", color: "#0f172a" },

  segment: {
    flexDirection: "row", padding: 4, marginHorizontal: 16, borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.8)", marginBottom: 12,
    borderWidth: 1, borderColor: "rgba(255,255,255,0.5)",
  },
  segmentBtn: { flex: 1, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 6 },
  segmentActive: { backgroundColor: "#fff", shadowColor: "#000", shadowOpacity: 0.06, shadowRadius: 6, elevation: 3 },
  segmentText: { fontSize: 13, color: "#475569", fontWeight: "600" },
  segmentTextActive: { color: "#7c3aed" },

  form: { marginHorizontal: 16, padding: 16, backgroundColor: "#fff", borderRadius: 16, borderWidth: 1, borderColor: "rgba(255,255,255,0.6)" },
  label: { fontSize: 12, color: "#64748b", marginTop: 12, marginBottom: 6 },
  input: { height: 44, borderRadius: 10, paddingHorizontal: 12, backgroundColor: "#f8fafc", borderWidth: 1, borderColor: "#e2e8f0" },

  row: { flexDirection: "row", gap: 10 },
  tag: { paddingHorizontal: 12, height: 36, borderRadius: 999, borderWidth: 1, borderColor: "#e2e8f0", alignItems: "center", justifyContent: "center" },
  tagActive: { backgroundColor: "#eef2ff", borderColor: "#c7d2fe" },
  tagText: { color: "#334155", fontSize: 13 }, tagTextActive: { color: "#6d28d9", fontWeight: "700" },

  submit: { margin: 16, height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center", backgroundColor: "#4f46e5" },
  submitText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});