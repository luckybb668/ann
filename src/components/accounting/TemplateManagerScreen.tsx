// src/components/accounting/TemplateManagerScreen.tsx
import React, { useMemo, useState } from "react";
import {
  SafeAreaView, View, Text, StyleSheet, TextInput, FlatList, Pressable, Modal, Switch,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { C } from "./styles";
import { IconButton } from "./atoms/IconButton";
import { useRoute } from "@react-navigation/native";

type Kind = "quick" | "recurring" | "rule";
type TxType = "expense" | "income";

type TemplateBase = {
  id: string;
  name: string;
  enabled: boolean;
  type: TxType;
  categoryId: string;
  note?: string;
};

type QuickTpl = TemplateBase & {
  kind: "quick";
  defaultAmount?: number;
  askAmountEachTime?: boolean;
};

type RecurringTpl = TemplateBase & {
  kind: "recurring";
  amount: number;
  rrule: string;           // 简化保存 RRULE 文本
  autoPost: boolean;
  remindDaysBefore?: number;
};

type RuleTpl = TemplateBase & {
  kind: "rule";
  priority: number;
  action: "prefill" | "autoPost";
  cond: {
    keywords?: string[];
    amountMin?: number;
    amountMax?: number;
    weekdays?: number[];   // 1-7
    timeRange?: [string, string]; // "09:00"-"18:00"
  };
};

type AnyTpl = QuickTpl | RecurringTpl | RuleTpl;

const demo: AnyTpl[] = [
  { id: "t1", kind: "quick", name: "午餐", enabled: true, type: "expense", categoryId: "c1", defaultAmount: 25, askAmountEachTime: true },
  { id: "t2", kind: "recurring", name: "房租", enabled: true, type: "expense", categoryId: "c_house", amount: 3500, rrule: "FREQ=MONTHLY;BYMONTHDAY=5;BYHOUR=9;BYMINUTE=0", autoPost: false, remindDaysBefore: 1 },
  { id: "t3", kind: "rule", name: "星巴克识别", enabled: true, type: "expense", categoryId: "c_coffee", priority: 1, action: "prefill", cond: { keywords: ["星巴克","Starbucks"], amountMin: 10, amountMax: 120 } },
];

const Seg = ({ v, onChange }: { v: Kind; onChange: (k: Kind) => void }) => (
  <View style={ss.seg}>
    {(["quick","recurring","rule"] as Kind[]).map(k => (
      <Pressable key={k} onPress={() => onChange(k)} style={[ss.segBtn, v === k && ss.segOn]}>
        <Text style={[ss.segTxt, v === k && ss.segTxtOn]}>
          {k === "quick" ? "快捷模板" : k === "recurring" ? "循环模板" : "规则模板"}
        </Text>
      </Pressable>
    ))}
  </View>
);

const Card = ({ tpl, onEdit, onToggle }: { tpl: AnyTpl; onEdit: () => void; onToggle: (v: boolean) => void }) => {
  const icon = tpl.kind === "quick" ? "flash-outline" : tpl.kind === "recurring" ? "calendar-outline" : "funnel-outline";
  return (
    <View style={ss.card}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <View style={ss.icon}>
          <Ionicons name={icon as any} size={18} color={C.title} />
        </View>
        <Text style={ss.title}>{tpl.name}</Text>
        <View style={{ flex: 1 }} />
        <Switch value={tpl.enabled} onValueChange={onToggle} />
      </View>

      {tpl.kind === "quick" ? (
        <Text style={ss.sub}>类型：{tpl.type === "expense" ? "支出" : "收入"} · {tpl.defaultAmount ? `默认 ¥${tpl.defaultAmount}` : "无默认金额"} · {tpl.askAmountEachTime ? "每次询问金额" : "直接填入/记账"}</Text>
      ) : tpl.kind === "recurring" ? (
        <Text style={ss.sub}>金额：¥{tpl.amount} · 规则：{tpl.rrule} · {tpl.autoPost ? "自动入账" : "仅提醒"}</Text>
      ) : (
        <Text style={ss.sub}>动作：{tpl.action === "prefill" ? "预填表单" : "自动入账"} · 优先级：{tpl.priority} · 条件：{tpl.cond.keywords?.join(" / ") || "—"}</Text>
      )}

      <View style={{ flexDirection: "row", gap: 8, marginTop: 8 }}>
        <Pressable style={ss.btn} onPress={onEdit}><Text style={ss.btnTxt}>编辑</Text></Pressable>
      </View>
    </View>
  );
};

export default function TemplateManagerScreen() {
  const route = useRoute<any>();
  const initialTab = (route.params?.tab as Kind) || "quick";

  const [tab, setTab] = useState<Kind>(initialTab);
  const [q, setQ] = useState("");
  const [items, setItems] = useState<AnyTpl[]>(demo);
  const [editing, setEditing] = useState<AnyTpl | null>(null);

  const ds = useMemo(() => {
    const f = items.filter(i => i.kind === tab);
    const qx = q.trim().toLowerCase();
    return qx ? f.filter(i => i.name.toLowerCase().includes(qx)) : f;
  }, [items, tab, q]);

  const onToggle = (id: string, v: boolean) => setItems(prev => prev.map(t => (t.id === id ? { ...t, enabled: v } : t)));

  const onSave = (payload: AnyTpl) => {
    setItems(prev => {
      const idx = prev.findIndex(i => i.id === payload.id);
      if (idx >= 0) {
        const arr = [...prev]; arr[idx] = payload; return arr;
      }
      return [...prev, payload];
    });
    setEditing(null);
  };

  const addNew = () => {
    const base = { id: `tpl_${Date.now()}`, name: "新模板", enabled: true, type: "expense" as TxType, categoryId: "c1" };
    const tpl: AnyTpl =
      tab === "quick" ? { ...base, kind: "quick", askAmountEachTime: true } :
      tab === "recurring" ? { ...base, kind: "recurring", amount: 0, rrule: "FREQ=MONTHLY;BYMONTHDAY=1;BYHOUR=9;BYMINUTE=0", autoPost: false } :
      { ...base, kind: "rule", priority: 1, action: "prefill", cond: {} };
    setEditing(tpl);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      {/* 顶栏 */}
      <View style={s.header}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View style={s.leading}>
            <Ionicons name="construct-outline" size={20} color={C.title} />
          </View>
          <View>
            <Text style={s.h1}>模板管理</Text>
            <Text style={s.h2}>快捷 / 循环 / 规则</Text>
          </View>
        </View>
        <View style={{ flexDirection: "row", gap: 8 }}>
          <IconButton style={s.trailing} onPress={addNew}>
            <Ionicons name="add" size={18} color={C.title} />
          </IconButton>
        </View>
      </View>

      {/* 分段 + 搜索 */}
      <View style={{ paddingHorizontal: 16, marginBottom: 8 }}>
        <Seg v={tab} onChange={setTab} />
        <View style={ss.search}>
          <Ionicons name="search" size={16} color="#94a3b8" style={{ marginRight: 6 }} />
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="搜索模板…"
            placeholderTextColor="#94a3b8"
            style={{ flex: 1, color: C.title, fontSize: 14 }}
          />
        </View>
      </View>

      <FlatList
        data={ds}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 28 }}
        renderItem={({ item }) => (
          <Card
            tpl={item}
            onEdit={() => setEditing(item)}
            onToggle={(v) => onToggle(item.id, v)}
          />
        )}
        ListEmptyComponent={<View style={{ alignItems: "center", marginTop: 20 }}><Text style={{ color: C.sub }}>暂无模板，点右上角添加</Text></View>}
      />

      {/* 编辑器（简化版，三种模板共享一套 UI） */}
      <Modal visible={!!editing} transparent animationType="slide">
        <Pressable style={ss.mask} onPress={() => setEditing(null)} />
        {editing ? (
          <View style={ss.modal}>
            <Text style={ss.mTitle}>编辑模板</Text>
            <View style={ss.row}>
              <Text style={ss.label}>名称</Text>
              <TextInput
                value={editing.name}
                onChangeText={(v) => setEditing({ ...editing, name: v } as AnyTpl)}
                style={ss.input}
                placeholder="模板名称"
                placeholderTextColor="#94a3b8"
              />
            </View>
            <View style={ss.row}>
              <Text style={ss.label}>类型</Text>
              <View style={{ flexDirection: "row", gap: 8 }}>
                <Pressable onPress={() => setEditing({ ...editing, type: "expense" } as AnyTpl)} style={[ss.tag, editing.type === "expense" && ss.tagOn]}>
                  <Text style={[ss.tagTxt, editing.type === "expense" && ss.tagTxtOn]}>支出</Text>
                </Pressable>
                <Pressable onPress={() => setEditing({ ...editing, type: "income" } as AnyTpl)} style={[ss.tag, editing.type === "income" && ss.tagOn]}>
                  <Text style={[ss.tagTxt, editing.type === "income" && ss.tagTxtOn]}>收入</Text>
                </Pressable>
              </View>
            </View>

            {/* 快捷 */}
            {editing.kind === "quick" ? (
              <>
                <View style={ss.row}>
                  <Text style={ss.label}>默认金额</Text>
                  <TextInput
                    keyboardType="numeric"
                    value={editing.defaultAmount ? String(editing.defaultAmount) : ""}
                    onChangeText={(v) => (editing as QuickTpl).defaultAmount = v ? Number(v) : undefined}
                    style={ss.input}
                    placeholder="可留空"
                    placeholderTextColor="#94a3b8"
                  />
                </View>
                <View style={ss.rowInline}>
                  <Text style={ss.label}>每次询问金额</Text>
                  <Switch
                    value={(editing as QuickTpl).askAmountEachTime ?? false}
                    onValueChange={(vv) => setEditing({ ...(editing as QuickTpl), askAmountEachTime: vv } as AnyTpl)}
                  />
                </View>
              </>
            ) : editing.kind === "recurring" ? (
              <>
                <View style={ss.row}>
                  <Text style={ss.label}>金额</Text>
                  <TextInput
                    keyboardType="numeric"
                    value={String((editing as RecurringTpl).amount || 0)}
                    onChangeText={(v) => setEditing({ ...(editing as RecurringTpl), amount: Number(v || 0) } as AnyTpl)}
                    style={ss.input}
                    placeholder="0"
                    placeholderTextColor="#94a3b8"
                  />
                </View>
                <View style={ss.row}>
                  <Text style={ss.label}>RRULE</Text>
                  <TextInput
                    value={(editing as RecurringTpl).rrule}
                    onChangeText={(v) => setEditing({ ...(editing as RecurringTpl), rrule: v } as AnyTpl)}
                    style={ss.input}
                    placeholder="FREQ=MONTHLY;BYMONTHDAY=5;BYHOUR=9;BYMINUTE=0"
                    placeholderTextColor="#94a3b8"
                  />
                </View>
                <View style={ss.rowInline}>
                  <Text style={ss.label}>自动入账</Text>
                  <Switch
                    value={(editing as RecurringTpl).autoPost}
                    onValueChange={(vv) => setEditing({ ...(editing as RecurringTpl), autoPost: vv } as AnyTpl)}
                  />
                </View>
              </>
            ) : (
              <>
                <View style={ss.row}>
                  <Text style={ss.label}>优先级（数字越小越先匹配）</Text>
                  <TextInput
                    keyboardType="numeric"
                    value={String((editing as RuleTpl).priority)}
                    onChangeText={(v) => setEditing({ ...(editing as RuleTpl), priority: Number(v || 1) } as AnyTpl)}
                    style={ss.input}
                  />
                </View>
                <View style={ss.row}>
                  <Text style={ss.label}>关键词（逗号分隔）</Text>
                  <TextInput
                    value={(editing as RuleTpl).cond.keywords?.join(",") || ""}
                    onChangeText={(v) => setEditing({ ...(editing as RuleTpl), cond: { ...(editing as RuleTpl).cond, keywords: v.split(",").map(s => s.trim()).filter(Boolean) } } as AnyTpl)}
                    style={ss.input}
                    placeholder="如：星巴克,Starbucks"
                    placeholderTextColor="#94a3b8"
                  />
                </View>
                <View style={ss.row}>
                  <Text style={ss.label}>动作</Text>
                  <View style={{ flexDirection: "row", gap: 8 }}>
                    <Pressable onPress={() => setEditing({ ...(editing as RuleTpl), action: "prefill" } as AnyTpl)} style={[ss.tag, (editing as RuleTpl).action === "prefill" && ss.tagOn]}>
                      <Text style={[ss.tagTxt, (editing as RuleTpl).action === "prefill" && ss.tagTxtOn]}>预填表单</Text>
                    </Pressable>
                    <Pressable onPress={() => setEditing({ ...(editing as RuleTpl), action: "autoPost" } as AnyTpl)} style={[ss.tag, (editing as RuleTpl).action === "autoPost" && ss.tagOn]}>
                      <Text style={[ss.tagTxt, (editing as RuleTpl).action === "autoPost" && ss.tagTxtOn]}>自动入账</Text>
                    </Pressable>
                  </View>
                </View>
              </>
            )}

            <View style={{ flexDirection: "row", gap: 8, marginTop: 10 }}>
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
  seg: {
    flexDirection: "row", padding: 4, borderRadius: 12, backgroundColor: "#fff",
    borderWidth: 1, borderColor: "#E2E8F0", marginBottom: 8,
  },
  segBtn: { flex: 1, height: 38, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  segOn: { backgroundColor: "#EEF2FF" },
  segTxt: { color: "#475569", fontWeight: "700" },
  segTxtOn: { color: "#334155" },

  search: {
    height: 40, borderRadius: 10, backgroundColor: "#fff",
    borderWidth: 1, borderColor: "#E2E8F0", paddingHorizontal: 10,
    flexDirection: "row", alignItems: "center",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 14, borderWidth: 1, borderColor: "#E2E8F0",
    padding: 12, marginBottom: 10,
  },
  icon: {
    width: 28, height: 28, borderRadius: 8, backgroundColor: "#EEF2FF",
    alignItems: "center", justifyContent: "center",
  },
  title: { color: C.title, fontWeight: "800", fontSize: 16 },
  sub: { color: C.sub, marginTop: 6 },

  btn: {
    height: 36, paddingHorizontal: 12, borderRadius: 10,
    borderWidth: 1, borderColor: "#CBD5E1", backgroundColor: "#fff",
    alignItems: "center", justifyContent: "center",
  },
  btnTxt: { color: C.title, fontWeight: "700" },

  mask: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.15)" },
  modal: {
    position: "absolute", left: 12, right: 12, bottom: 12,
    backgroundColor: "#fff", borderRadius: 16, borderWidth: 1, borderColor: "#E2E8F0",
    padding: 14,
  },
  mTitle: { color: C.title, fontWeight: "800", fontSize: 16, marginBottom: 8 },
  row: { marginTop: 8 },
  rowInline: {
    marginTop: 8, flexDirection: "row", alignItems: "center", justifyContent: "space-between",
  },
  label: { color: C.sub, marginBottom: 6 },
  input: {
    height: 40, borderRadius: 10, borderWidth: 1, borderColor: "#E2E8F0",
    paddingHorizontal: 10, color: C.title,
  },
  tag: {
    height: 32, paddingHorizontal: 10, borderRadius: 8,
    borderWidth: 1, borderColor: "#E2E8F0", backgroundColor: "#fff",
    alignItems: "center", justifyContent: "center",
  },
  tagOn: { backgroundColor: "#EEF2FF", borderColor: "#CBD5E1" },
  tagTxt: { color: "#475569", fontWeight: "700" },
  tagTxtOn: { color: "#334155" },
});