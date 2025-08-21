import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { C } from "../styles";
import { Prefs } from "../types";

/** ————— 设计度量：一个地方统一改 ————— */
const METRICS = {
  cardRadius: 16,
  cardGap: 12,

  rowPadH: 16,
  rowPadV: 14,
  rowMinH: 56, // 单行统一最小高度

  iconSize: 20,
  chevronSize: 16,
  gap: 10,

  titleSize: 15,
  titleWeight: "800" as const,
  summarySize: 13,
  summaryLH: 18,

  dividerOpacity: 0.9,

  chipPadH: 10,
  chipPadV: 4,
  chipRadius: 999,
  chipGap: 8,
  chipTextSize: 12,

  chipsMax: 3, // 胶囊最多展示数量，多余以 +N 收拢
};

type ItemVariant = "stacked" | "inline" | "chips";

type Props = {
  prefs: Prefs;
  isVip: boolean;
  vipExpireAt?: string;

  onOpenProfile: () => void;
  onOpenVip: () => void;
  onOpenGuard: () => void;

  onOpenPrivacy: () => void;
  onOpenNotif: () => void;
  onOpenDisplay: () => void;
  onOpenStorage: () => void;
  onOpenAbout: () => void;

  onLogout?: () => void;
};

export const SettingsList: React.FC<Props> = (props) => {
  const {
    prefs,
    isVip,
    vipExpireAt,

    onOpenProfile,
    onOpenVip,
    onOpenGuard,
    onOpenPrivacy,
    onOpenNotif,
    onOpenDisplay,
    onOpenStorage,
    onOpenAbout,
    onLogout,
  } = props;

  // —— 安全兜底，避免子字段缺失导致崩溃 —— //
  const notifications = prefs?.notifications ?? { push: false, sound: false, haptics: false };
  const notifAnyOn = !!(notifications.push || notifications.sound || notifications.haptics);

  // —— 摘要文案 —— //
  const vipSummary = isVip ? (vipExpireAt ? `到期 ${vipExpireAt}` : "已开通") : "免费版 · 去开通";
  const privacySummary = `隐私：${prefs?.privacyMode ? "开" : "关"} · 生物锁：${prefs?.biometricLock ? "开" : "关"}`;
  const notifSummary = `总开关：${notifAnyOn ? "开" : "关"}`;
  const displayTokens = [prefs?.theme || "system", prefs?.language || "zh-CN", prefs?.currency || "CNY"];
  const displaySummary = displayTokens.join(" · ");

  return (
    <View style={{ marginTop: METRICS.cardGap }}>
      {/* 模块一：账号 */}
      <Card>
        <Item icon="person-circle-outline" title="个人资料" onPress={onOpenProfile} />
        <Divider />
        <Item icon="sparkles-outline" title="会员与权益" summary={vipSummary} onPress={onOpenVip} />
        <Divider />
        <Item
          icon="shield-checkmark-outline"
          title="财务守护中心（VIP）"
          summary="预算/到期/现金流/仓位等提醒"
          onPress={onOpenGuard}
        />
      </Card>

      {/* 模块二：设置（统一尺寸；摘要长用 stacked，信息碎片用 chips） */}
      <Card style={{ marginTop: METRICS.cardGap }}>
        <Item icon="lock-closed-outline" title="隐私与安全" summary={privacySummary} onPress={onOpenPrivacy} />
        <Divider />
        <Item icon="notifications-outline" title="通知" summary={notifSummary} onPress={onOpenNotif} />
        <Divider />
        <Item
          icon="color-palette-outline"
          title="显示与偏好"
          summary={displaySummary}
          tokens={displayTokens}
          variant="chips"
          onPress={onOpenDisplay}
        />
        <Divider />
        <Item icon="cloud-upload-outline" title="数据与存储" onPress={onOpenStorage} />
        <Divider />
        <Item icon="information-circle-outline" title="关于与支持" onPress={onOpenAbout} />
      </Card>

      {/* 模块三：退出登录 */}
      <Card style={{ marginTop: METRICS.cardGap }}>
        <TouchableOpacity onPress={onLogout} activeOpacity={0.85} hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}>
          <View style={[sx.row, { justifyContent: "space-between" }]}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: METRICS.gap }}>
              <Ionicons name="log-out-outline" size={METRICS.iconSize} color={C.danger} />
              <Text style={[sx.title, { color: C.danger }]}>退出登录</Text>
            </View>
            <Ionicons name="chevron-forward" size={METRICS.chevronSize} color="#94A3B8" />
          </View>
        </TouchableOpacity>
      </Card>
    </View>
  );
};

