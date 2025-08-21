import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { C } from "../styles";
import { METRICS } from "./metrics";

type Variant = "stacked" | "inline" | "chips";

type Props = {
  icon: string;
  title: string;
  summary?: string;       // stacked / inline 使用
  tokens?: string[];      // chips 使用
  variant?: Variant;
  onPress?: () => void;
  right?: React.ReactNode; // 自定义右侧（例如开关、徽标）
};

const SettingRow: React.FC<Props> = ({
  icon,
  title,
  summary,
  tokens,
  variant = "stacked",
  onPress,
  right,
}) => {
  const showChips = variant === "chips" && Array.isArray(tokens) && tokens.length > 0;
  const chips = showChips ? tokens!.slice(0, METRICS.chipsMax) : [];
  const extra = showChips && tokens!.length > METRICS.chipsMax ? tokens!.length - METRICS.chipsMax : 0;

  const body = (
    <View style={[sx.row, { minHeight: METRICS.rowMinH }]}>
      <Ionicons name={icon as any} size={METRICS.iconSize} color={C.brand} />
      <View style={{ flex: 1 }}>
        <Text style={sx.title} numberOfLines={1}>
          {title}
        </Text>

        {variant === "stacked" && !!summary && (
          <Text style={sx.summary} numberOfLines={2}>
            {summary}
          </Text>
        )}

        {variant === "inline" && !!summary && (
          <Text style={sx.inline} numberOfLines={1}>
            {summary}
          </Text>
        )}

        {showChips && (
          <View style={sx.chipsWrap}>
            {chips.map((t, i) => (
              <View key={`${t}-${i}`} style={sx.chip}>
                <Text style={sx.chipText} numberOfLines={1}>
                  {t}
                </Text>
              </View>
            ))}
            {extra > 0 && (
              <View style={[sx.chip, { borderStyle: "dashed" }]}>
                <Text style={sx.chipText}>{`+${extra}`}</Text>
              </View>
            )}
          </View>
        )}
      </View>

      {right ?? <Ionicons name="chevron-forward" size={METRICS.chevronSize} color="#94A3B8" />}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
      >
        {body}
      </TouchableOpacity>
    );
  }
  return body;
};

const sx = StyleSheet.create({
  row: {
    paddingHorizontal: METRICS.rowPadH,
    paddingVertical: METRICS.rowPadV,
    flexDirection: "row",
    alignItems: "center",
    gap: METRICS.gap,
  },
  title: {
    color: C.title,
    fontWeight: METRICS.titleWeight,
    fontSize: METRICS.titleSize,
  },
  summary: {
    marginTop: 4,
    color: C.sub,
    fontSize: METRICS.subSize,
    fontWeight: "600",
    lineHeight: METRICS.subLH,
  },
  inline: {
    marginLeft: "auto",
    color: C.sub,
    fontSize: METRICS.subSize,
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

export default SettingRow;