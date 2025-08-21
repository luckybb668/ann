import React, { useEffect, useMemo, useState } from "react";
import { Modal, View, Text, TouchableOpacity, TextInput, StyleSheet, ScrollView } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { Currency, PickedAsset } from "../types";
import { C } from "../styles";

const CRYPTOS = [
  { id: "btc", name: "Bitcoin", symbol: "BTC", priceCNY: 114600, changePct: 0.0056 },
  { id: "eth", name: "Ethereum", symbol: "ETH", priceCNY: 3720, changePct: 0.0193 },
  { id: "xrp", name: "XRP", symbol: "XRP", priceCNY: 3, changePct: 0.0214 },
];

const WEB2_TEMPLATES = [
  { key: "stock", title: "股票/ETF（本土或海外）", fields: ["name", "symbol", "unitPrice", "qty", "currency"] as const },
  { key: "fund", title: "基金（指数/混合等）", fields: ["name", "symbol", "unitPrice", "qty", "currency"] as const },
  { key: "bond", title: "债券（国债/公司债）", fields: ["name", "symbol", "unitPrice", "qty", "currency"] as const },
  { key: "cash", title: "现金", fields: ["currency", "unitPrice"] as const },
  { key: "savings", title: "储蓄/存款", fields: ["currency", "unitPrice"] as const },
  { key: "custom", title: "自定义资产", fields: ["name", "symbol", "unitPrice", "qty", "currency"] as const },
] as const;

