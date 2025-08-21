// src/components/accounting/CategoryManagerScreen.tsx
import React, { useMemo, useState } from "react";
import {
  SafeAreaView, View, Text, StyleSheet, TextInput, FlatList, Pressable, Modal, Alert,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { C } from "./styles";
import { IconButton } from "./atoms/IconButton";

type CatType = "expense" | "income";

type Category = {
  id: string;
  type: CatType;
  name: string;
  icon: string;
  color: string;
  isSystem: boolean;
  isHidden: boolean;
  isFavorite: boolean;
  order: number;
  budgetLimit?: number;
};

const demoCats: Category[] = [
  { id: "c1", type: "expense", name: "餐饮", icon: "fast-food-outline", color: "#F59E0B", isSystem: true,  isHidden: false, isFavorite: true,  order: 0 },
  { id: "c2", type: "expense", name: "交通", icon: "bus-outline",         color: "#60A5FA", isSystem: true,  isHidden: false, isFavorite: false, order: 1 },
  { id: "c3", type: "expense", name: "娱乐", icon: "film-outline",         color: "#FB7185", isSystem: false, isHidden: false, isFavorite: false, order: 2, budgetLimit: 500 },
  { id: "c4", type: "income",  name: "工资", icon: "card-outline",         color: "#22C55E", isSystem: true,  isHidden: false, isFavorite: true,  order: 0 },
  { id: "c5", type: "income",  name: "理财", icon: "trending-up-outline",  color: "#8B5CF6", isSystem: false, isHidden: false, isFavorite: false, order: 1 },
];

const Chip = ({ active, title, onPress }: { active: boolean; title: string; onPress: () => void }) => (
  <Pressable onPress={onPress} style={[ss.chip, active && ss.chipOn]}>
    <Text style={[ss.chipTxt, active && ss.chipTxtOn]}>{title}</Text>
  </Pressable>
);

const IconSquare = ({ name, color }: { name: string; color: string }) => (
  <View style={[ss.iconSq, { backgroundColor: `${color}22` }]}>
    <Ionicons name={name as any} size={18} color={color} />
  </View>
);

export default function CategoryManagerScreen() {
  const [tab, setTab] = useState<CatType>("expense");
  const [q, setQ] = useState("");
  const [list, setList] = useState<Category[]>(demoCats);
  const [editing, setEditing] = useState<Category | null>(null);

  const ds = useMemo(() => {
    const f = list.filter(i => i.type === tab && !i.isHidden);
    const qx = q.trim().toLowerCase();
    return (qx ? f.filter(i => i.name.toLowerCase().includes(qx)) : f).sort((a, b) => a.order - b.order);
  }, [list, tab, q]);

  const onUp = (id: string) => {
    setList(prev => {
      const arr = [...prev];
      const idx = arr.findIndex(i => i.id === id);
      if (idx < 0) return arr;
      const a = arr[idx];
      const sameType = arr.filter(i => i.type === a.type && !i.isHidden).sort((x, y) => x.order - y.order);
      const pos = sameType.findIndex(i => i.id === id);
      if (pos <= 0) return arr;
      const upper = sameType[pos - 1];
      // 交换 order
      const aIdx = arr.findIndex(i => i.id === a.id);
      const bIdx = arr.findIndex(i => i.id === upper.id);
      [arr[aIdx].order, arr[bIdx].order] = [arr[bIdx].order, arr[aIdx].order];
      return arr.slice();
    });
  };

  const onDown = (id: string) => {
    setList(prev => {
      const arr = [...prev];
      const idx = arr.findIndex(i => i.id === id);
      if (idx < 0) return arr;
      const a = arr[idx];
      const sameType = arr.filter(i => i.type === a.type && !i.isHidden).sort((x, y) => x.order - y.order);
      const pos = sameType.findIndex(i => i.id === id);
      if (pos >= sameType.length - 1) return arr;
      const lower = sameType[pos + 1];
      const aIdx = arr.findIndex(i => i.id === a.id);
      const bIdx = arr.findIndex(i => i.id === lower.id);
      [arr[aIdx].order, arr[bIdx].order] = [arr[bIdx].order, arr[aIdx].order];
      return arr.slice();
    });
  };

  const onToggleFav = (id: string) => setList(prev => prev.map(i => (i.id === id ? { ...i, isFavorite: !i.isFavorite } : i)));
  const onHide = (id: string) => setList(prev => prev.map(i => (i.id === id ? { ...i, isHidden: true } : i)));
  const onDelete = (id: string) =>
    setList(prev => {
      const t = prev.find(i => i.id === id);
      if (t?.isSystem) return prev;
      return prev.filter(i => i.id !== id);
    });

  const onSave = (payload: Partial<Category>) => {
    if (!editing) return;
    setList(prev => prev.map(i => (i.id === editing.id ? { ...i, ...payload, updatedAt: new Date().toISOString() } as any : i)));
    setEditing(null);
  };

  const addNew = () => {
    const n: Category = {
      id: `cat_${Date.now()}`,
      type: tab,
      name: "新分类",
      icon: "apps-outline",
      color: "#64748B",
      isSystem: false,
      isHidden: false,
      isFavorite: false,
      order: (list.filter(i => i.type === tab).reduce((m, i) => Math.max(m, i.order), -1) + 1),
    };
    setList(p => [...p, n]);
    setEditing(n);
  };

  const renderItem = ({ item }: { item: Category }) => (
    <View style={ss.row}>
      <IconSquare name={item.icon} color={item.color} />
      <View style={{ flex: 1 }}>
        <Text style={ss.rowTitle}>{item.name}</Text>
        <View style={{ flexDirection: "row", gap: 8, marginTop: 4 }}>
          {item.budgetLimit ? (
            <View style={ss.badge}>
              <Ionicons name="wallet-outline" size={12} color="#6366F1" />
              <Text style={ss.badgeTxt}>预算 ¥{item.budgetLimit}</Text>
            </View>
          ) : null}
          {item.isFavorite ? (
            <View style={[ss.badge, { backgroundColor: "#FEF3C7", borderColor: "#FDE68A" }]}>
              <Ionicons name="star" size={12} color="#F59E0B" />
              <Text style={[ss.badgeTxt, { color: "#B45309" }]}>常用</Text>
            </View>
          ) : null}
          {item.isSystem ? (
            <View style={[ss.badge, { backgroundColor: "#E2E8F0", borderColor: "#CBD5E1" }]}>
              <Ionicons name="shield-checkmark-outline" size={12} color="#334155" />
              <Text style={[ss.badgeTxt, { color: "#334155" }]}>系统</Text>
            </View>
          ) : null}
        </View>
      </View>

      <IconButton style={ss.iconBtn} onPress={() => onUp(item.id)}>
        <Ionicons name="chevron-up-outline" size={18} color={C.title} />
      </IconButton>
      <IconButton style={ss.iconBtn} onPress={() => onDown(item.id)}>
        <Ionicons name="chevron-down-outline" size={18} color={C.title} />
      </IconButton>
      <IconButton style={ss.iconBtn} onPress={() => onToggleFav(item.id)}>
        <Ionicons name={item.isFavorite ? "star" : "star-outline"} size={18} color={item.isFavorite ? "#F59E0B" : C.title} />
      </IconButton>
      <IconButton style={ss.iconBtn} onPress={() => setEditing(item)}>
        <Ionicons name="create-outline" size={18} color={C.title} />
      </IconButton>
      <IconButton
        style={ss.iconBtn}
        onPress={() => {
          if (item.isSystem) return onHide(item.id);
          Alert.alert("删除分类", "删除后不可恢复，历史记录将保留分类名文本。确定删除吗？", [
            { text: "取消", style: "cancel" },
            { text: "删除", style: "destructive", onPress: () => onDelete(item.id) },
          ]);
        }}
      >
        <Ionicons name={item.isSystem ? "eye-off-outline" : "trash-outline"} size={18} color={item.isSystem ? "#64748B" : "#EF4444"} />
      </IconButton>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      {/* 顶栏 */}
      <View style={s.header}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View style={s.leading}>
            <Ionicons name="folder-open-outline" size={20} color={C.title} />
          </View>
          <View>
            <Text style={s.h1}>分类管理</Text>
            <Text style={s.h2}>自定义/排序/预算/可见性</Text>
          </View>
        </View>
        <View style={{ flexDirection: "row", gap: 8 }}>
          <IconButton style={s.trailing} onPress={addNew}>
            <Ionicons name="add" size={18} color={C.title} />
          </IconButton>
        </View>
      </View>

      {/* 控件区 */}
      <View style={{ paddingHorizontal: 16, marginBottom: 8 }}>
        <View style={{ flexDirection: "row", gap: 8, marginBottom: 8 }}>
          <Chip title="支出" active={tab === "expense"} onPress={() => setTab("expense")} />
          <Chip title="收入" active={tab === "income"} onPress={() => setTab("income")} />
        </View>
        <View style={ss.search}>
          <Ionicons name="search" size={16} color="#94a3b8" style={{ marginRight: 6 }} />
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="搜索分类…"
            placeholderTextColor="#94a3b8"
            style={{ flex: 1, color: C.title, fontSize: 14 }}
          />
        </View>
      </View>

      {/* 列表 */}
      <FlatList
        data={ds}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 28 }}
        renderItem={renderItem}
        ListEmptyComponent={
          <View style={{ alignItems: "center", marginTop: 20 }}>
            <Text style={{ color: C.sub }}>暂无分类，试试「添加分类」</Text>
          </View>
        }
      />

      {/* 编辑弹窗（简化版） */}
      <Modal visible={!!editing} animationType="slide" transparent>
        <Pressable style={ss.mask} onPress={() => setEditing(null)} />
        {editing ? (
          <View style={ss.modal}>
            <Text style={ss.modalTitle}>编辑分类</Text>

            <View style={ss.rowEdit}>
              <Text style={ss.label}>名称</Text>
              <TextInput
                value={editing.name}
                onChangeText={(v) => setEditing({ ...editing, name: v })}
                style={ss.input}
                placeholder="分类名称"
                placeholderTextColor="#94a3b8"
              />
            </View>

            <View style={ss.rowEdit}>
              <Text style={ss.label}>图标</Text>
              <TextInput
                value={editing.icon}
                onChangeText={(v) => setEditing({ ...editing, icon: v })}
                style={ss.input}
                placeholder="Ionicons 名称，如 fast-food-outline"
                placeholderTextColor="#94a3b8"
              />
            </View>

            <View style={ss.rowEdit}>
              <Text style={ss.label}>颜色</Text>
              <TextInput
                value={editing.color}
                onChangeText={(v) => setEditing({ ...editing, color: v })}
                style={ss.input}
                placeholder="#F59E0B"
                placeholderTextColor="#94a3b8"
              />
            </View>

            <View style={ss.rowEdit}>
              <Text style={ss.label}>月预算（可选）</Text>
              <TextInput
                keyboardType="numeric"
                value={editing.budgetLimit ? String(editing.budgetLimit) : ""}
                onChangeText={(v) =>
                  setEditing({ ...editing, budgetLimit: v ? Math.max(0, Number(v)) : undefined })
                }
                style={ss.input}
                placeholder="例如 3000"
                placeholderTextColor="#94a3b8"
              />
            </View>

            <View style={{ flexDirection: "row", gap: 8, marginTop: 8 }}>
              <Pressable style={[ss.btn, { backgroundColor: "#EEF2FF" }]} onPress={() => setEditing(null)}>
                <Text style={[ss.btnTxt, { color: C.title }]}>取消</Text>
              </Pressable>
              <Pressable style={[ss.btn, { backgroundColor: "#6366F1" }]} onPress={() => onSave(editing)}>
                <Text style={[ss.btnTxt, { color: "#fff" }]}>保存</Text>
              </Pressable>
            </View>
          </View>
        ) : null}
      </Modal>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  header: {
    paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12,
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
  },
  leading: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: "#EEF2FF",
    alignItems: "center", justifyContent: "center",
  },
  trailing: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: "#EEF2FF",
    alignItems: "center", justifyContent: "center",
  },
  h1: { fontSize: 22, fontWeight: "800", color: C.title },
  h2: { fontSize: 12, color: C.sub, marginTop: 2 },
});

