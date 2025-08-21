import React, { useMemo, useRef, useState } from "react";
import { View, Text, StyleSheet, Pressable, Dimensions, LayoutChangeEvent } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { IconButton } from "../../accounting/atoms/IconButton";
import { C } from "../styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";

/**
 * ScreenHeader
 * - 传 onBack => 显示返回按钮（子页）
 * - 不传 onBack => 显示“页面图标 + 右侧操作按钮”（首页风格）
 * - 传入 moreMenu => 开启右上角悬浮菜单；菜单会锚定在三点按钮正下方
 */

export type MoreMenuItem = {
  key: string;
  label: string;
  icon?: string;     // Ionicons 名称
  danger?: boolean;
  onPress: () => void;
};

const SCREEN_W = Dimensions.get("window").width;
const MENU_MIN_W = 180;

export const ScreenHeader = ({
  onBack,
  title,
  subtitle,
  leadingIcon = "document-text-outline",
  onHelp,
  onMore,
  moreMenu,
}: {
  onBack?: () => void;
  title: string;
  subtitle?: string;
  leadingIcon?: string;
  onHelp?: () => void;
  onMore?: () => void;
  moreMenu?: MoreMenuItem[];
}) => {
  const isRoot = !onBack;
  const insets = useSafeAreaInsets();

  const moreWrapRef = useRef<View>(null);
  const [open, setOpen] = useState(false);
  const [menuLeft, setMenuLeft] = useState<number>(SCREEN_W - MENU_MIN_W - 12);
  const [menuTop, setMenuTop] = useState<number>(insets.top + 56);

  // 点击三点：优先弹我们内置菜单；否则走外部 onMore
  const handleMorePress = () => {
    if (moreMenu && moreMenu.length > 0) {
      // 动态测量三点按钮的屏幕坐标
      moreWrapRef.current?.measureInWindow?.((x, y, w, h) => {
        const desiredTop = Math.max(insets.top + 8, y + h + 6);

        // 右对齐菜单：让菜单右边与按钮右边对齐（并做左右边界保护）
        const rightEdge = x + w;
        let left = rightEdge - MENU_MIN_W;
        left = Math.max(8, Math.min(left, SCREEN_W - 8 - MENU_MIN_W));

        setMenuLeft(left);
        setMenuTop(desiredTop);
        setOpen(true);
      }) ?? setOpen(true);
    } else {
      onMore?.();
    }
  };

  const closeMenu = () => setOpen(false);

  // 当安全区或屏宽改变时，给一个兜底的位置
  React.useEffect(() => {
    if (!open) {
      setMenuLeft(SCREEN_W - MENU_MIN_W - 12);
      setMenuTop(insets.top + 56);
    }
  }, [insets.top]);

  return (
    <View style={s.headerWrap}>
      <View style={s.header}>
        <View style={s.leftWrap}>
          {isRoot ? (
            <View style={s.leading}>
              <Ionicons name={leadingIcon as any} size={20} color={C.title} />
            </View>
          ) : (
            <IconButton onPress={onBack} style={s.leading}>
              <Ionicons name="chevron-back" size={22} color={C.title} />
            </IconButton>
          )}
          <View style={{ flexShrink: 1 }}>
            <Text style={s.h1} numberOfLines={1}>{title}</Text>
            {subtitle ? <Text style={s.h2} numberOfLines={1}>{subtitle}</Text> : null}
          </View>
        </View>

        {isRoot ? (
          <View style={s.rightWrap}>
            <IconButton onPress={onHelp} style={s.trailing}>
              <Ionicons name="help-circle-outline" size={18} color={C.title} />
            </IconButton>

            {/* 用外层容器把三点按钮包起来，用来测量坐标 */}
            <View ref={moreWrapRef} collapsable={false}>
              <IconButton onPress={handleMorePress} style={s.trailing}>
                <Ionicons name="ellipsis-horizontal" size={18} color={C.title} />
              </IconButton>
            </View>
          </View>
        ) : null}
      </View>

      {/* 右上角悬浮菜单（仅当传入 moreMenu 时生效） */}
      {isRoot && moreMenu && moreMenu.length > 0 && open ? (
        <>
          {/* 点击空白处收起 */}
          <Pressable style={s.backdrop} onPress={closeMenu} />
          <View style={[s.menu, { left: menuLeft, top: menuTop }]}>
            {moreMenu.map((it) => (
              <Pressable
                key={it.key}
                style={({ pressed }) => [s.menuItem, pressed && { backgroundColor: "rgba(15,23,42,0.03)" }]}
                onPress={() => {
                  closeMenu();
                  // 延一帧触发，避免点击穿透
                  setTimeout(() => it.onPress(), 0);
                }}
              >
                {it.icon ? (
                  <Ionicons
                    name={it.icon as any}
                    size={16}
                    color={it.danger ? "#ef4444" : "#334155"}
                    style={{ marginRight: 8 }}
                  />
                ) : null}
                <Text style={[s.menuText, it.danger && { color: "#ef4444", fontWeight: "700" }]} numberOfLines={1}>
                  {it.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </>
      ) : null}
    </View>
  );
};

const s = StyleSheet.create({
  headerWrap: { position: "relative", zIndex: 5 },
  header: {
    paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12,
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
  },
  leftWrap: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  rightWrap: { flexDirection: "row", alignItems: "center", gap: 8 },

  leading: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: "#EEF2FF", alignItems: "center", justifyContent: "center",
  },
  trailing: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: "#EEF2FF", alignItems: "center", justifyContent: "center",
  },

  h1: { fontSize: 22, fontWeight: "800", color: C.title },
  h2: { fontSize: 12, color: C.sub, marginTop: 2 },

  backdrop: { ...StyleSheet.absoluteFillObject },

  menu: {
    position: "absolute",
    minWidth: MENU_MIN_W,
    borderRadius: 12,
    backgroundColor: "#fff",
    borderWidth: 1, borderColor: "rgba(2,6,23,0.06)",
    shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 12,
    shadowOffset: { width: 0, height: 10 }, elevation: 8,
    overflow: "hidden",
  },
  menuItem: {
    paddingHorizontal: 12, paddingVertical: 12,
    flexDirection: "row", alignItems: "center",
  },
  menuText: { flex: 1, color: "#334155", fontSize: 14, fontWeight: "700" },
});

export default ScreenHeader;