/* ---------------- 子组件 ---------------- */

const Card: React.FC<{ children: React.ReactNode; style?: any }> = ({ children, style }) => (
  <View style={[sx.card, style]}>{children}</View>
);

const Divider = () => <View style={sx.divider} />;

const Item: React.FC<{
  icon: string;
  title: string;
  summary?: string;
  tokens?: string[];
  variant?: ItemVariant;
  onPress?: () => void;
}> = ({ icon, title, summary, tokens, variant = "stacked", onPress }) => {
  // 胶囊收拢规则
  const showChips = variant === "chips" && Array.isArray(tokens) && tokens.length > 0;
  const chips = showChips ? tokens!.slice(0, METRICS.chipsMax) : [];
  const extraCount = showChips && tokens!.length > METRICS.chipsMax ? tokens!.length - METRICS.chipsMax : 0;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}>
      <View style={[sx.row, { minHeight: METRICS.rowMinH }]}>
        <Ionicons name={icon as any} size={METRICS.iconSize} color={C.brand} />
        <View style={{ flex: 1 }}>
          <Text style={sx.title} numberOfLines={1} ellipsizeMode="tail">
            {title}
          </Text>

          {/* 统一的堆叠摘要（最多 2 行） */}
          {variant === "stacked" && !!summary && (
            <Text style={sx.summary} numberOfLines={2} ellipsizeMode="tail">
              {summary}
            </Text>
          )}

          {/* 单行右侧摘要（不建议常用；保留能力） */}
          {variant === "inline" && !!summary && (
            <Text style={sx.inline} numberOfLines={1} ellipsizeMode="tail">
              {summary}
            </Text>
          )}

          {/* 胶囊摘要（统一高度/圆角/间距） */}
          {showChips && (
            <View style={sx.chipsWrap}>
              {chips.map((t, i) => (
                <View key={`${t}-${i}`} style={sx.chip}>
                  <Text style={sx.chipText} numberOfLines={1}>
                    {t}
                  </Text>
                </View>
              ))}
              {extraCount > 0 && (
                <View style={[sx.chip, { borderStyle: "dashed" }]}>
                  <Text style={sx.chipText}>{`+${extraCount}`}</Text>
                </View>
              )}
            </View>
          )}
        </View>

        <Ionicons name="chevron-forward" size={METRICS.chevronSize} color="#94A3B8" />
      </View>
    </TouchableOpacity>
  );
};

/* ---------------- 样式 ---------------- */

const sx = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: METRICS.cardRadius,
    marginHorizontal: 12,
    borderWidth: 1,
    borderColor: C.border,
    overflow: "hidden",
  },
  row: {
    paddingHorizontal: METRICS.rowPadH,
    paddingVertical: METRICS.rowPadV,
    flexDirection: "row",
    alignItems: "center",
    gap: METRICS.gap,
  },
  divider: {
    height: 1,
    backgroundColor: C.divider,
    opacity: METRICS.dividerOpacity,
    // 与文字起始处对齐：左边距 = 横向内边距 + 图标宽度 + gap
    marginLeft: METRICS.rowPadH + METRICS.iconSize + METRICS.gap,
  },
  title: {
    color: C.title,
    fontWeight: METRICS.titleWeight,
    fontSize: METRICS.titleSize,
  },
  summary: {
    marginTop: 4,
    color: C.sub,
    fontSize: METRICS.summarySize,
    fontWeight: "600",
    lineHeight: METRICS.summaryLH,
  },
  inline: {
    marginLeft: "auto",
    color: C.sub,
    fontSize: METRICS.summarySize,
    fontWeight: "600",
  },
  chipsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: METRICS.chipGap,
    marginTop: 6,
  },
  chip: {
    paddingHorizontal: METRICS.chipPadH,
    paddingVertical: METRICS.chipPadV,
    borderRadius: METRICS.chipRadius,
    backgroundColor: "#EEF2FF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  chipText: {
    color: C.brand,
    fontWeight: "700",
    fontSize: METRICS.chipTextSize,
  },
});

export default SettingsList;