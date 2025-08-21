import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { C } from "../styles";

export const QuickActions = ({
  onVip,
  onGuard,
  onBackup,
  vipSubtitle, // ✅ 只给 VIP 卡片用的小字
}: {
  onVip: () => void;
  onGuard: () => void;
  onBackup: () => void;
  vipSubtitle?: string | null;
}) => (
  <View style={S.row}>
    <Quick
      icon="star"
      text="VIP会员"
      subText={vipSubtitle || undefined} // ✅ 只有 VIP 才显示副标题
      bg="#F7F2FF"
      iconBg="#EDEAFF"
      iconColor="#7C3AED"
      onPress={onVip}
    />
    <Quick
      icon="shield"
      text="守护中心"
      bg="#EEF8FF"
      iconBg="#DDF1FF"
      iconColor="#0369A1"
      onPress={onGuard}
    />
    <Quick
      icon="cloud"
      text="数据备份"
      bg="#F1FFF5"
      iconBg="#E2FFE9"
      iconColor="#16A34A"
      onPress={onBackup}
    />
  </View>
);

const Quick = ({
  icon,
  text,
  subText,
  bg,
  iconBg,
  iconColor,
  onPress,
}: {
  icon: string;
  text: string;
  subText?: string;
  bg: string;
  iconBg: string;
  iconColor: string;
  onPress: () => void;
}) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={[S.quick, { backgroundColor: bg }]}>
    <View style={[S.iconWrap, { backgroundColor: iconBg }]}>
      <Feather name={icon as any} size={18} color={iconColor} />
    </View>
    <Text style={S.quickText} numberOfLines={1}>{text}</Text>
    {subText ? (
      <Text style={S.subText} numberOfLines={1}>
        {subText}
      </Text>
    ) : null}
  </TouchableOpacity>
);

const S = StyleSheet.create({
  row: {
    marginTop: 12,
    paddingHorizontal: 12,
    flexDirection: "row",
    gap: 10,
  },
  quick: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 12,            // 比之前更紧凑
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EEF2FF",
  },
  iconWrap: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  quickText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "700",
    color: C.title,
  },
  subText: {
    marginTop: 2,
    fontSize: 11,
    color: "#64748B",
    fontWeight: "500",
  },
});