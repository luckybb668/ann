// src/screens/DisplayPrefsScreen.tsx
import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  ActionSheetIOS,
  Alert,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

// 复用你项目里的风格与类型
import {
  C,
  Prefs,
  defaultPrefs,
} from "../components/profile";

// 复用你已创建的 settings 原子组件（样式统一）
import {
  GroupTitle,
  SectionCard,
  SettingRow,
  SwitchRow,
  LinkRow,
  DividerInset,
  FooterNote,
} from "../components/profile/settings";

const KEY_PREF = "AR_PREFS";

// 供选择的枚举（可以按需增删）
const THEME_OPTIONS: Array<Prefs["theme"]> = ["system", "light", "dark"];
const LANGUAGE_OPTIONS = [
  { code: "zh-CN", label: "简体中文" },
  { code: "zh-TW", label: "繁體中文" },
  { code: "en-US", label: "English" },
  { code: "ja-JP", label: "日本語" },
  { code: "ko-KR", label: "한국어" },
  { code: "es-ES", label: "Español" },
  { code: "fr-FR", label: "Français" },
];
const CURRENCY_OPTIONS: Prefs["currency"][] = ["CNY", "USD", "EUR", "HKD", "JPY"];

export default function DisplayPrefsScreen() {
  const nav = useNavigation<any>();
  const mounted = useRef(true);

  const [prefs, setPrefs] = useState<Prefs>(defaultPrefs);
  const [loaded, setLoaded] = useState(false);

  // safe JSON
  const safeParse = useCallback(<T,>(raw: string | null, fallback: T): T => {
    if (!raw) return fallback;
    try { return JSON.parse(raw) as T; } catch { return fallback; }
  }, []);

  // 读首选项
  useEffect(() => {
    mounted.current = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY_PREF);
        if (mounted.current && raw) setPrefs(safeParse<Prefs>(raw, defaultPrefs));
      } finally {
        if (mounted.current) setLoaded(true);
      }
    })();
    return () => { mounted.current = false; };
  }, [safeParse]);

  // 保存首选项
  const save = useCallback(async (next: Partial<Prefs>) => {
    const merged = { ...prefs, ...next };
    setPrefs(merged);
    try {
      await AsyncStorage.setItem(KEY_PREF, JSON.stringify(merged));
    } catch (e) {
      Alert.alert("保存失败", "请稍后重试");
    }
  }, [prefs]);

  // 通用选择器（iOS 用 ActionSheet，其他平台用 Alert）
  const selectOption = useCallback(<T extends string>(
    title: string,
    options: { value: T; label: string }[],
    current: T,
    onPick: (v: T) => void
  ) => {
    if (Platform.OS === "ios") {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          title,
          options: [...options.map(o => o.label), "取消"],
          cancelButtonIndex: options.length,
        },
        (idx) => {
          if (idx < options.length) onPick(options[idx].value);
        }
      );
    } else {
      Alert.alert(
        title,
        "",
        options.map(o => ({
          text: o.label + (o.value === current ? " ✓" : ""),
          onPress: () => onPick(o.value),
        })).concat([{ text: "取消", style: "cancel" }])
      );
    }
  }, []);

  const themeLabel = useMemo(() => {
    const map: Record<NonNullable<Prefs["theme"]>, string> = {
      system: "跟随系统",
      light: "浅色",
      dark: "深色",
    };
    return map[(prefs.theme ?? "system") as NonNullable<Prefs["theme"]>];
  }, [prefs.theme]);

  const langLabel = useMemo(() => {
    const found = LANGUAGE_OPTIONS.find(l => l.code === (prefs.language || "zh-CN"));
    return found ? `${found.label}（${found.code}）` : (prefs.language || "zh-CN");
  }, [prefs.language]);

  const currencyLabel = prefs.currency || "CNY";

  const tip =
    "你在这里设置的显示与偏好会影响到应用内的语言、金额格式、日期与时间显示、单位、动画与触感反馈等。";

  if (!loaded) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: C.sub }}>正在载入偏好设置…</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      {/* 顶部栏 */}
      <View style={sx.nav}>
        <TouchableOpacity onPress={() => nav.goBack()} style={sx.navBtn} hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
          <Ionicons name="chevron-back" size={22} color={C.title} />
        </TouchableOpacity>
        <Text style={sx.navTitle}>显示与偏好</Text>
        <View style={sx.navBtn} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
        <SectionCard style={{ marginTop: 12 }}>
          <GroupTitle text="外观" />
          <SettingRow
            icon="color-palette-outline"
            title="主题"
            summary={themeLabel}
            onPress={() =>
              selectOption<NonNullable<Prefs["theme"]>>(
                "选择主题",
                THEME_OPTIONS.map(v => ({
                  value: v,
                  label: v === "system" ? "跟随系统" : v === "light" ? "浅色" : "深色",
                })),
                (prefs.theme ?? "system") as NonNullable<Prefs["theme"]>,
                (value) => save({ theme: value })
              )
            }
          />
          <DividerInset />
          <SwitchRow
            icon="sparkles-outline"
            title="启用动画"
            value={!!prefs.enableAnimations}
            onValueChange={(v) => save({ enableAnimations: v })}
          />
          <DividerInset />
          <SwitchRow
            icon="hand-left-outline"
            title="触感反馈（Haptics）"
            value={!!prefs.haptics}
            onValueChange={(v) => save({ haptics: v })}
          />
        </SectionCard>

        <SectionCard style={{ marginTop: 12 }}>
          <GroupTitle text="语言与地区" />
          <SettingRow
            icon="language-outline"
            title="界面语言"
            summary={langLabel}
            onPress={() =>
              selectOption(
                "选择语言",
                LANGUAGE_OPTIONS.map(l => ({ value: l.code, label: `${l.label}（${l.code}）` })),
                (prefs.language as string) || "zh-CN",
                (v) => save({ language: v as Prefs["language"] })
              )
            }
          />
          <DividerInset />
          <SettingRow
            icon="cash-outline"
            title="默认货币"
            summary={currencyLabel}
            onPress={() =>
              selectOption<NonNullable<Prefs["currency"]>>(
                "选择货币",
                CURRENCY_OPTIONS.map(c => ({ value: c, label: c })),
                (prefs.currency ?? "CNY") as NonNullable<Prefs["currency"]>,
                (v) => save({ currency: v })
              )
            }
          />
          <DividerInset />
          <SettingRow
            icon="calendar-outline"
            title="一周起始日"
            summary={prefs.weekStartsOn === "sun" ? "周日" : "周一"}
            onPress={() =>
              selectOption(
                "一周起始日",
                [
                  { value: "mon", label: "周一" },
                  { value: "sun", label: "周日" },
                ],
                (prefs.weekStartsOn as "mon" | "sun") || "mon",
                (v) => save({ weekStartsOn: v as any })
              )
            }
          />
          <DividerInset />
          <SettingRow
            icon="time-outline"
            title="时间格式"
            summary={prefs.timeFormat === "12h" ? "12 小时制" : "24 小时制"}
            onPress={() =>
              selectOption(
                "时间格式",
                [
                  { value: "24h", label: "24 小时制" },
                  { value: "12h", label: "12 小时制" },
                ],
                (prefs.timeFormat as "24h" | "12h") || "24h",
                (v) => save({ timeFormat: v as any })
              )
            }
          />
        </SectionCard>

        <SectionCard style={{ marginTop: 12 }}>
          <GroupTitle text="数字与金额显示" />
          <SettingRow
            icon="filter-outline"
            title="千分位分隔"
            summary={
              prefs.numberGrouping === "space" ? "空格" :
              prefs.numberGrouping === "none" ? "无" : "标准（逗号）"
            }
            onPress={() =>
              selectOption(
                "千分位分隔",
                [
                  { value: "standard", label: "标准（逗号）" },
                  { value: "space", label: "空格" },
                  { value: "none", label: "无" },
                ],
                (prefs.numberGrouping as any) || "standard",
                (v) => save({ numberGrouping: v as any })
              )
            }
          />
          <DividerInset />
          <SettingRow
            icon="ellipsis-horizontal-outline"
            title="小数位"
            summary={`${prefs.decimals ?? 2} 位`}
            onPress={() =>
              selectOption(
                "小数位",
                [
                  { value: "0", label: "0 位" },
                  { value: "1", label: "1 位" },
                  { value: "2", label: "2 位（推荐）" },
                  { value: "3", label: "3 位" },
                ],
                String(prefs.decimals ?? 2),
                (v) => save({ decimals: Number(v) as any })
              )
            }
          />
          <DividerInset />
          <SwitchRow
            icon="swap-vertical-outline"
            title="金额正负用颜色区分"
            value={!!prefs.coloredAmount}
            onValueChange={(v) => save({ coloredAmount: v })}
          />
          <FooterNote text="注意：以上设置只影响本机显示，不会影响导出数据的原始数值。" />
        </SectionCard>

        <SectionCard style={{ marginTop: 12 }}>
          <GroupTitle text="重置" />
          <LinkRow
            icon="refresh-outline"
            title="恢复默认显示与偏好"
            onPress={async () => {
              await save({
                theme: "system",
                language: "zh-CN" as any,
                currency: "CNY",
                weekStartsOn: "mon" as any,
                timeFormat: "24h" as any,
                numberGrouping: "standard" as any,
                decimals: 2 as any,
                enableAnimations: true as any,
                haptics: true as any,
                coloredAmount: true as any,
              });
              Alert.alert("已恢复默认", "显示与偏好已重置为推荐配置。");
            }}
          />
        </SectionCard>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const sx = StyleSheet.create({
  nav: {
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: C.border,
    backgroundColor: "#fff",
  },
  navBtn: { width: 40, alignItems: "flex-start", justifyContent: "center" },
  navTitle: { flex: 1, textAlign: "center", fontSize: 16, fontWeight: "800", color: C.title },
});