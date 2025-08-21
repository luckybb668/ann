import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { PortfolioAsset } from "../../types/asset";

type Props = {
  asset: PortfolioAsset;
  showBalances: boolean;
  formatCurrency: (v: number | undefined) => string;
};

const AssetListItem: React.FC<Props> = ({ asset, showBalances, formatCurrency }) => {
  return (
    <View style={styles.item}>
      <View style={styles.left}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {(asset.symbol || asset.name || "?").slice(0, 2).toUpperCase()}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.row}>
            <Text style={styles.name} numberOfLines={1}>{asset.name}</Text>
            {!!asset.metadata?.addMode && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {asset.metadata.addMode === "wallet" ? "钱包导入" : "手动添加"}
                </Text>
              </View>
            )}
          </View>
          <Text style={styles.sub} numberOfLines={1}>
            {asset.amount} {asset.symbol}
            {asset.metadata?.walletAddress
              ? `  •  ${asset.metadata.walletAddress.slice(0, 6)}...${asset.metadata.walletAddress.slice(-4)}`
              : ""}
            {asset.metadata?.institution ? `  •  ${asset.metadata.institution}` : ""}
          </Text>
        </View>
      </View>

      <View style={styles.right}>
        <Text style={styles.value} numberOfLines={1}>
          {showBalances ? formatCurrency(asset.totalValue) : "••••••"}
        </Text>
        {!!asset.currentPrice && (
          <Text style={styles.price} numberOfLines={1}>
            @{showBalances ? formatCurrency(asset.currentPrice) : "••••••"}
          </Text>
        )}
        {typeof asset.change24h === "number" && (
          <View style={styles.changeRow}>
            <Feather
              name={asset.change24h >= 0 ? "trending-up" : "trending-down"}
              size={14}
              color={asset.change24h >= 0 ? "#059669" : "#dc2626"}
            />
            <Text
              style={[
                styles.changeText,
                { color: asset.change24h >= 0 ? "#059669" : "#dc2626" },
              ]}
              numberOfLines={1}
            >
              {(asset.change24h * 100).toFixed(2)}%
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 18, padding: 14,
    borderWidth: 1, borderColor: "rgba(255,255,255,0.6)",
    marginBottom: 10, flexDirection: "row",
    alignItems: "center", justifyContent: "space-between",
  },
  left: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1, paddingRight: 8 },
  avatar: {
    width: 48, height: 48, borderRadius: 12,
    alignItems: "center", justifyContent: "center", backgroundColor: "#6366f1",
  },
  avatarText: { color: "#fff", fontWeight: "800" },
  row: { flexDirection: "row", alignItems: "center", gap: 6 },
  name: { color: "#0f172a", fontWeight: "700", maxWidth: 160 },
  badge: { backgroundColor: "#dbeafe", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  badgeText: { color: "#2563eb", fontSize: 11, fontWeight: "700" },
  sub: { color: "#64748b", fontSize: 12, marginTop: 2 },
  right: { alignItems: "flex-end", minWidth: 140 },
  value: { color: "#0f172a", fontWeight: "800" },
  price: { color: "#64748b", fontSize: 12, marginTop: 2 },
  changeRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 4 },
  changeText: { fontSize: 12, fontWeight: "700" },
});

export default AssetListItem;