export const AssetPickerModal = ({
  visible,
  onClose,
  onConfirm,
  mode,
}: {
  visible: boolean;
  onClose: () => void;
  onConfirm: (a: PickedAsset) => void;
  mode: "web3" | "web2";
}) => {
  // web3
  const [query, setQuery] = useState("");
  const [selectedCrypto, setSelectedCrypto] = useState<typeof CRYPTOS[0] | null>(null);
  const [qty, setQty] = useState("1");
  const [contract, setContract] = useState("");

  // web2
  const [tpl, setTpl] = useState<typeof WEB2_TEMPLATES[number] | null>(WEB2_TEMPLATES[0]);
  const [w2Name, setW2Name] = useState("S&P 500 ETF (US)");
  const [w2Symbol, setW2Symbol] = useState("SPY");
  const [w2Unit, setW2Unit] = useState("500");
  const [w2Qty, setW2Qty] = useState("1");
  const [w2Cur, setW2Cur] = useState<Currency>("$ 美元");

  useEffect(() => {
    if (!visible) return;
    setQuery(""); setSelectedCrypto(null); setQty("1"); setContract("");
    setTpl(WEB2_TEMPLATES[0]); setW2Name("S&P 500 ETF (US)"); setW2Symbol("SPY"); setW2Unit("500"); setW2Qty("1"); setW2Cur("$ 美元");
  }, [visible]);

  const cryptoList = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CRYPTOS;
    return CRYPTOS.filter((a) => a.name.toLowerCase().includes(q) || a.symbol.toLowerCase().includes(q));
  }, [query]);

  const fmt = (n: number) => `¥${Number(n).toLocaleString("zh-CN", { maximumFractionDigits: 1 })}`;
  const totalCny = (selectedCrypto?.priceCNY || 0) * (parseFloat(qty || "0") || 0);

  const confirm = () => {
    if (mode === "web3") {
      if (!selectedCrypto) return;
      const q = parseFloat(qty || "0") || 0;
      onConfirm({
        kind: "web3",
        id: selectedCrypto.id,
        name: selectedCrypto.name,
        symbol: selectedCrypto.symbol,
        unitPrice: selectedCrypto.priceCNY,
        qty: q,
        totalValue: q * selectedCrypto.priceCNY,
        chainContract: contract?.trim() || undefined,
      });
    } else {
      if (!tpl) return;
      const unit = parseFloat(w2Unit || "0") || 0;
      const q = parseFloat(w2Qty || "0") || 0;
      const total = tpl.key === "cash" || tpl.key === "savings" ? unit : unit * q;

      onConfirm({
        kind: "web2",
        template: tpl.key,
        name: w2Name,
        symbol: tpl.fields.includes("symbol") ? (w2Symbol || undefined) : undefined,
        unitPrice: tpl.fields.includes("unitPrice") ? unit : undefined,
        qty: tpl.fields.includes("qty") ? q : undefined,
        currency: w2Cur,
        totalValue: total,
      });
    }
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={s.mask}>
        <View style={s.card}>
          <View style={s.header}>
            <Text style={s.h1}>添加专业资产</Text>
            <TouchableOpacity onPress={onClose}>
              <Feather name="x" size={20} color="#0f172a" />
            </TouchableOpacity>
          </View>
          <Text style={s.sub}>全球标准资产分类系统</Text>

          {mode === "web3" ? (
            <>
              <View style={s.search}>
                <Feather name="search" size={16} color="#94a3b8" />
                <TextInput
                  style={s.searchInput}
                  placeholder="搜索加密货币…"
                  placeholderTextColor="#94a3b8"
                  value={query}
                  onChangeText={setQuery}
                />
              </View>

              <ScrollView style={{ maxHeight: 260 }} contentContainerStyle={{ paddingBottom: 8 }}>
                {cryptoList.map((a) => (
                  <TouchableOpacity
                    key={a.id}
                    style={[s.row, selectedCrypto?.id === a.id && s.rowActive]}
                    onPress={() => setSelectedCrypto(a)}
                    activeOpacity={0.9}
                  >
                    <View>
                      <Text style={s.assetName}>{a.name}</Text>
                      <Text style={s.assetSymbol}>{a.symbol}</Text>
                    </View>
                    <View style={{ alignItems: "flex-end" }}>
                      <Text style={s.assetPrice}>{fmt(a.priceCNY)}</Text>
                      <Text style={[s.assetPct, { color: a.changePct >= 0 ? "#059669" : "#dc2626" }]}>
                        {(a.changePct * 100).toFixed(2)}%
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <Text style={s.label}>数量</Text>
              <TextInput value={qty} onChangeText={setQty} placeholder="0" keyboardType="decimal-pad" style={s.input} />
              <Text style={s.sum}>总价值：{fmt(totalCny)}</Text>

              <Text style={s.label}>合约地址（可选）</Text>
              <TextInput value={contract} onChangeText={setContract} placeholder="输入代币合约地址（可选）" autoCapitalize="none" style={s.input} />
              <Text style={s.hint}>支持主流链：以太坊、币安链、Polygon 等</Text>
            </>
          ) : (
            <>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
                <View style={{ flexDirection: "row", gap: 8 }}>
                  {WEB2_TEMPLATES.map((t) => (
                    <TouchableOpacity key={t.key} style={[s.tpl, tpl?.key === t.key && s.tplActive]} onPress={() => setTpl(t)}>
                      <Text style={[s.tplText, tpl?.key === t.key && s.tplTextActive]}>{t.title}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>

              {tpl?.fields.includes("name") && (
                <>
                  <Text style={s.label}>资产名称 *</Text>
                  <TextInput value={w2Name} onChangeText={setW2Name} placeholder="例如：S&P 500 ETF (US)" style={s.input} />
                </>
              )}
              {tpl?.fields.includes("symbol") && (
                <>
                  <Text style={s.label}>代码/符号</Text>
                  <TextInput value={w2Symbol} onChangeText={setW2Symbol} autoCapitalize="characters" placeholder="例如：SPY" style={s.input} />
                </>
              )}
              {tpl?.fields.includes("unitPrice") && (
                <>
                  <Text style={s.label}>{tpl.key === "cash" || tpl.key === "savings" ? "金额 *" : "当前价 *"}</Text>
                  <TextInput value={w2Unit} onChangeText={setW2Unit} keyboardType="decimal-pad" placeholder="0" style={s.input} />
                </>
              )}
              {tpl?.fields.includes("qty") && (
                <>
                  <Text style={s.label}>数量 *</Text>
                  <TextInput value={w2Qty} onChangeText={setW2Qty} keyboardType="decimal-pad" placeholder="0" style={s.input} />
                </>
              )}
              {tpl?.fields.includes("currency") && (
                <>
                  <Text style={s.label}>货币 *</Text>
                  <View style={{ flexDirection: "row", gap: 8 }}>
                    {(["¥ 人民币", "$ 美元", "€ 欧元"] as Currency[]).map((c) => (
                      <TouchableOpacity key={c} style={[s.curChip, w2Cur === c && s.curChipActive]} onPress={() => setW2Cur(c)}>
                        <Text style={[s.curText, w2Cur === c && s.curTextActive]}>{c}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </>
              )}

              <Text style={[s.sum, { marginTop: 10 }]}>
                总价值：
                {(() => {
                  const unit = parseFloat(w2Unit || "0") || 0;
                  const q = parseFloat(w2Qty || "0") || 0;
                  const n = tpl?.key === "cash" || tpl?.key === "savings" ? unit : unit * q;
                  const sign = w2Cur.startsWith("¥") ? "¥" : w2Cur.startsWith("$") ? "$" : "€";
                  return `${sign}${Number(n).toLocaleString("zh-CN", { maximumFractionDigits: 2 })}`;
                })()}
              </Text>
            </>
          )}

          <View style={s.footer}>
            <TouchableOpacity style={s.ghost} onPress={onClose}>
              <Text style={s.ghostText}>取消</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.primary} onPress={confirm}>
              <Text style={s.primaryText}>添加资产</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const s = StyleSheet.create({
  mask: { flex: 1, backgroundColor: "rgba(0,0,0,0.45)", alignItems: "center", justifyContent: "center" },
  card: { width: "90%", backgroundColor: "#fff", borderRadius: 20, padding: 16 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  h1: { fontSize: 18, fontWeight: "900", color: "#0f172a" },
  sub: { color: "#64748b", marginTop: 2, marginBottom: 10 },
  search: { height: 44, borderWidth: 1, borderColor: "#E2E8F0", borderRadius: 12, paddingHorizontal: 10, backgroundColor: "#fff", flexDirection: "row", alignItems: "center", gap: 8 },
  searchInput: { flex: 1, color: "#0f172a" },
  row: { padding: 12, borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 12, marginBottom: 8, backgroundColor: "#fff", flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  rowActive: { borderColor: "#3B82F6" },
  assetName: { fontSize: 16, fontWeight: "800", color: "#0f172a" },
  assetSymbol: { color: "#64748b" },
  assetPrice: { fontWeight: "800", color: "#0f172a" },
  assetPct: { marginTop: 2, fontWeight: "700" },
  label: { marginTop: 8, marginBottom: 6, color: "#334155", fontWeight: "700" },
  input: { height: 44, borderWidth: 1, borderColor: "#E2E8F0", borderRadius: 10, paddingHorizontal: 12, backgroundColor: "#fff" },
  sum: { marginTop: 6, fontWeight: "800", color: "#0f172a" },
  hint: { color: "#94a3b8", marginTop: 6 },
  footer: { flexDirection: "row", justifyContent: "flex-end", gap: 10, marginTop: 14 },
  ghost: { height: 44, paddingHorizontal: 16, borderRadius: 12, backgroundColor: "#F1F5F9", alignItems: "center", justifyContent: "center" },
  ghostText: { color: "#334155", fontWeight: "700" },
  primary: { height: 44, paddingHorizontal: 16, borderRadius: 12, backgroundColor: "#2563EB", alignItems: "center", justifyContent: "center" },
  primaryText: { color: "#fff", fontWeight: "800" },
  tpl: { paddingHorizontal: 10, height: 36, borderRadius: 999, backgroundColor: "#F1F5F9", alignItems: "center", justifyContent: "center" },
  tplActive: { backgroundColor: "#DBEAFE" },
  tplText: { color: "#334155", fontSize: 12, fontWeight: "700" },
  tplTextActive: { color: "#1D4ED8" },
  curChip: { paddingHorizontal: 10, height: 32, borderRadius: 999, backgroundColor: "#F1F5F9", alignItems: "center", justifyContent: "center" },
  curChipActive: { backgroundColor: "#DBEAFE" },
  curText: { color: "#334155", fontSize: 12, fontWeight: "700" },
  curTextActive: { color: "#1D4ED8" },
});