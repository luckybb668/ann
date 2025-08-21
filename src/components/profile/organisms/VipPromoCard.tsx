// src/components/profile/organisms/VipPromoCard.tsx
import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import Feather from "react-native-vector-icons/Feather";
import { C, R } from "../styles";

type Props = {
  adCount: number;                 // 今日已看广告次数（0~3）
  onWatch: () => void;
  onOpenVip: () => void;
  dailyGoal?: number;              // 每日目标次数（默认 3）
};

// ✅ 具名导出
export const VipPromoCard: React.FC<Props> = ({
  adCount,
  onWatch,
  onOpenVip,
  dailyGoal = 3,
}) => {
  const [showHelp, setShowHelp] = useState(false);

  const goal = Math.max(1, dailyGoal);
  const watched = Math.min(Math.max(0, adCount || 0), goal);
  const progressPct = Math.min(100, Math.round((watched / goal) * 100));
  const remain = Math.max(0, goal - watched);
  const reached = watched >= goal;             // 今日已达成（3/3）
  const unlockedToday = reached ? 1 : 0;       // 每天最多 1 次

  return (
    <View style={S.card}>
      {/* 顶部：图标 + 标题 + ？说明 */}
      <View style={S.headerRow}>
        <LinearGradient
          colors={["#7C8CFB", "#6C5DF8"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={S.badge}
        >
          <Ionicons name="diamond-outline" size={16} color="#fff" />
        </LinearGradient>

        <Text style={S.title}>广告换 API 次数</Text>

        <TouchableOpacity
          onPress={() => setShowHelp((v) => !v)}
          activeOpacity={0.8}
          style={S.helpBtn}
        >
          <Ionicons name="help-circle-outline" size={18} color={C.sub} />
        </TouchableOpacity>
      </View>

      {/* 说明气泡（简短） */}
      {showHelp && (
        <View style={S.tipWrap} pointerEvents="box-none">
          <View style={S.tipCard}>
            <Text style={S.tipText}>
              每天观看 <Text style={S.bold}>{goal}</Text> 条广告可解锁
              <Text style={S.bold}> 1 </Text>次实时 API 调用；
              每日仅可解锁 <Text style={S.bold}>1</Text> 次。
              升级 VIP 可获得更高配额与更快刷新。
            </Text>
            <View style={S.tipArrow} />
          </View>
        </View>
      )}

      {/* 观感行：标签 + 数值 */}
      <View style={[S.row, { marginTop: 12 }]}>
        <Feather name="play" size={14} color={C.sub} />
        <Text style={S.gray}>广告观看度</Text>
        <Text style={S.valueRight}>{watched}/{goal}</Text>
      </View>

      {/* 进度条 */}
      <View style={{ marginTop: 10 }}>
        <View style={S.progressWrap}>
          <View style={[S.progressBar, { width: `${progressPct}%` }]} />
        </View>
      </View>

      {/* 提示文案 */}
      <View style={[S.row, { marginTop: 12 }]}>
        <Ionicons name="cloud-outline" size={16} color={C.sub} />
        {reached ? (
          <Text style={S.gray}>
            今日已解锁 <Text style={S.bold}>1</Text> 次调用
          </Text>
        ) : (
          <Text style={S.gray}>
            再看 <Text style={S.bold}>{remain}</Text> 次可解锁 <Text style={S.bold}>1</Text> 次调用
          </Text>
        )}
      </View>

      {/* 行动按钮 */}
      <View style={S.btnRow}>
        <GButton
          text="升级 VIP"
          icon="diamond-outline"
          colors={["#6D5DF6", "#7C3AED"]}
          onPress={onOpenVip}
        />
        <GButton
          text={reached ? "今日已达成" : "观看广告"}
          icon={reached ? undefined : "play"}
          colors={reached ? ["#CBD5E1", "#CBD5E1"] : ["#22C55E", "#059669"]}
          onPress={reached ? () => {} : onWatch}
          disabled={reached}
        />
      </View>
    </View>
  );
};

const GButton: React.FC<{
  text: string;
  icon?: string;
  colors: string[];
  onPress: () => void;
  disabled?: boolean;
}> = ({ text, icon, colors, onPress, disabled }) => (
  <TouchableOpacity
    activeOpacity={0.9}
    onPress={onPress}
    style={{ flex: 1, opacity: disabled ? 0.6 : 1 }}
    disabled={disabled}
  >
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={S.gbtn}
    >
      {icon ? <Ionicons name={icon as any} size={16} color="#fff" /> : null}
      <Text style={S.gbtnText}>{text}</Text>
    </LinearGradient>
  </TouchableOpacity>
);

const S = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    marginTop: 16,
    marginHorizontal: 12,
    borderRadius: R.card,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(226,232,240,0.9)",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },

  headerRow: { flexDirection: "row", alignItems: "center" },
  badge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { marginLeft: 10, color: C.title, fontSize: 17, fontWeight: "900" },

  helpBtn: { marginLeft: "auto", padding: 6 },

  tipWrap: { position: "relative", marginTop: 10 },
  tipCard: {
    alignSelf: "flex-end",
    maxWidth: "96%",
    backgroundColor: "#1f2937",
    padding: 10,
    borderRadius: 10,
  },
  tipText: { color: "rgba(255,255,255,0.95)", lineHeight: 18 },
  tipArrow: {
    position: "absolute",
    right: 12,
    top: -6,
    width: 10,
    height: 10,
    backgroundColor: "#1f2937",
    transform: [{ rotate: "45deg" }],
    borderRadius: 2,
  },

  row: { flexDirection: "row", alignItems: "center" },
  gray: { color: C.sub, marginLeft: 6, fontSize: 14 },
  valueRight: { marginLeft: "auto", color: C.title, fontWeight: "900", fontSize: 16 },

  progressWrap: {
    height: 10,
    borderRadius: 999,
    backgroundColor: "#EEF2FF",
    overflow: "hidden",
  },
  progressBar: { height: "100%", backgroundColor: C.progress, borderRadius: 999 },

  btnRow: { flexDirection: "row", gap: 12, marginTop: 16 },

  gbtn: {
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  gbtnText: { color: "#fff", fontWeight: "900", fontSize: 15 },
  bold: { fontWeight: "900", color: C.title },
});