const ss = StyleSheet.create({
  chip: {
    height: 34, paddingHorizontal: 12, borderRadius: 10,
    borderWidth: 1, borderColor: "#E2E8F0", backgroundColor: "#fff",
    alignItems: "center", justifyContent: "center",
  },
  chipOn: { backgroundColor: "#EEF2FF", borderColor: "#CBD5E1" },
  chipTxt: { color: "#475569", fontWeight: "700" },
  chipTxtOn: { color: "#334155" },

  search: {
    height: 40, borderRadius: 10, backgroundColor: "#fff",
    borderWidth: 1, borderColor: "#E2E8F0", paddingHorizontal: 10,
    flexDirection: "row", alignItems: "center",
  },

  row: {
    backgroundColor: "#fff",
    borderRadius: 14, borderWidth: 1, borderColor: "#E2E8F0",
    padding: 12, marginBottom: 10, flexDirection: "row", alignItems: "center", gap: 10,
  },
  iconSq: {
    width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center",
  },
  rowTitle: { color: C.title, fontWeight: "800" },

  badge: {
    borderRadius: 8, borderWidth: 1, borderColor: "#C7D2FE",
    backgroundColor: "#EEF2FF", paddingHorizontal: 6, paddingVertical: 2,
    flexDirection: "row", alignItems: "center", gap: 4,
  },
  badgeTxt: { fontSize: 12, color: "#4F46E5", fontWeight: "700" },

  iconBtn: {
    width: 36, height: 36, borderRadius: 10, backgroundColor: "#EEF2FF",
    alignItems: "center", justifyContent: "center",
  },

  mask: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.15)" },
  modal: {
    position: "absolute", left: 12, right: 12, bottom: 12,
    backgroundColor: "#fff", borderRadius: 16, borderWidth: 1, borderColor: "#E2E8F0",
    padding: 14,
  },
  modalTitle: { color: C.title, fontWeight: "800", fontSize: 16, marginBottom: 8 },
  rowEdit: { marginTop: 8 },
  label: { color: C.sub, marginBottom: 6 },
  input: {
    height: 40, borderRadius: 10, borderWidth: 1, borderColor: "#E2E8F0",
    paddingHorizontal: 10, color: C.title,
  },
  btn: { flex: 1, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  btnTxt: { fontWeight: "800" },
});